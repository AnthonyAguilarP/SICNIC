import { db, nextNumber } from './db';

export interface LineaAsiento {
  cuenta: string;
  descripcion: string;
  debe: number;
  haber: number;
}

export function crearAsiento(fecha: string, concepto: string, lineas: LineaAsiento[], origen = 'manual'): number {
  return db.transaction(() => {
    const numero = nextNumber('asiento');
    const info = db.prepare(`INSERT INTO asientos (numero, fecha, concepto, origen) VALUES (?,?,?,?)`)
      .run(numero, fecha, concepto, origen);
    const asientoId = Number(info.lastInsertRowid);
    const ins = db.prepare(`INSERT INTO asiento_detalle (asiento_id, cuenta_id, descripcion, debe, haber) VALUES (?,?,?,?,?)`);
    for (const l of lineas) {
      const cuenta = db.prepare(`SELECT id FROM cuentas WHERE codigo = ?`).get(l.cuenta) as any;
      if (!cuenta) throw new Error(`Cuenta no encontrada: ${l.cuenta}`);
      ins.run(asientoId, cuenta.id, l.descripcion, l.debe || 0, l.haber || 0);
    }
    return asientoId;
  })();
}

export function anularAsiento(asientoId: number) {
  if (asientoId) {
    db.prepare(`UPDATE asientos SET anulado = 1 WHERE id = ?`).run(asientoId);
  }
}

export function asientoPorId(id: number | null | undefined) {
  if (!id) return null;
  return db.prepare(`
    SELECT a.*, GROUP_CONCAT(d.cuenta_id) AS detalle
    FROM asientos a LEFT JOIN asiento_detalle d ON d.asiento_id = a.id
    WHERE a.id = ? GROUP BY a.id`).get(id);
}

export function consultaCuentaId(codigo: string): number {
  const r = db.prepare(`SELECT id FROM cuentas WHERE codigo = ?`).get(codigo) as any;
  if (!r) throw new Error(`Cuenta no encontrada: ${codigo}`);
  return r.id;
}
