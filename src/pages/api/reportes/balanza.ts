import { usuarioPorToken } from '../../../lib/auth';
import { db } from '../../../lib/db';

export const prerender = false;

export async function GET({ cookies, url }: any) {
  const user = usuarioPorToken(cookies.get('token')?.value);
  if (!user) return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });

  const desde = url.searchParams.get('desde') || '2000-01-01';
  const hasta = url.searchParams.get('hasta') || '2099-12-31';

  // Saldo anterior: movimientos antes de "desde"
  const anterior = db.prepare(`
    SELECT d.cuenta_id, SUM(d.debe) AS debe, SUM(d.haber) AS haber
    FROM asiento_detalle d JOIN asientos a ON a.id = d.asiento_id
    WHERE date(a.fecha) < date(?) AND a.anulado = 0
    GROUP BY d.cuenta_id
  `).all(desde) as any[];

  // Movimientos del periodo
  const periodo = db.prepare(`
    SELECT d.cuenta_id, SUM(d.debe) AS debe, SUM(d.haber) AS haber
    FROM asiento_detalle d JOIN asientos a ON a.id = d.asiento_id
    WHERE date(a.fecha) BETWEEN date(?) AND date(?) AND a.anulado = 0
    GROUP BY d.cuenta_id
  `).all(desde, hasta) as any[];

  const cuentas = db.prepare(`SELECT id, codigo, nombre, tipo, naturaleza FROM cuentas WHERE activa = 1 ORDER BY codigo`).all() as any[];

  function porCuenta(arr: any[], id: number) {
    const r = arr.find((x: any) => x.cuenta_id === id);
    return { debe: r?.debe || 0, haber: r?.haber || 0 };
  }

  const filas = cuentas.map((c) => {
    const ant = porCuenta(anterior, c.id);
    const per = porCuenta(periodo, c.id);
    const netoAnterior = ant.debe - ant.haber;
    const netoPeriodo = per.debe - per.haber;
    const netoNuevo = netoAnterior + netoPeriodo;
    return {
      codigo: c.codigo, nombre: c.nombre, tipo: c.tipo, naturaleza: c.naturaleza,
      anterior_deudor: netoAnterior > 0 ? netoAnterior : 0,
      anterior_acreedor: netoAnterior < 0 ? -netoAnterior : 0,
      debe: per.debe, haber: per.haber,
      saldo_deudor: netoNuevo > 0 ? netoNuevo : 0,
      saldo_acreedor: netoNuevo < 0 ? -netoNuevo : 0,
    };
  });

  return new Response(JSON.stringify({ filas }));
}
