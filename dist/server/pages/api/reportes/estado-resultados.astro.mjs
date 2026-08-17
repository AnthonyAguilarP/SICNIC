import { u as usuarioPorToken, d as db } from '../../../chunks/auth_BQdw0LtR.mjs';
export { renderers } from '../../../renderers.mjs';

const prerender = false;
async function GET({ cookies, url }) {
  const user = usuarioPorToken(cookies.get("token")?.value);
  if (!user) return new Response(JSON.stringify({ error: "No autorizado" }), { status: 401 });
  const desde = url.searchParams.get("desde") || "2000-01-01";
  const hasta = url.searchParams.get("hasta") || "2099-12-31";
  const mov = db.prepare(`
    SELECT d.cuenta_id, c.codigo, c.nombre, c.tipo, c.naturaleza, SUM(d.debe) AS debe, SUM(d.haber) AS haber
    FROM asiento_detalle d
    JOIN asientos a ON a.id = d.asiento_id
    JOIN cuentas c ON c.id = d.cuenta_id
    WHERE date(a.fecha) BETWEEN date(?) AND date(?) AND a.anulado = 0
    GROUP BY d.cuenta_id
  `).all(desde, hasta);
  const ingresos = mov.filter((m) => m.tipo === "ingreso").map((m) => ({ codigo: m.codigo, nombre: m.nombre, saldo: m.haber - m.debe })).filter((m) => m.saldo !== 0);
  const gastos = mov.filter((m) => m.tipo === "costo" || m.tipo === "gasto").map((m) => ({ codigo: m.codigo, nombre: m.nombre, saldo: m.debe - m.haber })).filter((m) => m.saldo !== 0);
  const totalIngresos = ingresos.reduce((s, m) => s + m.saldo, 0);
  const totalEgresos = gastos.reduce((s, m) => s + m.saldo, 0);
  return new Response(JSON.stringify({
    ingresos,
    gastos,
    totalIngresos,
    totalEgresos,
    resultado: totalIngresos - totalEgresos
  }));
}

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
