import { d as db, n as nextNumber, u as usuarioPorToken } from '../../chunks/auth_BQdw0LtR.mjs';
import { a as anularAsiento, c as crearAsiento } from '../../chunks/contabilidad_DL_h8VrW.mjs';
export { renderers } from '../../renderers.mjs';

const prerender = false;
function reqUser(cookies) {
  return usuarioPorToken(cookies.get("token")?.value) || null;
}
async function GET({ cookies }) {
  if (!reqUser(cookies)) return new Response(JSON.stringify({ error: "No autorizado" }), { status: 401 });
  const list = db.prepare(`SELECT * FROM recibos_caja ORDER BY id DESC LIMIT 200`).all();
  return new Response(JSON.stringify(list), { status: 200 });
}
async function POST({ request, cookies }) {
  if (!reqUser(cookies)) return new Response(JSON.stringify({ error: "No autorizado" }), { status: 401 });
  try {
    const b = await request.json();
    const resultado = db.transaction(() => {
      const numero = nextNumber("recibo");
      const info = db.prepare(`INSERT INTO recibos_caja (serie, numero, fecha, cliente_id, cliente_nombre, concepto, monto)
        VALUES (?,?,?,?,?,?,?)`).run("RC", numero, b.fecha, b.cliente_id || null, b.cliente_nombre || "Consumidor Final", b.concepto || "", Number(b.monto) || 0);
      const reciboId = Number(info.lastInsertRowid);
      const asientoId = crearAsiento(b.fecha, `Recibo de caja No. ${numero} - ${b.cliente_nombre || "Consumidor Final"}`, [
        { cuenta: "1.1.01", descripcion: `Recibo de caja No. ${numero}`, debe: Number(b.monto) || 0, haber: 0 },
        { cuenta: "1.1.03", descripcion: `Abono a cuentas por cobrar recibo No. ${numero}`, debe: 0, haber: Number(b.monto) || 0 }
      ], "recibo");
      db.prepare(`UPDATE recibos_caja SET asiento_id = ? WHERE id = ?`).run(asientoId, reciboId);
      return { id: reciboId, numero };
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
      const r = db.prepare(`SELECT * FROM recibos_caja WHERE id = ?`).get(id);
      if (!r) throw new Error("Recibo no encontrado");
      anularAsiento(r.asiento_id);
      db.prepare(`UPDATE recibos_caja SET anulada = 1 WHERE id = ?`).run(id);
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
