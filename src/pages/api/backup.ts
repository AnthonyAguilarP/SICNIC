import { usuarioPorToken } from '../../lib/auth';
import { db } from '../../lib/db';
import fs from 'node:fs';
import path from 'node:path';

export const prerender = false;

export async function POST({ cookies }: any) {
  const user = usuarioPorToken(cookies.get('token')?.value);
  if (!user) return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });

  const dataDir = process.env.DATA_DIR || path.join(process.cwd(), 'data');
  const backupDir = path.join(dataDir, 'backups');
  if (!fs.existsSync(backupDir)) fs.mkdirSync(backupDir, { recursive: true });

  db.pragma('wal_checkpoint(TRUNCATE)');

  const nombre = `respaldo_${new Date().toISOString().slice(0, 10)}_${Date.now()}.db`;
  const ruta = path.join(backupDir, nombre);
  fs.copyFileSync(path.join(dataDir, 'contabilidad.db'), ruta);
  const tamano = fs.statSync(ruta).size;

  db.prepare(`INSERT INTO backup_log (ruta, tamano) VALUES (?, ?)`).run(nombre, tamano);

  return new Response(JSON.stringify({ ok: true, nombre, tamano, ruta }));
}

export async function GET({ cookies }: any) {
  const user = usuarioPorToken(cookies.get('token')?.value);
  if (!user) return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });
  const list = db.prepare(`SELECT * FROM backup_log ORDER BY id DESC LIMIT 30`).all();
  return new Response(JSON.stringify(list));
}
