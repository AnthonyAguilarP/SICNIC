import { a as destruirSesion } from '../../chunks/auth_BQdw0LtR.mjs';
export { renderers } from '../../renderers.mjs';

const prerender = false;
async function POST({ cookies }) {
  const token = cookies.get("token")?.value;
  if (token) destruirSesion(token);
  cookies.delete("token", { path: "/" });
  return new Response(JSON.stringify({ ok: true }));
}

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
