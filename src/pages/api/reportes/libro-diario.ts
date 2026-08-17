import { usuarioPorToken } from '../../../lib/auth';
import { db } from '../../../lib/db';

export const prerender = false;

export async function GET({ cookies, url }: any) {
  const user = usuarioPorToken(cookies.get('token')?.value);
  if (!user) return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });

  const desde = url.searchParams.get('desde') || '2000-01-01';
  const hasta = url.searchParams.get('hasta') || '2099-12-31';

  const asientos = db.prepare(`
    SELECT a.id, a.fecha, a.numero as asiento_numero, a.concepto, a.anulado, a.origen, d.cuenta_id, c.codigo, c.nombre as cuenta_nombre, c.tipo, d.debe, d.haber
    FROM asientos a
    JOIN asiento_detalle d ON d.asiento_id = a.id
    JOIN cuentas c ON c.id = d.cuenta_id
    WHERE date(a.fecha) BETWEEN date(?) AND date(?)
    ORDER BY a.fecha, a.numero, d.id
  `).all(desde, hasta) as any[];

  return new Response(JSON.stringify({ asientos }));
}
