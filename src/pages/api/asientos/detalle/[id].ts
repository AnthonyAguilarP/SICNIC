import { usuarioPorToken } from '../../../../lib/auth';
import { db } from '../../../../lib/db';

export const prerender = false;

export async function GET({ params, cookies }: any) {
  const user = usuarioPorToken(cookies.get('token')?.value);
  if (!user) return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });
  const detalle = db.prepare(`
    SELECT d.id, d.cuenta_id, d.descripcion, d.debe, d.haber, c.codigo, c.nombre
    FROM asiento_detalle d JOIN cuentas c ON c.id = d.cuenta_id
    WHERE d.asiento_id = ?
  `).all(Number(params.id));
  return new Response(JSON.stringify(detalle));
}
