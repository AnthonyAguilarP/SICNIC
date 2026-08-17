import { usuarioPorToken } from '../../lib/auth';
import { db } from '../../lib/db';

export const prerender = false;

function reqUser(cookies: any) {
  return usuarioPorToken(cookies.get('token')?.value) || null;
}

export async function GET({ cookies }: any) {
  if (!reqUser(cookies)) return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });
  const list = db.prepare(`SELECT * FROM cuentas ORDER BY codigo`).all();
  return new Response(JSON.stringify(list), { status: 200 });
}

export async function POST({ request, cookies }: any) {
  if (!reqUser(cookies)) return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });
  try {
    const b = await request.json();
    const r = db.prepare(`INSERT INTO cuentas (codigo, nombre, tipo, naturaleza, activa) VALUES (?,?,?,?,1)`)
      .run(b.codigo, b.nombre, b.tipo, b.naturaleza);
    return new Response(JSON.stringify({ id: Number(r.lastInsertRowid) }), { status: 201 });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}

export async function PUT({ request, cookies }: any) {
  if (!reqUser(cookies)) return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });
  try {
    const b = await request.json();
    db.prepare(`UPDATE cuentas SET codigo=?, nombre=?, tipo=?, naturaleza=?, activa=? WHERE id=?`)
      .run(b.codigo, b.nombre, b.tipo, b.naturaleza, b.activa ?? 1, b.id);
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}
