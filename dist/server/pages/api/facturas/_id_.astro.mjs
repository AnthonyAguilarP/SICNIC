import { u as usuarioPorToken, d as db } from '../../../chunks/auth_BQdw0LtR.mjs';
export { renderers } from '../../../renderers.mjs';

const prerender = false;
async function GET({ params, cookies }) {
  const user = usuarioPorToken(cookies.get("token")?.value);
  if (!user) return new Response(JSON.stringify({ error: "No autorizado" }), { status: 401 });
  const f = db.prepare(`SELECT * FROM facturas WHERE id = ?`).get(Number(params.id));
  if (!f) return new Response(JSON.stringify({ error: "No encontrada" }), { status: 404 });
  const detalle = db.prepare(`SELECT * FROM factura_detalle WHERE factura_id = ?`).all(f.id);
  const emp = db.prepare(`SELECT * FROM empresa WHERE id = 1`).get();
  return new Response(JSON.stringify({ factura: f, detalle, empresa: emp }));
}

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
