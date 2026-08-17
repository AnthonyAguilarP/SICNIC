import { d as db, h as hashClave, u as usuarioPorToken } from '../../chunks/auth_BQdw0LtR.mjs';
import { M as MODULOS, p as permisosDe, e as esAdmin } from '../../chunks/permisos_D7pfKjLo.mjs';
export { renderers } from '../../renderers.mjs';

const prerender = false;
function admin(cookies) {
  const user = usuarioPorToken(cookies.get("token")?.value);
  if (!user) return { error: new Response(JSON.stringify({ error: "No autorizado" }), { status: 401 }) };
  if (!esAdmin(user)) return { error: new Response(JSON.stringify({ error: "Solo administradores" }), { status: 403 }) };
  return { user };
}
async function GET({ cookies }) {
  const { error } = admin(cookies);
  if (error) return error;
  const list = db.prepare(`SELECT id, usuario, nombre_completo, rol, activo, creado_en FROM usuarios ORDER BY id`).all();
  const out = list.map((u) => ({ ...u, permisos: Object.fromEntries([...MODULOS.map((m) => [m.clave, permisosDe(u.id).has(m.clave)])]) }));
  return new Response(JSON.stringify(out), { status: 200 });
}
async function POST({ request, cookies }) {
  const { error } = admin(cookies);
  if (error) return error;
  try {
    const b = await request.json();
    if (!b.usuario || !b.clave || !b.nombre_completo) {
      return new Response(JSON.stringify({ error: "Usuario, clave y nombre son obligatorios" }), { status: 400 });
    }
    const rol = b.rol === "admin" ? "admin" : "usuario";
    const r = db.prepare(`INSERT INTO usuarios (usuario, clave_hash, nombre_completo, rol, activo) VALUES (?,?,?,?,?)`).run(String(b.usuario).trim(), hashClave(b.clave), String(b.nombre_completo).trim(), rol, b.activo === false ? 0 : 1);
    return new Response(JSON.stringify({ id: Number(r.lastInsertRowid) }), { status: 201 });
  } catch (e) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}
async function PUT({ request, cookies }) {
  const { error } = admin(cookies);
  if (error) return error;
  try {
    const b = await request.json();
    const id = Number(b.id);
    const actual = db.prepare(`SELECT * FROM usuarios WHERE id = ?`).get(id);
    if (!actual) return new Response(JSON.stringify({ error: "Usuario no existe" }), { status: 404 });
    if (actual.rol === "admin" && b.rol && b.rol !== "admin") {
      const admins = db.prepare(`SELECT COUNT(*) AS c FROM usuarios WHERE rol = 'admin' AND activo = 1`).get().c;
      if (admins <= 1) return new Response(JSON.stringify({ error: "No puede degradar al último administrador" }), { status: 400 });
    }
    if (actual.rol === "admin" && b.activo === false && actual.usuario === "admin") {
      return new Response(JSON.stringify({ error: "No puede desactivar al usuario raíz" }), { status: 400 });
    }
    const nombre = b.nombre_completo !== void 0 ? String(b.nombre_completo) : actual.nombre_completo;
    const rol = b.rol === "admin" || b.rol === "usuario" ? b.rol : actual.rol;
    const activo = b.activo === void 0 ? actual.activo : b.activo ? 1 : 0;
    if (b.clave) {
      db.prepare(`UPDATE usuarios SET nombre_completo=?, rol=?, activo=?, clave_hash=? WHERE id=?`).run(nombre, rol, activo, hashClave(b.clave), id);
    } else {
      db.prepare(`UPDATE usuarios SET nombre_completo=?, rol=?, activo=? WHERE id=?`).run(nombre, rol, activo, id);
    }
    if (activo === 0) {
      db.prepare(`DELETE FROM sesiones WHERE usuario_id = ?`).run(id);
    }
    return new Response(JSON.stringify({ ok: true }));
  } catch (e) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}
async function DELETE({ request, cookies }) {
  const { error, user } = admin(cookies);
  if (error) return error;
  try {
    const { id } = await request.json();
    if (Number(id) === user.id) return new Response(JSON.stringify({ error: "No puede eliminarse a sí mismo" }), { status: 400 });
    const actual = db.prepare(`SELECT * FROM usuarios WHERE id = ?`).get(id);
    if (!actual) return new Response(JSON.stringify({ error: "Usuario no existe" }), { status: 404 });
    if (actual.rol === "admin") {
      const admins = db.prepare(`SELECT COUNT(*) AS c FROM usuarios WHERE rol = 'admin'`).get().c;
      if (admins <= 1) return new Response(JSON.stringify({ error: "No puede eliminar al último administrador" }), { status: 400 });
    }
    db.prepare(`DELETE FROM sesiones WHERE usuario_id = ?`).run(id);
    db.prepare(`DELETE FROM usuarios WHERE id = ?`).run(id);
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
