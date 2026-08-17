import { u as usuarioPorToken, d as db } from '../../../../chunks/auth_BQdw0LtR.mjs';
export { renderers } from '../../../../renderers.mjs';

const prerender = false;
async function GET({ params, cookies }) {
  const user = usuarioPorToken(cookies.get("token")?.value);
  if (!user) return new Response(JSON.stringify({ error: "No autorizado" }), { status: 401 });
  const detalle = db.prepare(`
    SELECT d.id, d.cuenta_id, d.descripcion, d.debe, d.haber, c.codigo, c.nombre
    FROM asiento_detalle d JOIN cuentas c ON c.id = d.cuenta_id
    WHERE d.asiento_id = ?
  `).all(Number(params.id));
  return new Response(JSON.stringify(detalle));
}

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
