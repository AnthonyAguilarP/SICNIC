import { d as db, u as usuarioPorToken } from '../../chunks/auth_BQdw0LtR.mjs';
export { renderers } from '../../renderers.mjs';

const prerender = false;
function requireAuth(cookies) {
  const user = usuarioPorToken(cookies.get("token")?.value);
  if (!user) return { error: new Response(JSON.stringify({ error: "No autorizado" }), { status: 401 }) };
  return { user };
}
async function GET({ cookies }) {
  const { error } = requireAuth(cookies);
  if (error) return error;
  const emp = db.prepare(`SELECT * FROM empresa WHERE id = 1`).get();
  return new Response(JSON.stringify(emp), { status: 200 });
}
async function PUT({ request, cookies }) {
  const { error } = requireAuth(cookies);
  if (error) return error;
  const b = await request.json();
  db.prepare(`UPDATE empresa SET
    nombre=?, ruc=?, nombre_comercial=?, direccion=?, telefono=?, municipio=?, departamento=?, numero_autorizacion=?, iva_porcentaje=?
    WHERE id=1`).run(
    b.nombre || "",
    b.ruc || "",
    b.nombre_comercial || "",
    b.direccion || "",
    b.telefono || "",
    b.municipio || "",
    b.departamento || "",
    b.numero_autorizacion || "",
    Number(b.iva_porcentaje) || 15
  );
  return new Response(JSON.stringify({ ok: true }));
}

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET,
  PUT,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
