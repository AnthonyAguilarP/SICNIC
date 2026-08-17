import { useEffect, useState } from 'react';
import { api } from './lib/client';

export default function CuentasApp() {
  const [cuentas, setCuentas] = useState<any[]>([]);
  const [toast, setToast] = useState<{ msg: string; type: string } | null>(null);
  const [editando, setEditando] = useState<any>(null);
  const [form, setForm] = useState({ codigo: '', nombre: '', tipo: 'activo', naturaleza: 'deudora' });

  useEffect(() => {
    (async () => {
      try {
        setCuentas(await api('/api/cuentas'));
      } catch (err: any) {
        if (err.message?.includes('No autorizado')) window.location.href = '/login';
      }
    })();
  }, []);

  function mostrarToast(msg: string, type = 'ok') {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  }

  async function guardar(e: React.FormEvent) {
    e.preventDefault();
    try {
      if (editando) {
        await api('/api/cuentas', { method: 'PUT', body: { id: editando.id, ...form } });
        mostrarToast('Cuenta actualizada');
      } else {
        await api('/api/cuentas', { method: 'POST', body: form });
        mostrarToast('Cuenta creada');
      }
      setCuentas(await api('/api/cuentas'));
      setEditando(null);
      setForm({ codigo: '', nombre: '', tipo: 'activo', naturaleza: 'deudora' });
    } catch (err: any) {
      mostrarToast(err.message, 'error');
    }
  }

  function editar(c: any) {
    setEditando(c);
    setForm({ codigo: c.codigo, nombre: c.nombre, tipo: c.tipo, naturaleza: c.naturaleza });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const tipos: Record<string, string> = { activo: 'Activo', pasivo: 'Pasivo', capital: 'Capital', ingreso: 'Ingreso', costo: 'Costo', gasto: 'Gasto' };

  return (
    <div>
      {toast && <div class={`toast ${toast.type}`}>{toast.msg}</div>}
      <div class="section-title">
        <h1>Catálogo de Cuentas</h1>
        <span class="muted">Plan de cuentas según PCGA aplicado en Nicaragua</span>
      </div>

      <div class="card">
        <h2>{editando ? `Editar cuenta ${editando.codigo}` : 'Nueva cuenta'}</h2>
        <form onSubmit={guardar}>
          <div class="grid grid-4">
            <div><label class="label">Código</label><input value={form.codigo} onChange={(e) => setForm({ ...form, codigo: e.target.value })} placeholder="1.1.01" required /></div>
            <div><label class="label">Nombre</label><input value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} required /></div>
            <div>
              <label class="label">Tipo</label>
              <select value={form.tipo} onChange={(e) => setForm({ ...form, tipo: e.target.value })}>
                {Object.entries(tipos).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </div>
            <div>
              <label class="label">Naturaleza</label>
              <select value={form.naturaleza} onChange={(e) => setForm({ ...form, naturaleza: e.target.value })}>
                <option value="deudora">Deudora</option>
                <option value="acreedora">Acreedora</option>
              </select>
            </div>
          </div>
          <div class="actions" style={{ marginTop: '.9rem' }}>
            <button class="btn btn-accent">{editando ? 'Guardar cambios' : 'Agregar cuenta'}</button>
            {editando && <button type="button" class="btn" onClick={() => { setEditando(null); setForm({ codigo: '', nombre: '', tipo: 'activo', naturaleza: 'deudora' }); }}>Cancelar</button>}
          </div>
        </form>
      </div>

      <div class="card">
        <table>
          <thead><tr><th>Código</th><th>Nombre</th><th>Tipo</th><th>Naturaleza</th><th></th></tr></thead>
          <tbody>
            {cuentas.map((c: any) => (
              <tr key={c.id}>
                <td class="badge">{c.codigo}</td>
                <td>{c.nombre}</td>
                <td><span class="tag tag-info">{tipos[c.tipo] || c.tipo}</span></td>
                <td>{c.naturaleza}</td>
                <td><button class="btn btn-outline btn-sm" onClick={() => editar(c)}>Editar</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}