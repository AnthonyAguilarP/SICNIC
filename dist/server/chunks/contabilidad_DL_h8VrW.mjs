import { d as db, n as nextNumber } from './auth_BQdw0LtR.mjs';

function crearAsiento(fecha, concepto, lineas, origen = "manual") {
  return db.transaction(() => {
    const numero = nextNumber("asiento");
    const info = db.prepare(`INSERT INTO asientos (numero, fecha, concepto, origen) VALUES (?,?,?,?)`).run(numero, fecha, concepto, origen);
    const asientoId = Number(info.lastInsertRowid);
    const ins = db.prepare(`INSERT INTO asiento_detalle (asiento_id, cuenta_id, descripcion, debe, haber) VALUES (?,?,?,?,?)`);
    for (const l of lineas) {
      const cuenta = db.prepare(`SELECT id FROM cuentas WHERE codigo = ?`).get(l.cuenta);
      if (!cuenta) throw new Error(`Cuenta no encontrada: ${l.cuenta}`);
      ins.run(asientoId, cuenta.id, l.descripcion, l.debe || 0, l.haber || 0);
    }
    return asientoId;
  })();
}
function anularAsiento(asientoId) {
  if (asientoId) {
    db.prepare(`UPDATE asientos SET anulado = 1 WHERE id = ?`).run(asientoId);
  }
}

export { anularAsiento as a, crearAsiento as c };
