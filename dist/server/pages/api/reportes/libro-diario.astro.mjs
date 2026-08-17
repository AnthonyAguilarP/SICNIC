import { u as usuarioPorToken, d as db } from '../../../chunks/auth_BQdw0LtR.mjs';
export { renderers } from '../../../renderers.mjs';

const prerender = false;
async function GET({ cookies, url }) {
  const user = usuarioPorToken(cookies.get("token")?.value);
  if (!user) return new Response(JSON.stringify({ error: "No autorizado" }), { status: 401 });
  const desde = url.searchParams.get("desde") || "2000-01-01";
  const hasta = url.searchParams.get("hasta") || "2099-12-31";
  const asientos = db.prepare(`
    SELECT a.id, a.fecha, a.numero as asiento_numero, a.concepto, a.anulado, a.origen, d.cuenta_id, c.codigo, c.nombre as cuenta_nombre, c.tipo, d.debe, d.haber
    FROM asientos a
    JOIN asiento_detalle d ON d.asiento_id = a.id
    JOIN cuentas c ON c.id = d.cuenta_id
    WHERE date(a.fecha) BETWEEN date(?) AND date(?)
    ORDER BY a.fecha, a.numero, d.id
  `).all(desde, hasta);
  return new Response(JSON.stringify({ asientos }));
}

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
