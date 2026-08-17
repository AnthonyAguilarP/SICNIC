import { usuarioPorToken } from '../../../lib/auth';
import { db } from '../../../lib/db';

export const prerender = false;

export async function GET({ cookies, url }: any) {
  const user = usuarioPorToken(cookies.get('token')?.value);
  if (!user) return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });

  const desde = url.searchParams.get('desde') || '2000-01-01';
  const hasta = url.searchParams.get('hasta') || '2099-12-31';
  const cuentaId = url.searchParams.get('cuenta') ? Number(url.searchParams.get('cuenta')) : null;

  let filas: any[];
  if (cuentaId) {
    filas = db.prepare(`
      SELECT c.id, c.codigo, c.nombre as cuenta_nombre, c.naturaleza, a.fecha, a.numero as asiento_numero, a.concepto, d.debe, d.haber
      FROM asientos a
      JOIN asiento_detalle d ON d.asiento_id = a.id
      JOIN cuentas c ON c.id = d.cuenta_id
      WHERE c.id = ? AND date(a.fecha) BETWEEN date(?) AND date(?)
      ORDER BY a.fecha, a.numero
    `).all(cuentaId, desde, hasta) as any[];
  } else {
    filas = db.prepare(`
      SELECT c.id, c.codigo, c.nombre as cuenta_nombre, c.naturaleza, a.fecha, a.numero as asiento_numero, a.concepto, d.debe, d.haber
      FROM asientos a
      JOIN asiento_detalle d ON d.asiento_id = a.id
      JOIN cuentas c ON c.id = d.cuenta_id
      WHERE date(a.fecha) BETWEEN date(?) AND date(?)
      ORDER BY c.codigo, a.fecha, a.numero
    `).all(desde, hasta) as any[];
  }

  const cuentas = db.prepare(`SELECT id, codigo, nombre FROM cuentas WHERE activa = 1 ORDER BY codigo`).all();

  return new Response(JSON.stringify({ filas, cuentas }));
}
