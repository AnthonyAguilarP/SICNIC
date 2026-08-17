import { d as db, u as usuarioPorToken } from '../../chunks/auth_BQdw0LtR.mjs';
export { renderers } from '../../renderers.mjs';

const prerender = false;
function reqUser(cookies) {
  return usuarioPorToken(cookies.get("token")?.value) || null;
}
async function GET({ cookies }) {
  if (!reqUser(cookies)) return new Response(JSON.stringify({ error: "No autorizado" }), { status: 401 });
  const list = db.prepare(`SELECT * FROM cuentas ORDER BY codigo`).all();
  return new Response(JSON.stringify(list), { status: 200 });
}
async function POST({ request, cookies }) {
  if (!reqUser(cookies)) return new Response(JSON.stringify({ error: "No autorizado" }), { status: 401 });
  try {
    const b = await request.json();
    const r = db.prepare(`INSERT INTO cuentas (codigo, nombre, tipo, naturaleza, activa) VALUES (?,?,?,?,1)`).run(b.codigo, b.nombre, b.tipo, b.naturaleza);
    return new Response(JSON.stringify({ id: Number(r.lastInsertRowid) }), { status: 201 });
  } catch (e) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}
async function PUT({ request, cookies }) {
  if (!reqUser(cookies)) return new Response(JSON.stringify({ error: "No autorizado" }), { status: 401 });
  try {
    const b = await request.json();
    db.prepare(`UPDATE cuentas SET codigo=?, nombre=?, tipo=?, naturaleza=?, activa=? WHERE id=?`).run(b.codigo, b.nombre, b.tipo, b.naturaleza, b.activa ?? 1, b.id);
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  } catch (e) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET,
  POST,
  PUT,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
