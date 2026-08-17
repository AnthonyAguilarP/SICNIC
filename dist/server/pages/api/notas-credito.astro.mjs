import { d as db, n as nextNumber, u as usuarioPorToken } from '../../chunks/auth_BQdw0LtR.mjs';
import { a as anularAsiento, c as crearAsiento } from '../../chunks/contabilidad_DL_h8VrW.mjs';
export { renderers } from '../../renderers.mjs';

const prerender = false;
function reqUser(cookies) {
  return usuarioPorToken(cookies.get("token")?.value) || null;
}
async function GET({ cookies }) {
  if (!reqUser(cookies)) return new Response(JSON.stringify({ error: "No autorizado" }), { status: 401 });
  const list = db.prepare(`SELECT * FROM notas_credito ORDER BY id DESC LIMIT 200`).all();
  return new Response(JSON.stringify(list), { status: 200 });
}
async function POST({ request, cookies }) {
  if (!reqUser(cookies)) return new Response(JSON.stringify({ error: "No autorizado" }), { status: 401 });
  try {
    const b = await request.json();
    const emp = db.prepare(`SELECT * FROM empresa WHERE id = 1`).get();
    const pctIva = emp?.iva_porcentaje ?? 15;
    const resultado = db.transaction(() => {
      const numero = nextNumber("notacredito");
      let subtotal = 0, exento = 0, iva = 0;
      const detalles = (b.items || []).map((it) => {
        const precio = Number(it.precio) || 0;
        const cantidad = Number(it.cantidad) || 1;
        const sub = precio * cantidad;
        if (it.gravado) iva += sub * (pctIva / 100);
        else exento += sub;
        subtotal += sub;
        return { descripcion: it.descripcion, producto_id: it.producto_id || null, cantidad, precio, subtotal: sub, gravado: !!it.gravado };
      });
      const total = subtotal + iva;
      const clienteNombre = b.cliente_nombre || "Consumidor Final";
      const info = db.prepare(`INSERT INTO notas_credito (serie, numero, factura_id, fecha, concepto, subtotal, exento, iva, total, cliente_nombre)
        VALUES (?,?,?,?,?,?,?,?,?,?)`).run("NC", numero, b.factura_id || null, b.fecha, b.concepto || "", subtotal, exento, iva, total, clienteNombre);
      const notaId = Number(info.lastInsertRowid);
      const ins = db.prepare(`INSERT INTO notas_credito_detalle (nota_id, producto_id, descripcion, cantidad, precio, subtotal) VALUES (?,?,?,?,?,?)`);
      for (const d of detalles) ins.run(notaId, d.producto_id, d.descripcion, d.cantidad, d.precio, d.subtotal);
      const upd = db.prepare(`UPDATE productos SET stock = stock + ? WHERE id = ?`);
      for (const d of detalles) if (d.producto_id) upd.run(d.cantidad, d.producto_id);
      const facturaOrig = b.factura_id ? db.prepare(`SELECT tipo FROM facturas WHERE id = ?`).get(b.factura_id) : null;
      const cuentaOrigen = facturaOrig?.tipo === "credito" ? "1.1.03" : "1.1.01";
      const lineas = [];
      lineas.push({ cuenta: "4.1.02", descripcion: `Devoluciones sobre ventas NC No. ${numero}`, debe: subtotal, haber: 0 });
      if (iva > 0) lineas.push({ cuenta: "2.1.02", descripcion: `IVA factura NC No. ${numero}`, debe: iva, haber: 0 });
      lineas.push({ cuenta: cuentaOrigen, descripcion: `${facturaOrig?.tipo === "credito" ? "Cuentas por cobrar" : "Caja"} NC No. ${numero}`, debe: 0, haber: total });
      const asientoId = crearAsiento(b.fecha, `Nota de crédito No. ${numero} - ${clienteNombre}`, lineas, "notacredito");
      db.prepare(`UPDATE notas_credito SET asiento_id = ? WHERE id = ?`).run(asientoId, notaId);
      return { id: notaId, numero, subtotal, exento, iva, total };
    })();
    return new Response(JSON.stringify(resultado), { status: 201 });
  } catch (e) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}
async function DELETE({ request, cookies }) {
  if (!reqUser(cookies)) return new Response(JSON.stringify({ error: "No autorizado" }), { status: 401 });
  try {
    const { id } = await request.json();
    db.transaction(() => {
      const n = db.prepare(`SELECT * FROM notas_credito WHERE id = ?`).get(id);
      if (!n) throw new Error("Nota de crÃ©dito no encontrada");
      const dets = db.prepare(`SELECT * FROM notas_credito_detalle WHERE nota_id = ?`).all(id);
      const upd = db.prepare(`UPDATE productos SET stock = stock - ? WHERE id = ?`);
      for (const d of dets) if (d.producto_id) upd.run(d.cantidad, d.producto_id);
      anularAsiento(n.asiento_id);
      db.prepare(`UPDATE notas_credito SET anulada = 1 WHERE id = ?`).run(id);
    })();
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  } catch (e) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  DELETE,
  GET,
  POST,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
