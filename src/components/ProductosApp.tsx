import { useEffect, useState } from 'react';
import { api, money } from './lib/client';

export default function ProductosApp() {
  const [productos, setProductos] = useState<any[]>([]);
  const [toast, setToast] = useState<{ msg: string; type: string } | null>(null);
  const [editando, setEditando] = useState<any>(null);
  const [form, setForm] = useState({ codigo: '', nombre: '', descripcion: '', precio: '', costo: '', stock: '' });

  useEffect(() => {
    (async () => {
      try {
        setProductos(await api('/api/productos'));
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
        await api('/api/productos', { method: 'PUT', body: { id: editando.id, ...form, precio: Number(form.precio) || 0, costo: Number(form.costo) || 0, stock: Number(form.stock) || 0 } });
        mostrarToast('Producto actualizado');
      } else {
        await api('/api/productos', { method: 'POST', body: { ...form, precio: Number(form.precio) || 0, costo: Number(form.costo) || 0, stock: Number(form.stock) || 0 } });
        mostrarToast('Producto registrado');
      }
      setProductos(await api('/api/productos'));
      setEditando(null);
      setForm({ codigo: '', nombre: '', descripcion: '', precio: '', costo: '', stock: '' });
    } catch (err: any) {
      mostrarToast(err.message, 'error');
    }
  }

  async function eliminar(id: number) {
    if (!confirm('¿Eliminar este producto?')) return;
    try {
      await api('/api/productos', { method: 'DELETE', body: { id } });
      setProductos(await api('/api/productos'));
      mostrarToast('Producto eliminado');
    } catch (err: any) {
      mostrarToast(err.message, 'error');
    }
  }

  function editar(p: any) {
    setEditando(p);
    setForm({ codigo: p.codigo, nombre: p.nombre, descripcion: p.descripcion, precio: String(p.precio), costo: String(p.costo), stock: String(p.stock) });
  }

  return (
    <div>
      {toast && <div class={`toast ${toast.type}`}>{toast.msg}</div>}
      <div class="section-title">
        <h1>Inventario de Productos</h1>
        <span class="muted">Módulo de inventario integrado a facturación (salidas de bodega automáticas)</span>
      </div>

      <div class="card">
        <h2>{editando ? `Editar ${editando.nombre}` : 'Nuevo producto'}</h2>
        <form onSubmit={guardar}>
          <div class="grid grid-3">
            <div><label class="label">Código</label><input value={form.codigo} onChange={(e) => setForm({ ...form, codigo: e.target.value })} required /></div>
            <div><label class="label">Nombre</label><input value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} required /></div>
            <div><label class="label">Descripción</label><input value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} /></div>
            <div><label class="label">Precio de venta</label><input type="number" min="0" step="any" value={form.precio} onChange={(e) => setForm({ ...form, precio: e.target.value })} required /></div>
            <div><label class="label">Costo</label><input type="number" min="0" step="any" value={form.costo} onChange={(e) => setForm({ ...form, costo: e.target.value })} /></div>
            <div><label class="label">Stock inicial</label><input type="number" min="0" step="any" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} /></div>
          </div>
          <div class="actions" style={{ marginTop: '.9rem' }}>
            <button class="btn btn-accent">{editando ? 'Guardar' : 'Registrar'}</button>
            {editando && <button type="button" class="btn" onClick={() => { setEditando(null); setForm({ codigo: '', nombre: '', descripcion: '', precio: '', costo: '', stock: '' }); }}>Cancelar</button>}
          </div>
        </form>
      </div>

      <div class="card">
        <table>
          <thead><tr><th>Código</th><th>Nombre</th><th>Precio</th><th>Costo</th><th>Stock</th><th></th></tr></thead>
          <tbody>
            {productos.map((p: any) => (
              <tr key={p.id}>
                <td class="badge">{p.codigo}</td>
                <td>{p.nombre}</td>
                <td class="num">{money(p.precio)}</td>
                <td class="num">{money(p.costo)}</td>
                <td class="num" style={p.stock < 5 ? { color: 'var(--danger)', fontWeight: 700 } : {}}>{p.stock}</td>
                <td>
                  <div class="actions">
                    <button class="btn btn-outline btn-sm" onClick={() => editar(p)}>Editar</button>
                    <button class="btn btn-danger btn-sm" onClick={() => eliminar(p.id)}>Eliminar</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}