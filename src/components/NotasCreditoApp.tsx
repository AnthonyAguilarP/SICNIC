import { useEffect, useState } from 'react';
import { api, money, hoy, formatFecha } from './lib/client';

interface Item { producto_id: number | null; descripcion: string; cantidad: number; precio: number; gravado: boolean }

export default function NotasCreditoApp() {
  const [notas, setNotas] = useState<any[]>([]);
  const [productos, setProductos] = useState<any[]>([]);
  const [emp, setEmp] = useState<any>(null);
  const [vista, setVista] = useState<'lista' | 'nueva'>('lista');
  const [toast, setToast] = useState<{ msg: string; type: string } | null>(null);

  const [facturaReferencia, setFacturaReferencia] = useState('');
  const [fecha, setFecha] = useState(hoy());
  const [clienteNombre, setClienteNombre] = useState('');
  const [concepto, setConcepto] = useState('');
  const [items, setItems] = useState<Item[]>([{ producto_id: null, descripcion: '', cantidad: 1, precio: 0, gravado: true }]);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const [n, p, e] = await Promise.all([api('/api/notas-credito'), api('/api/productos'), api('/api/empresa')]);
        setNotas(n); setProductos(p); setEmp(e);
      } catch (err: any) {
        if (err.message?.includes('No autorizado')) window.location.href = '/login';
      }
    })();
  }, []);

  function mostrarToast(msg: string, type = 'ok') {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  }

  const pctIva = emp?.iva_porcentaje ?? 15;
  const subtotal = items.reduce((s, i) => s + (i.precio * i.cantidad), 0);
  const exento = items.filter(i => !i.gravado).reduce((s, i) => s + (i.precio * i.cantidad), 0);
  const iva = (subtotal - exento) * (pctIva / 100);
  const total = subtotal + iva;

  function cambiar(idx: number, campo: string, valor: any) {
    setItems(items.map((i, k) => k === idx ? { ...i, [campo]: valor } : i));
  }

  async function emitir(e: React.FormEvent) {
    e.preventDefault();
    setCargando(true);
    try {
      const r = await api('/api/notas-credito', { method: 'POST', body: {
        fecha, concepto, cliente_nombre: clienteNombre || 'Consumidor Final',
        factura_id: facturaReferencia ? Number(facturaReferencia) : null, items,
      }});
      mostrarToast(`Nota de crédito ${r.numero} emitida`);
      setNotas(await api('/api/notas-credito'));
      setVista('lista');
      setItems([{ producto_id: null, descripcion: '', cantidad: 1, precio: 0, gravado: true }]);
      setClienteNombre(''); setConcepto(''); setFacturaReferencia('');
    } catch (err: any) {
      mostrarToast(err.message, 'error');
    } finally {
      setCargando(false);
    }
  }

  async function anular(id: number) {
    if (!confirm('¿Anular esta nota de crédito?')) return;
    try {
      await api('/api/notas-credito', { method: 'DELETE', body: { id } });
      setNotas(await api('/api/notas-credito'));
      mostrarToast('Nota de crédito anulada');
    } catch (err: any) {
      mostrarToast(err.message, 'error');
    }
  }

  return (
    <div>
      {toast && <div class={`toast ${toast.type}`}>{toast.msg}</div>}

      <div class="section-title">
        <h1>Notas de Crédito</h1>
        <button class="btn btn-accent" onClick={() => setVista('nueva')}>+ Nueva Nota de Crédito</button>
      </div>
      <p class="muted" style={{ marginBottom: '1rem' }}>
        Conforme Arto. 46 Ley de Equidad Fiscal y Arto. 102 de su Reglamento: las devoluciones en días posteriores se efectúan mediante nota de crédito, revirtiendo el inventario y la factura original.
      </p>

      {vista === 'lista' && (
        <div class="card">
          <table>
            <thead><tr><th>No.</th><th>Fecha</th><th>Factura Ref.</th><th>Cliente</th><th>Subtotal</th><th>IVA</th><th>Total</th><th>Estado</th><th></th></tr></thead>
            <tbody>
              {notas.map((n: any) => (
                <tr key={n.id}>
                  <td class="badge">{n.serie}-{n.numero}</td>
                  <td>{formatFecha(n.fecha)}</td>
                  <td>{n.factura_id ? `#${n.factura_id}` : '—'}</td>
                  <td>{n.cliente_nombre}</td>
                  <td class="num">{money(n.subtotal)}</td>
                  <td class="num">{money(n.iva)}</td>
                  <td class="num"><b>{money(n.total)}</b></td>
                  <td>{n.anulada ? <span className="tag tag-danger">Anulada</span> : <span className="tag tag-ok">Activa</span>}</td>
                  <td>{!n.anulada && <button class="btn btn-danger btn-sm" onClick={() => anular(n.id)}>Anular</button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {vista === 'nueva' && (
        <form onSubmit={emitir}>
          <div class="card">
            <h2>Datos de la nota</h2>
            <div class="row">
              <div style={{ minWidth: '150px' }}><label class="label">Fecha</label><input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} required /></div>
              <div style={{ minWidth: '150px' }}><label class="label">Factura original (N.º)</label><input type="number" value={facturaReferencia} onChange={(e) => setFacturaReferencia(e.target.value)} /></div>
            </div>
            <div style={{ marginTop: '.7rem' }}><label class="label">Cliente</label><input value={clienteNombre} onChange={(e) => setClienteNombre(e.target.value)} placeholder="Nombre completo" required /></div>
            <div style={{ marginTop: '.7rem' }}><label class="label">Motivo / Concepto</label><input value={concepto} onChange={(e) => setConcepto(e.target.value)} placeholder="Devolución de mercadería, etc." /></div>
          </div>

          <div class="card">
            <h2>Productos devueltos</h2>
            <table>
              <thead><tr><th style={{ width: '30%' }}>Producto</th><th>Descripción</th><th style={{ width: '80px' }}>Cant.</th><th style={{ width: '120px' }}>Precio</th><th style={{ width: '90px' }}>Gravado</th><th style={{ width: '130px' }}>Subtotal</th><th></th></tr></thead>
              <tbody>
                {items.map((it, idx) => (
                  <tr key={idx}>
                    <td>
                      <select value={it.producto_id ?? ''} onChange={(e) => {
                        const v = e.target.value ? Number(e.target.value) : null;
                        const p = productos.find((x) => x.id === v);
                        setItems(items.map((i, k) => k === idx ? { ...i, producto_id: v, descripcion: p?.nombre || i.descripcion, precio: p?.precio ?? i.precio } : i));
                      }}>
                        <option value="">Producto…</option>
                        {productos.map((p: any) => <option key={p.id} value={p.id}>{p.codigo} - {p.nombre}</option>)}
                      </select>
                    </td>
                    <td><input value={it.descripcion} onChange={(e) => cambiar(idx, 'descripcion', e.target.value)} /></td>
                    <td><input type="number" min="0" step="any" value={it.cantidad} onChange={(e) => cambiar(idx, 'cantidad', Number(e.target.value))} /></td>
                    <td><input type="number" min="0" step="any" value={it.precio} onChange={(e) => cambiar(idx, 'precio', Number(e.target.value))} /></td>
                    <td><input type="checkbox" checked={it.gravado} onChange={(e) => cambiar(idx, 'gravado', e.target.checked)} style={{ width: 'auto' }} /></td>
                    <td class="num">{money(it.precio * it.cantidad)}</td>
                    <td><button type="button" class="btn btn-danger btn-sm" onClick={() => setItems(items.filter((_, k) => k !== idx))}>×</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button type="button" class="btn btn-outline btn-sm" onClick={() => setItems([...items, { producto_id: null, descripcion: '', cantidad: 1, precio: 0, gravado: true }])}>+ Agregar línea</button>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
              <table style={{ maxWidth: '320px' }}>
                <tbody>
                  <tr><td>Subtotal</td><td class="num">{money(subtotal)}</td></tr>
                  <tr><td>IVA ({pctIva}%)</td><td class="num">{money(iva)}</td></tr>
                  <tr><td><b>Total</b></td><td class="num"><b>{money(total)}</b></td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="actions">
            <button class="btn btn-accent" disabled={cargando}>{cargando ? 'Emitiendo…' : 'Emitir Nota de Crédito'}</button>
            <button type="button" class="btn" onClick={() => setVista('lista')}>Cancelar</button>
          </div>
        </form>
      )}
    </div>
  );
}