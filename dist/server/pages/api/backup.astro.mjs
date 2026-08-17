import { u as usuarioPorToken, d as db } from '../../chunks/auth_BQdw0LtR.mjs';
import fs from 'node:fs';
import path from 'node:path';
export { renderers } from '../../renderers.mjs';

const prerender = false;
async function POST({ cookies }) {
  const user = usuarioPorToken(cookies.get("token")?.value);
  if (!user) return new Response(JSON.stringify({ error: "No autorizado" }), { status: 401 });
  const dataDir = process.env.DATA_DIR || path.join(process.cwd(), "data");
  const backupDir = path.join(dataDir, "backups");
  if (!fs.existsSync(backupDir)) fs.mkdirSync(backupDir, { recursive: true });
  db.pragma("wal_checkpoint(TRUNCATE)");
  const nombre = `respaldo_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}_${Date.now()}.db`;
  const ruta = path.join(backupDir, nombre);
  fs.copyFileSync(path.join(dataDir, "contabilidad.db"), ruta);
  const tamano = fs.statSync(ruta).size;
  db.prepare(`INSERT INTO backup_log (ruta, tamano) VALUES (?, ?)`).run(nombre, tamano);
  return new Response(JSON.stringify({ ok: true, nombre, tamano, ruta }));
}
async function GET({ cookies }) {
  const user = usuarioPorToken(cookies.get("token")?.value);
  if (!user) return new Response(JSON.stringify({ error: "No autorizado" }), { status: 401 });
  const list = db.prepare(`SELECT * FROM backup_log ORDER BY id DESC LIMIT 30`).all();
  return new Response(JSON.stringify(list));
}

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET,
  POST,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
