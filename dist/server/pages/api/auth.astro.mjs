import { u as usuarioPorToken, d as db, v as verificarClave, c as crearSesion } from '../../chunks/auth_BQdw0LtR.mjs';
export { renderers } from '../../renderers.mjs';

const prerender = false;
async function POST({ request, cookies }) {
  try {
    const body = await request.json();
    const u = db.prepare(`SELECT * FROM usuarios WHERE usuario = ? AND activo = 1`).get(body.usuario);
    if (!u || !verificarClave(body.clave, u.clave_hash)) {
      return new Response(JSON.stringify({ error: "Usuario o clave incorrectos" }), { status: 401 });
    }
    const token = crearSesion(u.id);
    cookies.set("token", token, { path: "/", httpOnly: true, maxAge: 60 * 60 * 24 * 7, sameSite: "lax" });
    return new Response(JSON.stringify({ ok: true, usuario: u.nombre_completo, rol: u.rol }), { status: 200 });
  } catch (e) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}
async function GET({ cookies }) {
  const user = usuarioPorToken(cookies.get("token")?.value);
  if (!user) return new Response(JSON.stringify({ autenticado: false }), { status: 401 });
  return new Response(JSON.stringify({ autenticado: true, ...user }));
}

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET,
  POST,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
