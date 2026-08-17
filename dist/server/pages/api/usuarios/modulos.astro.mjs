import { u as usuarioPorToken } from '../../../chunks/auth_BQdw0LtR.mjs';
import { e as esAdmin, A as ADMIN_ONLY, M as MODULOS } from '../../../chunks/permisos_D7pfKjLo.mjs';
export { renderers } from '../../../renderers.mjs';

const prerender = false;
async function GET({ cookies }) {
  const user = usuarioPorToken(cookies.get("token")?.value);
  if (!user) return new Response(JSON.stringify({ error: "No autorizado" }), { status: 401 });
  if (!esAdmin(user)) return new Response(JSON.stringify({ error: "Solo administradores" }), { status: 403 });
  return new Response(JSON.stringify({ esAdmin: esAdmin(user), modulos: MODULOS, adminOnly: ADMIN_ONLY }), { status: 200 });
}

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
