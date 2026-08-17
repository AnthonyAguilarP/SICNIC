import { usuarioPorToken } from '../../lib/auth';
import { db } from '../../lib/db';

export const prerender = false;

function requireAuth(cookies: any) {
  const user = usuarioPorToken(cookies.get('token')?.value);
  if (!user) return { error: new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 }) };
  return { user };
}

export async function GET({ cookies }: any) {
  const { error } = requireAuth(cookies);
  if (error) return error;
  const emp = db.prepare(`SELECT * FROM empresa WHERE id = 1`).get() as any;
  return new Response(JSON.stringify(emp), { status: 200 });
}

export async function PUT({ request, cookies }: any) {
  const { error } = requireAuth(cookies);
  if (error) return error;
  const b = await request.json();
  db.prepare(`UPDATE empresa SET
    nombre=?, ruc=?, nombre_comercial=?, direccion=?, telefono=?, municipio=?, departamento=?, numero_autorizacion=?, iva_porcentaje=?
    WHERE id=1`).run(
    b.nombre || '', b.ruc || '', b.nombre_comercial || '', b.direccion || '',
    b.telefono || '', b.municipio || '', b.departamento || '', b.numero_autorizacion || '',
    Number(b.iva_porcentaje) || 15
  );
  return new Response(JSON.stringify({ ok: true }));
}
