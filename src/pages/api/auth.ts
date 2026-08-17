import { verificarClave, crearSesion, usuarioPorToken, destruirSesion } from '../../lib/auth';
import { db } from '../../lib/db';

export const prerender = false;

export async function POST({ request, cookies }: any) {
  try {
    const body = await request.json();
    const u = db.prepare(`SELECT * FROM usuarios WHERE usuario = ? AND activo = 1`).get(body.usuario) as any;
    if (!u || !verificarClave(body.clave, u.clave_hash)) {
      return new Response(JSON.stringify({ error: 'Usuario o clave incorrectos' }), { status: 401 });
    }
    const token = crearSesion(u.id);
    cookies.set('token', token, { path: '/', httpOnly: true, maxAge: 60 * 60 * 24 * 7, sameSite: 'lax' });
    return new Response(JSON.stringify({ ok: true, usuario: u.nombre_completo, rol: u.rol }), { status: 200 });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}

export async function GET({ cookies }: any) {
  const user = usuarioPorToken(cookies.get('token')?.value);
  if (!user) return new Response(JSON.stringify({ autenticado: false }), { status: 401 });
  return new Response(JSON.stringify({ autenticado: true, ...user }));
}
