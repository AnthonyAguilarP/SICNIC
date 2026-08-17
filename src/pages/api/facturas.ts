import { usuarioPorToken } from '../../lib/auth';
import { db, nextNumber } from '../../lib/db';
import { crearAsiento, anularAsiento } from '../../lib/contabilidad';

export const prerender = false;

function reqUser(cookies: any) {
  const user = usuarioPorToken(cookies.get('token')?.value);
  if (!user) return null;
  return user;
}

export async function GET({ cookies, url }: any) {
  if (!reqUser(cookies)) return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });
  const serie = url.searchParams.get('serie') || 'A';
  const list = db.prepare(`
    SELECT f.*, (SELECT COUNT(*) FROM factura_detalle d WHERE d.factura_id = f.id) AS items
    FROM facturas f
    WHERE f.serie = ?
    ORDER BY f.id DESC LIMIT 200`).all(serie);
  return new Response(JSON.stringify(list), { status: 200 });
}

export async function POST({ request, cookies }: any) {
  if (!reqUser(cookies)) return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });
  try {
    const b = await request.json();
    const emp = db.prepare(`SELECT * FROM empresa WHERE id = 1`).get() as any;
    const pctIva = emp?.iva_porcentaje ?? 15;

    const resultado = db.transaction(() => {
      const numero = nextNumber('factura');
      const tipo = b.tipo || 'contado';

      let subtotal = 0, exento = 0, iva = 0;
      const detalles = (b.items || []).map((it: any) => {
        const precio = Number(it.precio) || 0;
        const cantidad = Number(it.cantidad) || 1;
        const sub = precio * cantidad;
        if (it.gravado) iva += sub * (pctIva / 100);
        else exento += sub;
        subtotal += sub;
        return { descripcion: it.descripcion, producto_id: it.producto_id || null, cantidad, precio, subtotal: sub, gravado: !!it.gravado };
      });

      const total = subtotal + iva;

      const clienteNombre = b.cliente_nombre || 'Consumidor Final';
      let clienteId = b.cliente_id || null;
      if (b.cliente_nombre && b.guardar_cliente) {
        const r = db.prepare(`INSERT INTO clientes (nombre, ruc, direccion, telefono) VALUES (?,?,?,?)`)
          .run(clienteNombre, b.cliente_ruc || '', b.cliente_direccion || '', b.cliente_telefono || '');
        clienteId = Number(r.lastInsertRowid);
      }

      const info = db.prepare(`INSERT INTO facturas (serie, numero, tipo, fecha, cliente_id, cliente_nombre, cliente_ruc, concepto, subtotal, exento, iva, total)
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`)
        .run('A', numero, tipo, b.fecha, clienteId, clienteNombre, b.cliente_ruc || '', b.concepto || '', subtotal, exento, iva, total);
      const facturaId = Number(info.lastInsertRowid);

      const ins = db.prepare(`INSERT INTO factura_detalle (factura_id, producto_id, descripcion, cantidad, precio, subtotal) VALUES (?,?,?,?,?,?)`);
      for (const d of detalles) ins.run(facturaId, d.producto_id, d.descripcion, d.cantidad, d.precio, d.subtotal);

      // Actualizar inventario
      if (tipo !== 'proforma') {
        const upd = db.prepare(`UPDATE productos SET stock = stock - ? WHERE id = ?`);
        for (const d of detalles) {
          if (d.producto_id) upd.run(d.cantidad, d.producto_id);
        }
      }

      // Asiento contable
      let asientoId: number | null = null;
      if (tipo !== 'proforma') {
        const lineas: any[] = [];
        if (tipo === 'contado') {
          lineas.push({ cuenta: '1.1.01', descripcion: `Venta de contado factura No. ${numero}`, debe: total, haber: 0 });
        } else {
          lineas.push({ cuenta: '1.1.03', descripcion: `Venta al crÃ©dito factura No. ${numero}`, debe: total, haber: 0 });
        }
        if (subtotal > 0) lineas.push({ cuenta: '4.1.01', descripcion: `Ventas factura No. ${numero}`, debe: 0, haber: subtotal });
        if (iva > 0) lineas.push({ cuenta: '2.1.02', descripcion: `IVA por pagar factura No. ${numero}`, debe: 0, haber: iva });
        asientoId = crearAsiento(b.fecha, `Factura ${tipo === 'credito' ? 'al crÃ©dito' : 'de contado'} No. ${numero} - ${clienteNombre}`, lineas, 'factura');
        db.prepare(`UPDATE facturas SET asiento_id = ? WHERE id = ?`).run(asientoId, facturaId);
      }

      return { id: facturaId, numero, subtotal, exento, iva, total, asiento_id: asientoId };
    })();

    return new Response(JSON.stringify(resultado), { status: 201 });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}

export async function DELETE({ request, cookies }: any) {
  if (!reqUser(cookies)) return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });
  try {
    const { id } = await request.json();
    db.transaction(() => {
      const f = db.prepare(`SELECT * FROM facturas WHERE id = ?`).get(id) as any;
      if (!f) throw new Error('Factura no encontrada');
      // Restaurar inventario
      const dets = db.prepare(`SELECT * FROM factura_detalle WHERE factura_id = ?`).all(id) as any[];
      if (f.tipo !== 'proforma') {
        const upd = db.prepare(`UPDATE productos SET stock = stock + ? WHERE id = ?`);
        for (const d of dets) if (d.producto_id) upd.run(d.cantidad, d.producto_id);
      }
      anularAsiento(f.asiento_id);
      db.prepare(`UPDATE facturas SET anulada = 1 WHERE id = ?`).run(id);
    })();
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}
