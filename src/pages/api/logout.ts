import { usuarioPorToken, destruirSesion } from '../../lib/auth';

export const prerender = false;

export async function POST({ cookies }: any) {
  const token = cookies.get('token')?.value;
  if (token) destruirSesion(token);
  cookies.delete('token', { path: '/' });
  return new Response(JSON.stringify({ ok: true }));
}
