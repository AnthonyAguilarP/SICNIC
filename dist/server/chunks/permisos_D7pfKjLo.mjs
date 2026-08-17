import { d as db } from './auth_BQdw0LtR.mjs';

const MODULOS = [
  { clave: "facturas", etiqueta: "Facturación", ruta: "/facturas" },
  { clave: "notas-credito", etiqueta: "Notas de Crédito", ruta: "/notas-credito" },
  { clave: "recibos", etiqueta: "Recibos de Caja", ruta: "/recibos" },
  { clave: "asientos", etiqueta: "Comprobantes de Diario", ruta: "/asientos" },
  { clave: "cuentas", etiqueta: "Catálogo de Cuentas", ruta: "/cuentas" },
  { clave: "productos", etiqueta: "Inventario", ruta: "/productos" },
  { clave: "clientes", etiqueta: "Clientes", ruta: "/clientes" },
  { clave: "reportes", etiqueta: "Reportes", ruta: "/reportes" },
  { clave: "empresa", etiqueta: "Datos de la Empresa", ruta: "/empresa" },
  { clave: "backup", etiqueta: "Respaldos", ruta: "/backup" },
  { clave: "usuarios", etiqueta: "Usuarios y Permisos", ruta: "/usuarios" }
];
const ADMIN_ONLY = ["empresa", "backup", "usuarios"];
function esAdmin(user) {
  return !!user && user.rol === "admin";
}
function permisosDe(usuarioId) {
  const rows = db.prepare(`SELECT modulo, permitido FROM permisos WHERE usuario_id = ?`).all(usuarioId);
  return new Set(rows.filter((r) => r.permitido).map((r) => r.modulo));
}
function puede(user, modulo) {
  if (!user) return false;
  if (esAdmin(user)) return true;
  return permisosDe(user.id).has(modulo);
}
function moduloDeRuta(ruta) {
  const r = ruta.split("?")[0];
  for (const m of MODULOS) {
    if (r === m.ruta || r.startsWith(m.ruta + "/")) return m.clave;
  }
  if (r.startsWith("/api/")) {
    const base = r.replace("/api/", "");
    for (const m of MODULOS) {
      if (base === m.clave || base.startsWith(m.clave + "/")) return m.clave;
    }
  }
  return null;
}

export { ADMIN_ONLY as A, MODULOS as M, puede as a, esAdmin as e, moduloDeRuta as m, permisosDe as p };
