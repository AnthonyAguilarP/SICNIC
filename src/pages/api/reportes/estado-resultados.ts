import { usuarioPorToken } from '../../../lib/auth';
import { db } from '../../../lib/db';

export const prerender = false;

export async function GET({ cookies, url }: any) {
  const user = usuarioPorToken(cookies.get('token')?.value);
  if (!user) return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });

  const desde = url.searchParams.get('desde') || '2000-01-01';
  const hasta = url.searchParams.get('hasta') || '2099-12-31';

  const mov = db.prepare(`
    SELECT d.cuenta_id, c.codigo, c.nombre, c.tipo, c.naturaleza, SUM(d.debe) AS debe, SUM(d.haber) AS haber
    FROM asiento_detalle d
    JOIN asientos a ON a.id = d.asiento_id
    JOIN cuentas c ON c.id = d.cuenta_id
    WHERE date(a.fecha) BETWEEN date(?) AND date(?) AND a.anulado = 0
    GROUP BY d.cuenta_id
  `).all(desde, hasta) as any[];

  const ingresos = mov.filter(m => m.tipo === 'ingreso').map(m => ({ codigo: m.codigo, nombre: m.nombre, saldo: m.haber - m.debe })).filter(m => m.saldo !== 0);
  const gastos = mov.filter(m => m.tipo === 'costo' || m.tipo === 'gasto').map(m => ({ codigo: m.codigo, nombre: m.nombre, saldo: m.debe - m.haber })).filter(m => m.saldo !== 0);

  const totalIngresos = ingresos.reduce((s, m) => s + m.saldo, 0);
  const totalEgresos = gastos.reduce((s, m) => s + m.saldo, 0);

  return new Response(JSON.stringify({
    ingresos, gastos, totalIngresos, totalEgresos,
    resultado: totalIngresos - totalEgresos,
  }));
}
