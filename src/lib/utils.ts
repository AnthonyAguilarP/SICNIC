export function formatCordobas(n: number): string {
  return 'C$ ' + (n ?? 0).toLocaleString('es-NI', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function formatFecha(fecha?: string | null): string {
  if (!fecha) return '';
  return fecha.slice(0, 10);
}

export function obtenerIva(empresa: any, montoGravado: number): number {
  const pct = empresa?.iva_porcentaje ?? 15;
  return montoGravado * (pct / 100);
}

export function redondear(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}
