import Database from 'better-sqlite3';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const dataDir = process.env.DATA_DIR || path.join(process.cwd(), "data");
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}
const db = new Database(path.join(dataDir, "contabilidad.db"));
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");
db.exec(`
CREATE TABLE IF NOT EXISTS empresa (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  nombre TEXT DEFAULT '',
  ruc TEXT DEFAULT '',
  nombre_comercial TEXT DEFAULT '',
  direccion TEXT DEFAULT '',
  telefono TEXT DEFAULT '',
  municipio TEXT DEFAULT '',
  departamento TEXT DEFAULT '',
  numero_autorizacion TEXT DEFAULT '',
  iva_porcentaje REAL DEFAULT 15,
  creado_en TEXT DEFAULT (datetime('now','localtime'))
);

CREATE TABLE IF NOT EXISTS usuarios (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  usuario TEXT UNIQUE NOT NULL,
  clave_hash TEXT NOT NULL,
  nombre_completo TEXT NOT NULL,
  rol TEXT DEFAULT 'admin',
  activo INTEGER DEFAULT 1,
  creado_en TEXT DEFAULT (datetime('now','localtime'))
);

CREATE TABLE IF NOT EXISTS sesiones (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  token TEXT UNIQUE NOT NULL,
  usuario_id INTEGER NOT NULL,
  creado_en TEXT DEFAULT (datetime('now','localtime')),
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);

CREATE TABLE IF NOT EXISTS permisos (
  usuario_id INTEGER NOT NULL,
  modulo TEXT NOT NULL,
  permitido INTEGER NOT NULL DEFAULT 1,
  PRIMARY KEY (usuario_id, modulo),
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS cuentas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  codigo TEXT UNIQUE NOT NULL,
  nombre TEXT NOT NULL,
  tipo TEXT NOT NULL CHECK (tipo IN ('activo','pasivo','capital','ingreso','costo','gasto')),
  naturaleza TEXT NOT NULL CHECK (naturaleza IN ('deudora','acreedora')),
  activa INTEGER DEFAULT 1
);

CREATE TABLE IF NOT EXISTS asientos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  numero INTEGER NOT NULL,
  fecha TEXT NOT NULL,
  concepto TEXT NOT NULL,
  anulado INTEGER DEFAULT 0,
  origen TEXT DEFAULT 'manual',
  creado_en TEXT DEFAULT (datetime('now','localtime'))
);

CREATE TABLE IF NOT EXISTS asiento_detalle (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  asiento_id INTEGER NOT NULL,
  cuenta_id INTEGER NOT NULL,
  descripcion TEXT,
  debe REAL DEFAULT 0,
  haber REAL DEFAULT 0,
  FOREIGN KEY (asiento_id) REFERENCES asientos(id),
  FOREIGN KEY (cuenta_id) REFERENCES cuentas(id)
);

CREATE TABLE IF NOT EXISTS productos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  codigo TEXT UNIQUE NOT NULL,
  nombre TEXT NOT NULL,
  descripcion TEXT DEFAULT '',
  precio REAL DEFAULT 0,
  costo REAL DEFAULT 0,
  stock REAL DEFAULT 0,
  activo INTEGER DEFAULT 1,
  creado_en TEXT DEFAULT (datetime('now','localtime'))
);

CREATE TABLE IF NOT EXISTS clientes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT NOT NULL,
  ruc TEXT DEFAULT '',
  cedula TEXT DEFAULT '',
  direccion TEXT DEFAULT '',
  telefono TEXT DEFAULT '',
  activo INTEGER DEFAULT 1,
  creado_en TEXT DEFAULT (datetime('now','localtime'))
);

CREATE TABLE IF NOT EXISTS facturas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  serie TEXT DEFAULT 'A',
  numero INTEGER NOT NULL,
  tipo TEXT NOT NULL CHECK (tipo IN ('contado','credito','proforma')),
  fecha TEXT NOT NULL,
  cliente_id INTEGER,
  cliente_nombre TEXT NOT NULL,
  cliente_ruc TEXT DEFAULT '',
  concepto TEXT DEFAULT '',
  subtotal REAL DEFAULT 0,
  exento REAL DEFAULT 0,
  iva REAL DEFAULT 0,
  total REAL DEFAULT 0,
  anulada INTEGER DEFAULT 0,
  asiento_id INTEGER,
  creado_en TEXT DEFAULT (datetime('now','localtime')),
  FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);

CREATE TABLE IF NOT EXISTS factura_detalle (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  factura_id INTEGER NOT NULL,
  producto_id INTEGER,
  descripcion TEXT NOT NULL,
  cantidad REAL DEFAULT 1,
  precio REAL DEFAULT 0,
  subtotal REAL DEFAULT 0,
  FOREIGN KEY (factura_id) REFERENCES facturas(id)
);

CREATE TABLE IF NOT EXISTS notas_credito (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  serie TEXT DEFAULT 'NC',
  numero INTEGER NOT NULL,
  factura_id INTEGER,
  fecha TEXT NOT NULL,
  cliente_nombre TEXT DEFAULT '',
  concepto TEXT DEFAULT '',
  subtotal REAL DEFAULT 0,
  exento REAL DEFAULT 0,
  iva REAL DEFAULT 0,
  total REAL DEFAULT 0,
  anulada INTEGER DEFAULT 0,
  asiento_id INTEGER,
  creado_en TEXT DEFAULT (datetime('now','localtime')),
  FOREIGN KEY (factura_id) REFERENCES facturas(id)
);

CREATE TABLE IF NOT EXISTS notas_credito_detalle (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nota_id INTEGER NOT NULL,
  producto_id INTEGER,
  descripcion TEXT NOT NULL,
  cantidad REAL DEFAULT 1,
  precio REAL DEFAULT 0,
  subtotal REAL DEFAULT 0,
  FOREIGN KEY (nota_id) REFERENCES notas_credito(id)
);

CREATE TABLE IF NOT EXISTS recibos_caja (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  serie TEXT DEFAULT 'RC',
  numero INTEGER NOT NULL,
  fecha TEXT NOT NULL,
  cliente_id INTEGER,
  cliente_nombre TEXT NOT NULL,
  concepto TEXT DEFAULT '',
  monto REAL DEFAULT 0,
  anulado INTEGER DEFAULT 0,
  asiento_id INTEGER,
  creado_en TEXT DEFAULT (datetime('now','localtime')),
  FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);

CREATE TABLE IF NOT EXISTS salidas_bodega (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  serie TEXT DEFAULT 'SB',
  numero INTEGER NOT NULL,
  fecha TEXT NOT NULL,
  concepto TEXT DEFAULT '',
  anulado INTEGER DEFAULT 0,
  creado_en TEXT DEFAULT (datetime('now','localtime'))
);

CREATE TABLE IF NOT EXISTS salida_bodega_detalle (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  salida_id INTEGER NOT NULL,
  producto_id INTEGER,
  descripcion TEXT NOT NULL,
  cantidad REAL DEFAULT 1,
  FOREIGN KEY (salida_id) REFERENCES salidas_bodega(id)
);

CREATE TABLE IF NOT EXISTS contadores (
  tipo TEXT PRIMARY KEY,
  ultimo INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS backup_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  fecha TEXT DEFAULT (datetime('now','localtime')),
  ruta TEXT NOT NULL,
  tamano INTEGER DEFAULT 0
);
`);
function init() {
  const stmt = db.prepare("SELECT COUNT(*) AS c FROM usuarios");
  const r = stmt.get();
  if (r.c === 0) {
    const salt = crypto.randomBytes(16).toString("hex");
    const hash = crypto.scryptSync("admin123", salt, 64).toString("hex");
    db.prepare(`INSERT INTO usuarios (usuario, clave_hash, nombre_completo, rol) VALUES (?,?,?,?)`).run("admin", `${salt}:${hash}`, "Administrador", "admin");
    db.prepare(`INSERT INTO empresa (id) VALUES (1)`).run();
    const cuentas = [
      ["1", "Activo", "activo", "deudora"],
      ["1.1", "Activo Corriente", "activo", "deudora"],
      ["1.1.01", "Caja", "activo", "deudora"],
      ["1.1.02", "Bancos", "activo", "deudora"],
      ["1.1.03", "Cuentas por Cobrar", "activo", "deudora"],
      ["1.1.04", "Inventario", "activo", "deudora"],
      ["1.1.05", "IVA Acreditable", "activo", "deudora"],
      ["1.2", "Activo No Corriente", "activo", "deudora"],
      ["1.2.01", "Propiedad, Planta y Equipo", "activo", "deudora"],
      ["1.2.02", "Depreciación Acumulada", "activo", "acreedora"],
      ["2", "Pasivo", "pasivo", "acreedora"],
      ["2.1", "Pasivo Corriente", "pasivo", "acreedora"],
      ["2.1.01", "Proveedores", "pasivo", "acreedora"],
      ["2.1.02", "IVA por Pagar", "pasivo", "acreedora"],
      ["2.1.03", "Retenciones por Pagar", "pasivo", "acreedora"],
      ["2.1.04", "Cuentas por Pagar", "pasivo", "acreedora"],
      ["2.2", "Pasivo No Corriente", "pasivo", "acreedora"],
      ["2.2.01", "Préstamos Bancarios a Largo Plazo", "pasivo", "acreedora"],
      ["3", "Capital", "capital", "acreedora"],
      ["3.1", "Capital Contable", "capital", "acreedora"],
      ["3.1.01", "Capital Social", "capital", "acreedora"],
      ["3.1.02", "Resultados Acumulados", "capital", "acreedora"],
      ["3.1.03", "Resultado del Ejercicio", "capital", "acreedora"],
      ["4", "Ingresos", "ingreso", "acreedora"],
      ["4.1", "Ingresos por Ventas", "ingreso", "acreedora"],
      ["4.1.01", "Ventas", "ingreso", "acreedora"],
      ["4.1.02", "Devoluciones y Descuentos sobre Ventas", "ingreso", "deudora"],
      ["5", "Costos y Gastos", "gasto", "deudora"],
      ["5.1", "Costo de Venta", "costo", "deudora"],
      ["5.1.01", "Costo de Venta", "costo", "deudora"],
      ["5.2", "Gastos de Operación", "gasto", "deudora"],
      ["5.2.01", "Gastos de Administración", "gasto", "deudora"],
      ["5.2.02", "Gastos de Venta", "gasto", "deudora"],
      ["5.2.03", "Gastos Financieros", "gasto", "deudora"]
    ];
    const ins = db.prepare(`INSERT INTO cuentas (codigo, nombre, tipo, naturaleza) VALUES (?,?,?,?)`);
    for (const c of cuentas) ins.run(...c);
    db.prepare(`INSERT INTO contadores (tipo, ultimo) VALUES ('factura', 0)`).run();
    db.prepare(`INSERT INTO contadores (tipo, ultimo) VALUES ('asiento', 0)`).run();
    db.prepare(`INSERT INTO contadores (tipo, ultimo) VALUES ('notacredito', 0)`).run();
    db.prepare(`INSERT INTO contadores (tipo, ultimo) VALUES ('recibo', 0)`).run();
    db.prepare(`INSERT INTO contadores (tipo, ultimo) VALUES ('salida', 0)`).run();
  }
}
init();
function nextNumber(tipo) {
  const tx = db.transaction(() => {
    db.prepare(`INSERT INTO contadores (tipo, ultimo) VALUES (?, 1)
      ON CONFLICT(tipo) DO UPDATE SET ultimo = ultimo + 1`).run(tipo);
    const r = db.prepare(`SELECT ultimo FROM contadores WHERE tipo = ?`).get(tipo);
    return r.ultimo;
  });
  return tx();
}

function hashClave(clave) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(clave, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}
function verificarClave(clave, stored) {
  const [salt, hash] = stored.split(":");
  const test = crypto.scryptSync(clave, salt, 64).toString("hex");
  return crypto.timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(test, "hex"));
}
function crearSesion(usuarioId) {
  const token = crypto.randomBytes(32).toString("hex");
  db.prepare(`INSERT INTO sesiones (token, usuario_id) VALUES (?, ?)`).run(token, usuarioId);
  return token;
}
function destruirSesion(token) {
  db.prepare(`DELETE FROM sesiones WHERE token = ?`).run(token);
}
function usuarioPorToken(token) {
  if (!token) return null;
  const u = db.prepare(`
    SELECT u.id, u.usuario, u.nombre_completo, u.rol, s.token
    FROM sesiones s
    JOIN usuarios u ON u.id = s.usuario_id
    WHERE s.token = ? AND u.activo = 1
  `).get(token);
  return u || null;
}

export { destruirSesion as a, crearSesion as c, db as d, hashClave as h, nextNumber as n, usuarioPorToken as u, verificarClave as v };
