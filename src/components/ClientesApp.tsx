import { useEffect, useState } from 'react';
import { api } from './lib/client';

export default function ClientesApp() {
  const [clientes, setClientes] = useState<any[]>([]);
  const [toast, setToast] = useState<{ msg: string; type: string } | null>(null);
  const [form, setForm] = useState({ nombre: '', ruc: '', cedula: '', direccion: '', telefono: '' });

  useEffect(() => {
    (async () => {
      try {
        setClientes(await api('/api/clientes'));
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
      await api('/api/clientes', { method: 'POST', body: form });
      setClientes(await api('/api/clientes'));
      setForm({ nombre: '', ruc: '', cedula: '', direccion: '', telefono: '' });
      mostrarToast('Cliente registrado');
    } catch (err: any) {
      mostrarToast(err.message, 'error');
    }
  }

  async function eliminar(id: number) {
    if (!confirm('¿Eliminar cliente?')) return;
    try {
      await api('/api/clientes', { method: 'DELETE', body: { id } });
      setClientes(await api('/api/clientes'));
      mostrarToast('Cliente eliminado');
    } catch (err: any) {
      mostrarToast(err.message, 'error');
    }
  }

  return (
    <div>
      {toast && <div class={`toast ${toast.type}`}>{toast.msg}</div>}
      <div class="section-title"><h1>Clientes</h1></div>

      <div class="card">
        <h2>Nuevo cliente</h2>
        <form onSubmit={guardar}>
          <div class="grid grid-3">
            <div><label class="label">Nombre *</label><input value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} required /></div>
            <div><label class="label">RUC</label><input value={form.ruc} onChange={(e) => setForm({ ...form, ruc: e.target.value })} /></div>
            <div><label class="label">Cédula</label><input value={form.cedula} onChange={(e) => setForm({ ...form, cedula: e.target.value })} /></div>
            <div><label class="label">Dirección</label><input value={form.direccion} onChange={(e) => setForm({ ...form, direccion: e.target.value })} /></div>
            <div><label class="label">Teléfono</label><input value={form.telefono} onChange={(e) => setForm({ ...form, telefono: e.target.value })} /></div>
          </div>
          <button class="btn btn-accent" style={{ marginTop: '.9rem' }}>Registrar</button>
        </form>
      </div>

      <div class="card">
        <table>
          <thead><tr><th>Nombre</th><th>RUC</th><th>Cédula</th><th>Dirección</th><th>Teléfono</th><th></th></tr></thead>
          <tbody>
            {clientes.map((c: any) => (
              <tr key={c.id}>
                <td class="badge">{c.nombre}</td>
                <td>{c.ruc || '—'}</td>
                <td>{c.cedula || '—'}</td>
                <td>{c.direccion || '—'}</td>
                <td>{c.telefono || '—'}</td>
                <td><button class="btn btn-danger btn-sm" onClick={() => eliminar(c.id)}>Eliminar</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}