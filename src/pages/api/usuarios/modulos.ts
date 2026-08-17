import { usuarioPorToken } from '../../../lib/auth';
import { esAdmin, MODULOS, ADMIN_ONLY } from '../../../lib/permisos';

export const prerender = false;

export async function GET({ cookies }: any) {
  const user = usuarioPorToken(cookies.get('token')?.value);
  if (!user) return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });
  if (!esAdmin(user)) return new Response(JSON.stringify({ error: 'Solo administradores' }), { status: 403 });
  return new Response(JSON.stringify({ esAdmin: esAdmin(user), modulos: MODULOS, adminOnly: ADMIN_ONLY }), { status: 200 });
}