import { useEffect, useState } from 'react';
import { api, money, hoy, formatFecha } from './lib/client';

export default function RecibosApp() {
  const [recibos, setRecibos] = useState<any[]>([]);
  const [clientes, setClientes] = useState<any[]>([]);
  const [vista, setVista] = useState<'lista' | 'nueva'>('lista');
  const [toast, setToast] = useState<{ msg: string; type: string } | null>(null);

  const [fecha, setFecha] = useState(hoy());
  const [clienteId, setClienteId] = useState('');
  const [clienteNombre, setClienteNombre] = useState('');
  const [concepto, setConcepto] = useState('');
  const [monto, setMonto] = useState('');
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const [r, c] = await Promise.all([api('/api/recibos'), api('/api/clientes')]);
        setRecibos(r); setClientes(c);
      } catch (err: any) {
        if (err.message?.includes('No autorizado')) window.location.href = '/login';
      }
    })();
  }, []);

  function mostrarToast(msg: string, type = 'ok') {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  }

  function seleccionar(idV: string) {
    setClienteId(idV);
    const c = clientes.find((x) => String(x.id) === idV);
    if (c) setClienteNombre(c.nombre);
    else setClienteNombre('');
  }

  async function emitir(e: React.FormEvent) {
    e.preventDefault();
    setCargando(true);
    try {
      const r = await api('/api/recibos', { method: 'POST', body: {
        fecha, cliente_id: clienteId || null, cliente_nombre: clienteNombre || 'Consumidor Final', concepto, monto: Number(monto) || 0,
      }});
      mostrarToast(`Recibo de caja No. ${r.numero} emitido`);
      setRecibos(await api('/api/recibos'));
      setVista('lista');
      setClienteNombre(''); setClienteId(''); setConcepto(''); setMonto('');
    } catch (err: any) {
      mostrarToast(err.message, 'error');
    } finally {
      setCargando(false);
    }
  }

  async function anular(id: number) {
    if (!confirm('¿Anular este recibo de caja?')) return;
    try {
      await api('/api/recibos', { method: 'DELETE', body: { id } });
      setRecibos(await api('/api/recibos'));
      mostrarToast('Recibo anulado');
    } catch (err: any) {
      mostrarToast(err.message, 'error');
    }
  }

  return (
    <div>
      {toast && <div class={`toast ${toast.type}`}>{toast.msg}</div>}
      <div class="section-title">
        <h1>Recibos de Caja</h1>
        <button class="btn btn-accent" onClick={() => setVista('nueva')}>+ Nuevo Recibo</button>
      </div>
      <p class="muted" style={{ marginBottom: '1rem' }}>
        Disposición Técnica 09-2007, num. 3.2: el recibo de caja equivale a factura de contado y justifica la recepción de abonos o cancelaciones de ventas al crédito.
      </p>

      {vista === 'lista' && (
        <div class="card">
          <table>
            <thead><tr><th>No.</th><th>Fecha</th><th>Cliente</th><th>Concepto</th><th>Monto</th><th>Estado</th><th></th></tr></thead>
            <tbody>
              {recibos.map((r: any) => (
                <tr key={r.id}>
                  <td class="badge">{r.serie}-{r.numero}</td>
                  <td>{formatFecha(r.fecha)}</td>
                  <td>{r.cliente_nombre}</td>
                  <td>{r.concepto || '—'}</td>
                  <td class="num"><b>{money(r.monto)}</b></td>
                  <td>{r.anulada ? <span className="tag tag-danger">Anulado</span> : <span className="tag tag-ok">Activo</span>}</td>
                  <td>{!r.anulada && <button class="btn btn-danger btn-sm" onClick={() => anular(r.id)}>Anular</button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {vista === 'nueva' && (
        <form onSubmit={emitir} class="card" style={{ maxWidth: '640px' }}>
          <h2>Nuevo recibo de caja</h2>
          <div class="row" style={{ marginBottom: '.8rem' }}>
            <div style={{ minWidth: '160px' }}><label class="label">Fecha</label><input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} required /></div>
          </div>
          <div class="grid grid-2">
            <div>
              <label class="label">Cliente</label>
              <select value={clienteId} onChange={(e) => seleccionar(e.target.value)}>
                <option value="">— Otro / consumidor final —</option>
                {clientes.map((c: any) => <option key={c.id} value={c.id}>{c.nombre}</option>)}
              </select>
            </div>
            <div>{clienteId === '' && <><label class="label">Nombre del cliente</label><input value={clienteNombre} onChange={(e) => setClienteNombre(e.target.value)} /></>}</div>
            <div><label class="label">Concepto</label><input value={concepto} onChange={(e) => setConcepto(e.target.value)} placeholder="Abono a factura, pago de servicio…" /></div>
            <div><label class="label">Monto (C$)</label><input type="number" min="0" step="any" value={monto} onChange={(e) => setMonto(e.target.value)} required /></div>
          </div>
          <div class="actions" style={{ marginTop: '1rem' }}>
            <button class="btn btn-accent" disabled={cargando}>{cargando ? 'Emitiendo…' : 'Emitir Recibo'}</button>
            <button type="button" class="btn" onClick={() => setVista('lista')}>Cancelar</button>
          </div>
        </form>
      )}
    </div>
  );
}