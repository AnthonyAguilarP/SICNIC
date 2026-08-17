import { useEffect, useState } from 'react';
import { api, money, hoy, formatFecha } from './lib/client';

interface Linea { cuenta: string; descripcion: string; debe: string; haber: string }

export default function AsientosApp() {
  const [asientos, setAsientos] = useState<any[]>([]);
  const [cuentas, setCuentas] = useState<any[]>([]);
  const [vista, setVista] = useState<'lista' | 'nuevo'>('lista');
  const [verAsiento, setVerAsiento] = useState<any>(null);
  const [detalle, setDetalle] = useState<any[]>([]);
  const [toast, setToast] = useState<{ msg: string; type: string } | null>(null);

  const [fecha, setFecha] = useState(hoy());
  const [concepto, setConcepto] = useState('');
  const [lineas, setLineas] = useState<Linea[]>([{ cuenta: '1.1.01', descripcion: '', debe: '', haber: '' }]);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const [a, c] = await Promise.all([api('/api/asientos'), api('/api/cuentas')]);
        setAsientos(a); setCuentas(c);
      } catch (err: any) {
        if (err.message?.includes('No autorizado')) window.location.href = '/login';
      }
    })();
  }, []);

  function mostrarToast(msg: string, type = 'ok') {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  }

  const totalDebe = lineas.reduce((s, l) => s + (Number(l.debe) || 0), 0);
  const totalHaber = lineas.reduce((s, l) => s + (Number(l.haber) || 0), 0);
  const balanceado = Math.abs(totalDebe - totalHaber) < 0.009;

  function cambiar(idx: number, campo: string, valor: any) {
    setLineas(lineas.map((l, k) => k === idx ? { ...l, [campo]: valor } : l));
  }

  async function guardar(e: React.FormEvent) {
    e.preventDefault();
    setCargando(true);
    try {
      const r = await api('/api/asientos', { method: 'POST', body: {
        fecha, concepto, lineas: lineas.map(l => ({ cuenta: l.cuenta, descripcion: l.descripcion || concepto, debe: Number(l.debe) || 0, haber: Number(l.haber) || 0 })),
      }});
      mostrarToast(`Comprobante de diario generado`);
      setAsientos(await api('/api/asientos'));
      setVista('lista');
      setLineas([{ cuenta: '1.1.01', descripcion: '', debe: '', haber: '' }]); setConcepto('');
    } catch (err: any) {
      mostrarToast(err.message, 'error');
    } finally {
      setCargando(false);
    }
  }

  async function anular(id: number) {
    if (!confirm('¿Anular este comprobante de diario?')) return;
    try {
      await api('/api/asientos', { method: 'DELETE', body: { id } });
      setAsientos(await api('/api/asientos'));
      mostrarToast('Comprobante anulado');
    } catch (err: any) {
      mostrarToast(err.message, 'error');
    }
  }

  async function ver(id: number) {
    const a = asientos.find((x: any) => x.id === id);
    if (!a) return;
    setVerAsiento(a);
    const d = await api(`/api/asientos/detalle/${id}`).catch(() => []);
    setDetalle(d);
  }

  return (
    <div>
      {toast && <div class={`toast ${toast.type}`}>{toast.msg}</div>}
      <div class="section-title">
        <h1>Comprobantes de Diario</h1>
        <button class="btn btn-accent" onClick={() => setVista('nuevo')}>+ Nuevo Comprobante</button>
      </div>
      <p class="muted" style={{ marginBottom: '1rem' }}>
        Numeración consecutiva e independiente conforme Disposición Técnica 03-2007, num. 3. Las partidas de facturación, notas de crédito y recibos se generan automáticamente.
      </p>

      {vista === 'lista' && (
        <div class="card">
          <table>
            <thead><tr><th>No.</th><th>Fecha</th><th>Concepto</th><th>Origen</th><th>Estado</th><th></th></tr></thead>
            <tbody>
              {asientos.map((a: any) => (
                <tr key={a.id}>
                  <td class="badge">{a.numero}</td>
                  <td>{formatFecha(a.fecha)}</td>
                  <td>{a.concepto}</td>
                  <td><span class="tag tag-info">{a.origen}</span></td>
                  <td>{a.anulado ? <span className="tag tag-danger">Anulado</span> : <span className="tag tag-ok">Activo</span>}</td>
                  <td>
                    <div class="actions">
                      <button class="btn btn-outline btn-sm" onClick={() => ver(a.id)}>Ver</button>
                      {!a.anulado && <button class="btn btn-danger btn-sm" onClick={() => anular(a.id)}>Anular</button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {vista === 'nuevo' && (
        <form onSubmit={guardar}>
          <div class="card">
            <h2>Datos del comprobante</h2>
            <div class="row">
              <div style={{ minWidth: '160px' }}><label class="label">Fecha</label><input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} required /></div>
              <div style={{ flex: 1, minWidth: '280px' }}><label class="label">Concepto *</label><input value={concepto} onChange={(e) => setConcepto(e.target.value)} required /></div>
            </div>
          </div>

          <div class="card">
            <h2>Partidas (debe / haber)</h2>
            <table>
              <thead><tr><th>Cuenta</th><th>Descripción</th><th style={{ width: '110px' }}>Debe</th><th style={{ width: '110px' }}>Haber</th><th></th></tr></thead>
              <tbody>
                {lineas.map((l, idx) => (
                  <tr key={idx}>
                    <td>
                      <select value={l.cuenta} onChange={(e) => cambiar(idx, 'cuenta', e.target.value)}>
                        {cuentas.map((c: any) => <option key={c.id} value={c.codigo}>{c.codigo} · {c.nombre}</option>)}
                      </select>
                    </td>
                    <td><input value={l.descripcion} onChange={(e) => cambiar(idx, 'descripcion', e.target.value)} placeholder="Detalle de la partida" /></td>
                    <td><input type="number" min="0" step="any" value={l.debe} onChange={(e) => cambiar(idx, 'debe', e.target.value)} /></td>
                    <td><input type="number" min="0" step="any" value={l.haber} onChange={(e) => cambiar(idx, 'haber', e.target.value)} /></td>
                    <td><button type="button" class="btn btn-danger btn-sm" onClick={() => setLineas(lineas.filter((_, k) => k !== idx))}>×</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div class="row" style={{ marginTop: '.7rem', justifyContent: 'space-between' }}>
              <button type="button" class="btn btn-outline btn-sm" onClick={() => setLineas([...lineas, { cuenta: '', descripcion: '', debe: '', haber: '' }])}>+ Agregar partida</button>
              <div style={{ fontWeight: 700 }}>
                Debe: {money(totalDebe)} · Haber: {money(totalHaber)} · {' '}
                {balanceado ? <span style={{ color: 'var(--success)' }}>Balanceado ✓</span> : <span style={{ color: 'var(--danger)' }}>Desbalanceado ✗</span>}
              </div>
            </div>
          </div>

          <div class="actions">
            <button class="btn btn-accent" disabled={cargando || !balanceado}>{cargando ? 'Guardando…' : 'Guardar Comprobante'}</button>
            <button type="button" class="btn" onClick={() => setVista('lista')}>Cancelar</button>
          </div>
        </form>
      )}

      {vista === 'lista' && verAsiento && detalle.length > 0 && (
        <div class="card">
          <div class="section-title">
            <h2>Comprobante No. {verAsiento.numero} · {formatFecha(verAsiento.fecha)}</h2>
            <button class="btn btn-sm" onClick={() => setVerAsiento(null)}>Cerrar</button>
          </div>
          <p class="muted" style={{ marginBottom: '.8rem' }}>{verAsiento.concepto} · Origen: {verAsiento.origen}</p>
          <table>
            <thead><tr><th>Cuenta</th><th>Descripción</th><th class="num">Debe</th><th class="num">Haber</th></tr></thead>
            <tbody>
              {detalle.map((d: any) => (
                <tr key={d.id}>
                  <td>{d.codigo} · {d.nombre}</td>
                  <td>{d.descripcion}</td>
                  <td class="num">{money(d.debe)}</td>
                  <td class="num">{money(d.haber)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}