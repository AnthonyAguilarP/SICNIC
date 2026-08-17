import { d as db, u as usuarioPorToken } from '../../chunks/auth_BQdw0LtR.mjs';
export { renderers } from '../../renderers.mjs';

const prerender = false;
function reqUser(cookies) {
  return usuarioPorToken(cookies.get("token")?.value) || null;
}
async function GET({ cookies }) {
  if (!reqUser(cookies)) return new Response(JSON.stringify({ error: "No autorizado" }), { status: 401 });
  const list = db.prepare(`SELECT * FROM productos ORDER BY nombre`).all();
  return new Response(JSON.stringify(list), { status: 200 });
}
async function POST({ request, cookies }) {
  if (!reqUser(cookies)) return new Response(JSON.stringify({ error: "No autorizado" }), { status: 401 });
  try {
    const b = await request.json();
    const r = db.prepare(`INSERT INTO productos (codigo, nombre, descripcion, precio, costo, stock) VALUES (?,?,?,?,?,?)`).run(b.codigo, b.nombre, b.descripcion || "", Number(b.precio) || 0, Number(b.costo) || 0, Number(b.stock) || 0);
    return new Response(JSON.stringify({ id: Number(r.lastInsertRowid) }), { status: 201 });
  } catch (e) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}
async function PUT({ request, cookies }) {
  if (!reqUser(cookies)) return new Response(JSON.stringify({ error: "No autorizado" }), { status: 401 });
  try {
    const b = await request.json();
    db.prepare(`UPDATE productos SET codigo=?, nombre=?, descripcion=?, precio=?, costo=?, stock=?, activo=? WHERE id=?`).run(b.codigo, b.nombre, b.descripcion || "", Number(b.precio) || 0, Number(b.costo) || 0, Number(b.stock) || 0, b.activo ?? 1, b.id);
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  } catch (e) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}
async function DELETE({ request, cookies }) {
  if (!reqUser(cookies)) return new Response(JSON.stringify({ error: "No autorizado" }), { status: 401 });
  try {
    const { id } = await request.json();
    db.prepare(`DELETE FROM productos WHERE id = ?`).run(id);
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
  PUT,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
