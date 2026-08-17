import { u as usuarioPorToken, d as db } from '../../../chunks/auth_BQdw0LtR.mjs';
import { e as esAdmin, M as MODULOS } from '../../../chunks/permisos_D7pfKjLo.mjs';
export { renderers } from '../../../renderers.mjs';

const prerender = false;
async function PUT({ request, cookies }) {
  const user = usuarioPorToken(cookies.get("token")?.value);
  if (!user) return new Response(JSON.stringify({ error: "No autorizado" }), { status: 401 });
  if (!esAdmin(user)) return new Response(JSON.stringify({ error: "Solo administradores" }), { status: 403 });
  try {
    const b = await request.json();
    const id = Number(b.id);
    const actual = db.prepare(`SELECT * FROM usuarios WHERE id = ?`).get(id);
    if (!actual) return new Response(JSON.stringify({ error: "Usuario no existe" }), { status: 404 });
    const permisos = b.permisos && typeof b.permisos === "object" ? b.permisos : {};
    const tx = db.transaction(() => {
      db.prepare(`DELETE FROM permisos WHERE usuario_id = ?`).run(id);
      const ins = db.prepare(`INSERT INTO permisos (usuario_id, modulo, permitido) VALUES (?,?,?)`);
      for (const m of MODULOS) {
        const permitido = !!permisos[m.clave];
        ins.run(id, m.clave, permitido ? 1 : 0);
      }
    });
    tx();
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  } catch (e) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  PUT,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
