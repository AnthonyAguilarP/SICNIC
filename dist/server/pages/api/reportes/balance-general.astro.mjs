import { u as usuarioPorToken, d as db } from '../../../chunks/auth_BQdw0LtR.mjs';
export { renderers } from '../../../renderers.mjs';

const prerender = false;
async function GET({ cookies, url }) {
  const user = usuarioPorToken(cookies.get("token")?.value);
  if (!user) return new Response(JSON.stringify({ error: "No autorizado" }), { status: 401 });
  const hasta = url.searchParams.get("hasta") || "2099-12-31";
  const mov = db.prepare(`
    SELECT d.cuenta_id, c.codigo, c.nombre, c.tipo, c.naturaleza, SUM(d.debe) AS debe, SUM(d.haber) AS haber
    FROM asiento_detalle d
    JOIN asientos a ON a.id = d.asiento_id
    JOIN cuentas c ON c.id = d.cuenta_id
    WHERE date(a.fecha) <= date(?) AND a.anulado = 0
    GROUP BY d.cuenta_id
  `).all(hasta);
  const ingresos = mov.filter((m) => m.tipo === "ingreso").reduce((s, m) => s + (m.haber - m.debe), 0);
  const gastos = mov.filter((m) => m.tipo === "costo" || m.tipo === "gasto").reduce((s, m) => s + (m.debe - m.haber), 0);
  const resultado = ingresos - gastos;
  const activos = mov.filter((m) => m.tipo === "activo").map((m) => ({ codigo: m.codigo, nombre: m.nombre, saldo: m.debe - m.haber })).filter((m) => m.saldo !== 0);
  const pasivos = mov.filter((m) => m.tipo === "pasivo").map((m) => ({ codigo: m.codigo, nombre: m.nombre, saldo: m.haber - m.debe })).filter((m) => m.saldo !== 0);
  const capital = mov.filter((m) => m.tipo === "capital" && !["3.1.03"].includes(m.codigo)).map((m) => ({ codigo: m.codigo, nombre: m.nombre, saldo: m.haber - m.debe })).filter((m) => m.saldo !== 0);
  const totalActivos = activos.reduce((s, m) => s + m.saldo, 0);
  const totalPasivos = pasivos.reduce((s, m) => s + m.saldo, 0);
  const totalCapital = capital.reduce((s, m) => s + m.saldo, 0);
  return new Response(JSON.stringify({
    activos,
    pasivos,
    capital,
    resultado_del_ejercicio: resultado,
    totalActivos,
    totalPasivos,
    totalPasivoCapital: totalPasivos + totalCapital + resultado
  }));
}

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
