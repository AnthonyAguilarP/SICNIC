import { usuarioPorToken } from '../../lib/auth';
import { db } from '../../lib/db';

export const prerender = false;

function reqUser(cookies: any) {
  return usuarioPorToken(cookies.get('token')?.value) || null;
}

export async function GET({ cookies }: any) {
  if (!reqUser(cookies)) return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });
  const list = db.prepare(`SELECT * FROM productos ORDER BY nombre`).all();
  return new Response(JSON.stringify(list), { status: 200 });
}

export async function POST({ request, cookies }: any) {
  if (!reqUser(cookies)) return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });
  try {
    const b = await request.json();
    const r = db.prepare(`INSERT INTO productos (codigo, nombre, descripcion, precio, costo, stock) VALUES (?,?,?,?,?,?)`)
      .run(b.codigo, b.nombre, b.descripcion || '', Number(b.precio) || 0, Number(b.costo) || 0, Number(b.stock) || 0);
    return new Response(JSON.stringify({ id: Number(r.lastInsertRowid) }), { status: 201 });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}

export async function PUT({ request, cookies }: any) {
  if (!reqUser(cookies)) return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });
  try {
    const b = await request.json();
    db.prepare(`UPDATE productos SET codigo=?, nombre=?, descripcion=?, precio=?, costo=?, stock=?, activo=? WHERE id=?`)
      .run(b.codigo, b.nombre, b.descripcion || '', Number(b.precio) || 0, Number(b.costo) || 0, Number(b.stock) || 0, b.activo ?? 1, b.id);
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}

export async function DELETE({ request, cookies }: any) {
  if (!reqUser(cookies)) return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });
  try {
    const { id } = await request.json();
    db.prepare(`DELETE FROM productos WHERE id = ?`).run(id);
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}
