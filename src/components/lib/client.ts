export interface Toast { msg: string; type: 'ok' | 'error' }

export async function api<T = any>(url: string, options: { method?: string; body?: any } = {}): Promise<T> {
  const res = await fetch(url, {
    method: options.method || 'GET',
    headers: options.body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    credentials: 'same-origin',
  });
  if (!res.ok) {
    let msg = `Error ${res.status}`;
    try { const j = await res.json(); if (j.error) msg = j.error; } catch {}
    throw new Error(msg);
  }
  return res.json();
}

export function money(n: number | null | undefined): string {
  return 'C$ ' + (n ?? 0).toLocaleString('es-NI', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function hoy(): string {
  return new Date().toISOString().slice(0, 10);
}

export function formatFecha(s?: string | null): string {
  if (!s) return '';
  return s.slice(0, 10);
}