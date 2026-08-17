import { usuarioPorToken } from '../../lib/auth';
import { db, nextNumber } from '../../lib/db';
import { crearAsiento, anularAsiento } from '../../lib/contabilidad';

export const prerender = false;

function reqUser(cookies: any) {
  return usuarioPorToken(cookies.get('token')?.value) || null;
}

export async function GET({ cookies }: any) {
  if (!reqUser(cookies)) return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });
  const list = db.prepare(`SELECT * FROM recibos_caja ORDER BY id DESC LIMIT 200`).all();
  return new Response(JSON.stringify(list), { status: 200 });
}

export async function POST({ request, cookies }: any) {
  if (!reqUser(cookies)) return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });
  try {
    const b = await request.json();
    const resultado = db.transaction(() => {
      const numero = nextNumber('recibo');
      const info = db.prepare(`INSERT INTO recibos_caja (serie, numero, fecha, cliente_id, cliente_nombre, concepto, monto)
        VALUES (?,?,?,?,?,?,?)`)
        .run('RC', numero, b.fecha, b.cliente_id || null, b.cliente_nombre || 'Consumidor Final', b.concepto || '', Number(b.monto) || 0);
      const reciboId = Number(info.lastInsertRowid);

      // Asiento: Caja (debe) vs Cuentas por Cobrar (haber) - recibo de caja siempre equivale a contado
      const asientoId = crearAsiento(b.fecha, `Recibo de caja No. ${numero} - ${b.cliente_nombre || 'Consumidor Final'}`, [
        { cuenta: '1.1.01', descripcion: `Recibo de caja No. ${numero}`, debe: Number(b.monto) || 0, haber: 0 },
        { cuenta: '1.1.03', descripcion: `Abono a cuentas por cobrar recibo No. ${numero}`, debe: 0, haber: Number(b.monto) || 0 },
      ], 'recibo');
      db.prepare(`UPDATE recibos_caja SET asiento_id = ? WHERE id = ?`).run(asientoId, reciboId);
      return { id: reciboId, numero };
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
      const r = db.prepare(`SELECT * FROM recibos_caja WHERE id = ?`).get(id) as any;
      if (!r) throw new Error('Recibo no encontrado');
      anularAsiento(r.asiento_id);
      db.prepare(`UPDATE recibos_caja SET anulada = 1 WHERE id = ?`).run(id);
    })();
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}
