import { db } from './db';
import crypto from 'node:crypto';

export function hashClave(clave: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(clave, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

export function verificarClave(clave: string, stored: string): boolean {
  const [salt, hash] = stored.split(':');
  const test = crypto.scryptSync(clave, salt, 64).toString('hex');
  return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(test, 'hex'));
}

export function crearSesion(usuarioId: number): string {
  const token = crypto.randomBytes(32).toString('hex');
  db.prepare(`INSERT INTO sesiones (token, usuario_id) VALUES (?, ?)`).run(token, usuarioId);
  return token;
}

export function destruirSesion(token: string) {
  db.prepare(`DELETE FROM sesiones WHERE token = ?`).run(token);
}

export function usuarioPorToken(token?: string | null) {
  if (!token) return null;
  const u = db.prepare(`
    SELECT u.id, u.usuario, u.nombre_completo, u.rol, s.token
    FROM sesiones s
    JOIN usuarios u ON u.id = s.usuario_id
    WHERE s.token = ? AND u.activo = 1
  `).get(token) as any;
  return u || null;
}
