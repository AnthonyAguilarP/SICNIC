import { usuarioPorToken } from '../../../lib/auth';
import { db } from '../../../lib/db';

export const prerender = false;

export async function GET({ cookies, url }: any) {
  const user = usuarioPorToken(cookies.get('token')?.value);
  if (!user) return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });

  const hasta = url.searchParams.get('hasta') || '2099-12-31';

  const mov = db.prepare(`
    SELECT d.cuenta_id, c.codigo, c.nombre, c.tipo, c.naturaleza, SUM(d.debe) AS debe, SUM(d.haber) AS haber
    FROM asiento_detalle d
    JOIN asientos a ON a.id = d.asiento_id
    JOIN cuentas c ON c.id = d.cuenta_id
    WHERE date(a.fecha) <= date(?) AND a.anulado = 0
    GROUP BY d.cuenta_id
  `).all(hasta) as any[];

  // Resultado del ejercicio = Ingresos - (Costos + Gastos)
  const ingresos = mov.filter(m => m.tipo === 'ingreso').reduce((s, m) => s + (m.haber - m.debe), 0);
  const gastos = mov.filter(m => m.tipo === 'costo' || m.tipo === 'gasto').reduce((s, m) => s + (m.debe - m.haber), 0);
  const resultado = ingresos - gastos;

  // Activos: naturaleza deudora -> debe - haber
  const activos = mov
    .filter(m => m.tipo === 'activo')
    .map(m => ({ codigo: m.codigo, nombre: m.nombre, saldo: m.debe - m.haber }))
    .filter(m => m.saldo !== 0);

  // Pasivos: naturaleza acreedora
  const pasivos = mov
    .filter(m => m.tipo === 'pasivo')
    .map(m => ({ codigo: m.codigo, nombre: m.nombre, saldo: m.haber - m.debe }))
    .filter(m => m.saldo !== 0);

  const capital = mov
    .filter(m => m.tipo === 'capital' && !['3.1.03'].includes(m.codigo))
    .map(m => ({ codigo: m.codigo, nombre: m.nombre, saldo: m.haber - m.debe }))
    .filter(m => m.saldo !== 0);

  const totalActivos = activos.reduce((s, m) => s + m.saldo, 0);
  const totalPasivos = pasivos.reduce((s, m) => s + m.saldo, 0);
  const totalCapital = capital.reduce((s, m) => s + m.saldo, 0);

  return new Response(JSON.stringify({
    activos, pasivos, capital,
    resultado_del_ejercicio: resultado,
    totalActivos, totalPasivos,
    totalPasivoCapital: totalPasivos + totalCapital + resultado,
  }));
}
