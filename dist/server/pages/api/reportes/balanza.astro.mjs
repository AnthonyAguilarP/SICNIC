import { u as usuarioPorToken, d as db } from '../../../chunks/auth_BQdw0LtR.mjs';
export { renderers } from '../../../renderers.mjs';

const prerender = false;
async function GET({ cookies, url }) {
  const user = usuarioPorToken(cookies.get("token")?.value);
  if (!user) return new Response(JSON.stringify({ error: "No autorizado" }), { status: 401 });
  const desde = url.searchParams.get("desde") || "2000-01-01";
  const hasta = url.searchParams.get("hasta") || "2099-12-31";
  const anterior = db.prepare(`
    SELECT d.cuenta_id, SUM(d.debe) AS debe, SUM(d.haber) AS haber
    FROM asiento_detalle d JOIN asientos a ON a.id = d.asiento_id
    WHERE date(a.fecha) < date(?) AND a.anulado = 0
    GROUP BY d.cuenta_id
  `).all(desde);
  const periodo = db.prepare(`
    SELECT d.cuenta_id, SUM(d.debe) AS debe, SUM(d.haber) AS haber
    FROM asiento_detalle d JOIN asientos a ON a.id = d.asiento_id
    WHERE date(a.fecha) BETWEEN date(?) AND date(?) AND a.anulado = 0
    GROUP BY d.cuenta_id
  `).all(desde, hasta);
  const cuentas = db.prepare(`SELECT id, codigo, nombre, tipo, naturaleza FROM cuentas WHERE activa = 1 ORDER BY codigo`).all();
  function porCuenta(arr, id) {
    const r = arr.find((x) => x.cuenta_id === id);
    return { debe: r?.debe || 0, haber: r?.haber || 0 };
  }
  const filas = cuentas.map((c) => {
    const ant = porCuenta(anterior, c.id);
    const per = porCuenta(periodo, c.id);
    const netoAnterior = ant.debe - ant.haber;
    const netoPeriodo = per.debe - per.haber;
    const netoNuevo = netoAnterior + netoPeriodo;
    return {
      codigo: c.codigo,
      nombre: c.nombre,
      tipo: c.tipo,
      naturaleza: c.naturaleza,
      anterior_deudor: netoAnterior > 0 ? netoAnterior : 0,
      anterior_acreedor: netoAnterior < 0 ? -netoAnterior : 0,
      debe: per.debe,
      haber: per.haber,
      saldo_deudor: netoNuevo > 0 ? netoNuevo : 0,
      saldo_acreedor: netoNuevo < 0 ? -netoNuevo : 0
    };
  });
  return new Response(JSON.stringify({ filas }));
}

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
