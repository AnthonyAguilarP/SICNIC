import { d as db, u as usuarioPorToken } from '../../chunks/auth_BQdw0LtR.mjs';
import { a as anularAsiento, c as crearAsiento } from '../../chunks/contabilidad_DL_h8VrW.mjs';
export { renderers } from '../../renderers.mjs';

const prerender = false;
function reqUser(cookies) {
  return usuarioPorToken(cookies.get("token")?.value) || null;
}
async function GET({ cookies }) {
  if (!reqUser(cookies)) return new Response(JSON.stringify({ error: "No autorizado" }), { status: 401 });
  const list = db.prepare(`SELECT * FROM asientos ORDER BY fecha DESC, numero DESC LIMIT 300`).all();
  return new Response(JSON.stringify(list), { status: 200 });
}
async function POST({ request, cookies }) {
  if (!reqUser(cookies)) return new Response(JSON.stringify({ error: "No autorizado" }), { status: 401 });
  try {
    const b = await request.json();
    const lineas = (b.lineas || []).map((l) => ({
      cuenta: l.cuenta,
      descripcion: l.descripcion,
      debe: Number(l.debe) || 0,
      haber: Number(l.haber) || 0
    }));
    const debe = lineas.reduce((s, l) => s + l.debe, 0);
    const haber = lineas.reduce((s, l) => s + l.haber, 0);
    if (Math.abs(debe - haber) > 9e-3) throw new Error(`Asiento desbalanceado: debe ${debe} vs haber ${haber}`);
    if (lineas.length === 0) throw new Error("El asiento no tiene partidas");
    const asientoId = crearAsiento(b.fecha, b.concepto, lineas, "manual");
    return new Response(JSON.stringify({ id: asientoId }), { status: 201 });
  } catch (e) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}
async function DELETE({ request, cookies }) {
  if (!reqUser(cookies)) return new Response(JSON.stringify({ error: "No autorizado" }), { status: 401 });
  try {
    const { id } = await request.json();
    db.transaction(() => {
      const a = db.prepare(`SELECT * FROM asientos WHERE id = ?`).get(id);
      if (!a) throw new Error("Asiento no encontrado");
      if (a.origen !== "manual") throw new Error("Solo se pueden anular asientos manuales; los de facturación se anulan desde el documento");
      anularAsiento(id);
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
