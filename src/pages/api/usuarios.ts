import { usuarioPorToken, hashClave } from '../../lib/auth';
import { db } from '../../lib/db';
import { esAdmin, permisosDe, MODULOS } from '../../lib/permisos';

export const prerender = false;

function admin(cookies: any) {
  const user = usuarioPorToken(cookies.get('token')?.value);
  if (!user) return { error: new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 }) };
  if (!esAdmin(user)) return { error: new Response(JSON.stringify({ error: 'Solo administradores' }), { status: 403 }) };
  return { user };
}

export async function GET({ cookies }: any) {
  const { error } = admin(cookies);
  if (error) return error;
  const list = db.prepare(`SELECT id, usuario, nombre_completo, rol, activo, creado_en FROM usuarios ORDER BY id`).all() as any[];
  const out = list.map((u) => ({ ...u, permisos: Object.fromEntries([...MODULOS.map((m) => [m.clave, permisosDe(u.id).has(m.clave)])]) }));
  return new Response(JSON.stringify(out), { status: 200 });
}

export async function POST({ request, cookies }: any) {
  const { error } = admin(cookies);
  if (error) return error;
  try {
    const b = await request.json();
    if (!b.usuario || !b.clave || !b.nombre_completo) {
      return new Response(JSON.stringify({ error: 'Usuario, clave y nombre son obligatorios' }), { status: 400 });
    }
    const rol = b.rol === 'admin' ? 'admin' : 'usuario';
    const r = db.prepare(`INSERT INTO usuarios (usuario, clave_hash, nombre_completo, rol, activo) VALUES (?,?,?,?,?)`)
      .run(String(b.usuario).trim(), hashClave(b.clave), String(b.nombre_completo).trim(), rol, b.activo === false ? 0 : 1);
    return new Response(JSON.stringify({ id: Number(r.lastInsertRowid) }), { status: 201 });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}

export async function PUT({ request, cookies }: any) {
  const { error } = admin(cookies);
  if (error) return error;
  try {
    const b = await request.json();
    const id = Number(b.id);
    const actual = db.prepare(`SELECT * FROM usuarios WHERE id = ?`).get(id) as any;
    if (!actual) return new Response(JSON.stringify({ error: 'Usuario no existe' }), { status: 404 });

    if (actual.rol === 'admin' && b.rol && b.rol !== 'admin') {
      const admins = (db.prepare(`SELECT COUNT(*) AS c FROM usuarios WHERE rol = 'admin' AND activo = 1`).get() as any).c;
      if (admins <= 1) return new Response(JSON.stringify({ error: 'No puede degradar al último administrador' }), { status: 400 });
    }
    if (actual.rol === 'admin' && b.activo === false && actual.usuario === 'admin') {
      return new Response(JSON.stringify({ error: 'No puede desactivar al usuario raíz' }), { status: 400 });
    }

    const nombre = b.nombre_completo !== undefined ? String(b.nombre_completo) : actual.nombre_completo;
    const rol = b.rol === 'admin' || b.rol === 'usuario' ? b.rol : actual.rol;
    const activo = b.activo === undefined ? actual.activo : (b.activo ? 1 : 0);

    if (b.clave) {
      db.prepare(`UPDATE usuarios SET nombre_completo=?, rol=?, activo=?, clave_hash=? WHERE id=?`)
        .run(nombre, rol, activo, hashClave(b.clave), id);
    } else {
      db.prepare(`UPDATE usuarios SET nombre_completo=?, rol=?, activo=? WHERE id=?`).run(nombre, rol, activo, id);
    }
    if (activo === 0) {
      db.prepare(`DELETE FROM sesiones WHERE usuario_id = ?`).run(id);
    }
    return new Response(JSON.stringify({ ok: true }));
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}

export async function DELETE({ request, cookies }: any) {
  const { error, user } = admin(cookies);
  if (error) return error;
  try {
    const { id } = await request.json();
    if (Number(id) === user.id) return new Response(JSON.stringify({ error: 'No puede eliminarse a sí mismo' }), { status: 400 });
    const actual = db.prepare(`SELECT * FROM usuarios WHERE id = ?`).get(id) as any;
    if (!actual) return new Response(JSON.stringify({ error: 'Usuario no existe' }), { status: 404 });
    if (actual.rol === 'admin') {
      const admins = (db.prepare(`SELECT COUNT(*) AS c FROM usuarios WHERE rol = 'admin'`).get() as any).c;
      if (admins <= 1) return new Response(JSON.stringify({ error: 'No puede eliminar al último administrador' }), { status: 400 });
    }
    db.prepare(`DELETE FROM sesiones WHERE usuario_id = ?`).run(id);
    db.prepare(`DELETE FROM usuarios WHERE id = ?`).run(id);
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}