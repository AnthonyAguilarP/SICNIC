import { usuarioPorToken } from '../../../lib/auth';
import { db } from '../../../lib/db';

export const prerender = false;

export async function GET({ params, cookies }: any) {
  const user = usuarioPorToken(cookies.get('token')?.value);
  if (!user) return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });
  const f = db.prepare(`SELECT * FROM facturas WHERE id = ?`).get(Number(params.id)) as any;
  if (!f) return new Response(JSON.stringify({ error: 'No encontrada' }), { status: 404 });
  const detalle = db.prepare(`SELECT * FROM factura_detalle WHERE factura_id = ?`).all(f.id);
  const emp = db.prepare(`SELECT * FROM empresa WHERE id = 1`).get();
  return new Response(JSON.stringify({ factura: f, detalle, empresa: emp }));
}
