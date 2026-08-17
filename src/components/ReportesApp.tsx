import { useEffect, useState } from 'react';
import { api, money, formatFecha } from './lib/client';

export default function ReportesApp() {
  const [tab, setTab] = useState('balanza');
  const [toast, setToast] = useState<{ msg: string; type: string } | null>(null);
  const [emp, setEmp] = useState<any>(null);

  // balanza
  const [bDesde, setBDesde] = useState(new Date().toISOString().slice(0, 7) + '-01');
  const [bHasta, setBHasta] = useState(new Date().toISOString().slice(0, 10));
  const [balanza, setBalanza] = useState<any[]>([]);

  // libro diario
  const [ldDesde, setLdDesde] = useState(new Date().toISOString().slice(0, 7) + '-01');
  const [ldHasta, setLdHasta] = useState(new Date().toISOString().slice(0, 10));
  const [diario, setDiario] = useState<any[]>([]);

  // mayor
  const [lmDesde, setLmDesde] = useState('2000-01-01');
  const [lmHasta, setLmHasta] = useState(new Date().toISOString().slice(0, 10));
  const [lmCuenta, setLmCuenta] = useState('');
  const [mayor, setMayor] = useState<any[]>([]);
  const [cuentas, setCuentas] = useState<any[]>([]);

  // balance general
  const [bgHasta, setBgHasta] = useState(new Date().toISOString().slice(0, 10));
  const [balance, setBalance] = useState<any>(null);

  // estado resultados
  const [erDesde, setErDesde] = useState(new Date().toISOString().slice(0, 7) + '-01');
  const [erHasta, setErHasta] = useState(new Date().toISOString().slice(0, 10));
  const [resultados, setResultados] = useState<any>(null);

  useEffect(() => {
    (async () => {
      try {
        setEmp(await api('/api/empresa'));
        setCuentas(await api('/api/cuentas'));
        await cargarBalanza();
      } catch (err: any) {
        if (err.message?.includes('No autorizado')) window.location.href = '/login';
      }
    })();
  }, []);

  function mostrarToast(msg: string, type = 'ok') {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  }

  async function cargarBalanza() {
    try {
      const r = await api(`/api/reportes/balanza?desde=${bDesde}&hasta=${bHasta}`);
      setBalanza(r.filas);
    } catch (err: any) { mostrarToast(err.message, 'error'); }
  }

  async function cargarDiario() {
    try {
      const r = await api(`/api/reportes/libro-diario?desde=${ldDesde}&hasta=${ldHasta}`);
      setDiario(r.asientos);
    } catch (err: any) { mostrarToast(err.message, 'error'); }
  }

  async function cargarMayor() {
    try {
      const q = new URLSearchParams({ desde: lmDesde, hasta: lmHasta });
      if (lmCuenta) q.set('cuenta', lmCuenta);
      const r = await api(`/api/reportes/libro-mayor?${q.toString()}`);
      setMayor(r.filas);
    } catch (err: any) { mostrarToast(err.message, 'error'); }
  }

  async function cargarBalanceGeneral() {
    try {
      setBalance(await api(`/api/reportes/balance-general?hasta=${bgHasta}`));
    } catch (err: any) { mostrarToast(err.message, 'error'); }
  }

  async function cargarResultados() {
    try {
      setResultados(await api(`/api/reportes/estado-resultados?desde=${erDesde}&hasta=${erHasta}`));
    } catch (err: any) { mostrarToast(err.message, 'error'); }
  }

  const tabs = [
    ['balanza', 'Balanza de Comprobación'],
    ['diario', 'Libro Diario'],
    ['mayor', 'Libro Mayor'],
    ['balance', 'Balance General'],
    ['resultados', 'Estado de Resultados'],
  ];

  const totDebe = balanza.reduce((s, f) => s + f.debe, 0);
  const totHaber = balanza.reduce((s, f) => s + f.haber, 0);
  const totSalDeb = balanza.reduce((s, f) => s + f.saldo_deudor, 0);
  const totSalAcre = balanza.reduce((s, f) => s + f.saldo_acreedor, 0);

  return (
    <div>
      {toast && <div class={`toast ${toast.type}`}>{toast.msg}</div>}
      <div class="section-title">
        <h1>Reportes Contables</h1>
        {emp?.nombre && <span class="muted">{emp.nombre} · RUC {emp.ruc}</span>}
      </div>

      <div class="actions" style={{ marginBottom: '1.2rem', flexWrap: 'wrap' }}>
        {tabs.map(([k, v]) => (
          <button key={k} class={`btn ${tab === k ? '' : 'btn-outline'}`} onClick={() => setTab(k)}>{v}</button>
        ))}
      </div>

      {tab === 'balanza' && (
        <div class="card">
          <div class="row" style={{ marginBottom: '1rem' }}>
            <div style={{ minWidth: '160px' }}><label class="label">Desde</label><input type="date" value={bDesde} onChange={(e) => setBDesde(e.target.value)} /></div>
            <div style={{ minWidth: '160px' }}><label class="label">Hasta</label><input type="date" value={bHasta} onChange={(e) => setBHasta(e.target.value)} /></div>
            <button class="btn btn-accent" onClick={cargarBalanza}>Generar</button>
          </div>
          <p class="muted" style={{ marginBottom: '.8rem' }}>
            Disposición Técnica 03-2007 cuarto: saldos del mes anterior, movimientos debe/haber y nuevo saldo del mes que se cierra.
          </p>
          <table>
            <thead>
              <tr><th>Cuenta</th><th class="num">Saldo Anterior (Deudor)</th><th class="num">Saldo Anterior (Acreedor)</th><th class="num">Debe</th><th class="num">Haber</th><th class="num">Nuevo Saldo Deudor</th><th class="num">Nuevo Saldo Acreedor</th></tr>
            </thead>
            <tbody>
              {balanza.map((f: any) => (
                <tr key={f.codigo}>
                  <td class="badge">{f.codigo} · {f.nombre}</td>
                  <td class="num">{money(f.anterior_deudor)}</td>
                  <td class="num">{money(f.anterior_acreedor)}</td>
                  <td class="num">{money(f.debe)}</td>
                  <td class="num">{money(f.haber)}</td>
                  <td class="num">{money(f.saldo_deudor)}</td>
                  <td class="num">{money(f.saldo_acreedor)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr style={{ fontWeight: 700, borderTop: '2px solid #000' }}>
                <td>TOTALES</td><td class="num"></td><td class="num"></td><td class="num">{money(totDebe)}</td><td class="num">{money(totHaber)}</td><td class="num">{money(totSalDeb)}</td><td class="num">{money(totSalAcre)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      )}

      {tab === 'diario' && (
        <div class="card">
          <div class="row" style={{ marginBottom: '1rem' }}>
            <div style={{ minWidth: '160px' }}><label class="label">Desde</label><input type="date" value={ldDesde} onChange={(e) => setLdDesde(e.target.value)} /></div>
            <div style={{ minWidth: '160px' }}><label class="label">Hasta</label><input type="date" value={ldHasta} onChange={(e) => setLdHasta(e.target.value)} /></div>
            <button class="btn btn-accent" onClick={cargarDiario}>Generar</button>
          </div>
          <p class="muted" style={{ marginBottom: '.8rem' }}>Libro Diario cronológico, anotaciones en córdobas e idioma castellano (Arto. 29 y 1153 Código de Comercio).</p>
          <table>
            <thead><tr><th>Fecha</th><th>Comprob.</th><th>Concepto</th><th>Cuenta</th><th class="num">Debe</th><th class="num">Haber</th><th></th></tr></thead>
            <tbody>
              {diario.map((r: any, i: number) => (
                <tr key={i} style={r.anulado ? { opacity: 0.5 } : {}}>
                  <td>{formatFecha(r.fecha)}</td>
                  <td class="badge">{r.asiento_numero}</td>
                  <td>{r.concepto}</td>
                  <td>{r.codigo} · {r.cuenta_nombre}</td>
                  <td class="num">{money(r.debe)}</td>
                  <td class="num">{money(r.haber)}</td>
                  <td>{r.anulado ? <span class="tag tag-danger">anulado</span> : r.origen !== 'manual' ? <span class="tag tag-info">{r.origen}</span> : ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'mayor' && (
        <div class="card">
          <div class="row" style={{ marginBottom: '1rem' }}>
            <div style={{ minWidth: '220px' }}><label class="label">Cuenta</label>
              <select value={lmCuenta} onChange={(e) => setLmCuenta(e.target.value)}>
                <option value="">Todas las cuentas</option>
                {cuentas.map((c: any) => <option key={c.id} value={c.id}>{c.codigo} · {c.nombre}</option>)}
              </select>
            </div>
            <div style={{ minWidth: '150px' }}><label class="label">Desde</label><input type="date" value={lmDesde} onChange={(e) => setLmDesde(e.target.value)} /></div>
            <div style={{ minWidth: '150px' }}><label class="label">Hasta</label><input type="date" value={lmHasta} onChange={(e) => setLmHasta(e.target.value)} /></div>
            <button class="btn btn-accent" onClick={cargarMayor}>Generar</button>
          </div>
          <table>
            <thead><tr><th>Cuenta</th><th>Fecha</th><th>Comprob.</th><th>Concepto</th><th class="num">Debe</th><th class="num">Haber</th></tr></thead>
            <tbody>
              {mayor.map((r: any, i: number) => (
                <tr key={i}>
                  <td class="badge">{r.codigo} · {r.cuenta_nombre}</td>
                  <td>{formatFecha(r.fecha)}</td>
                  <td>{r.asiento_numero}</td>
                  <td>{r.concepto}</td>
                  <td class="num">{money(r.debe)}</td>
                  <td class="num">{money(r.haber)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'balance' && (
        <div class="card">
          <div class="row" style={{ marginBottom: '1rem' }}>
            <div style={{ minWidth: '160px' }}><label class="label">Al corte de</label><input type="date" value={bgHasta} onChange={(e) => setBgHasta(e.target.value)} /></div>
            <button class="btn btn-accent" onClick={cargarBalanceGeneral}>Generar</button>
          </div>
          {balance && (
            <div class="grid grid-2">
              <div>
                <h2>Balance General al {formatFecha(bgHasta)}</h2>
                <h3 style={{ fontSize: '.95rem', marginTop: '.6rem', color: 'var(--primary)' }}>Activos</h3>
                <table>
                  <tbody>
                    {balance.activos.map((a: any) => (
                      <tr key={a.codigo}><td>{a.codigo} · {a.nombre}</td><td class="num">{money(a.saldo)}</td></tr>
                    ))}
                    <tr style={{ fontWeight: 700, borderTop: '2px solid #000' }}><td>Total Activos</td><td class="num">{money(balance.totalActivos)}</td></tr>
                  </tbody>
                </table>

                <h3 style={{ fontSize: '.95rem', marginTop: '1rem', color: 'var(--primary)' }}>Pasivos</h3>
                <table>
                  <tbody>
                    {balance.pasivos.map((p: any) => (
                      <tr key={p.codigo}><td>{p.codigo} · {p.nombre}</td><td class="num">{money(p.saldo)}</td></tr>
                    ))}
                    <tr style={{ fontWeight: 700, borderTop: '2px solid #000' }}><td>Total Pasivos</td><td class="num">{money(balance.totalPasivos)}</td></tr>
                  </tbody>
                </table>

                <h3 style={{ fontSize: '.95rem', marginTop: '1rem', color: 'var(--primary)' }}>Capital</h3>
                <table>
                  <tbody>
                    {balance.capital.map((c: any) => (
                      <tr key={c.codigo}><td>{c.codigo} · {c.nombre}</td><td class="num">{money(c.saldo)}</td></tr>
                    ))}
                    <tr><td>Resultado del ejercicio</td><td class="num">{money(balance.resultado_del_ejercicio)}</td></tr>
                    <tr style={{ fontWeight: 700, borderTop: '2px solid #000' }}><td>Total Pasivo + Capital</td><td class="num">{money(balance.totalPasivoCapital)}</td></tr>
                    <tr><td class="muted">Verificación (A = P + C)</td><td class="num" style={Math.abs(balance.totalActivos - balance.totalPasivoCapital) < 0.009 ? { color: 'var(--success)', fontWeight: 700 } : { color: 'var(--danger)', fontWeight: 700 }}>{money(balance.totalActivos)}</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {tab === 'resultados' && (
        <div class="card">
          <div class="row" style={{ marginBottom: '1rem' }}>
            <div style={{ minWidth: '160px' }}><label class="label">Desde</label><input type="date" value={erDesde} onChange={(e) => setErDesde(e.target.value)} /></div>
            <div style={{ minWidth: '160px' }}><label class="label">Hasta</label><input type="date" value={erHasta} onChange={(e) => setErHasta(e.target.value)} /></div>
            <button class="btn btn-accent" onClick={cargarResultados}>Generar</button>
          </div>
          {resultados && (
            <div>
              <h2>Estado de Resultados · {formatFecha(erDesde)} al {formatFecha(erHasta)}</h2>
              <h3 style={{ fontSize: '.95rem', marginTop: '.6rem', color: 'var(--primary)' }}>Ingresos</h3>
              <table>
                <tbody>
                  {resultados.ingresos.map((i: any) => <tr key={i.codigo}><td>{i.codigo} · {i.nombre}</td><td class="num">{money(i.saldo)}</td></tr>)}
                  <tr style={{ fontWeight: 700, borderTop: '2px solid #000' }}><td>Total Ingresos</td><td class="num">{money(resultados.totalIngresos)}</td></tr>
                </tbody>
              </table>
              <h3 style={{ fontSize: '.95rem', marginTop: '1rem', color: 'var(--primary)' }}>Costos y Gastos</h3>
              <table>
                <tbody>
                  {resultados.gastos.map((g: any) => <tr key={g.codigo}><td>{g.codigo} · {g.nombre}</td><td class="num">{money(g.saldo)}</td></tr>)}
                  <tr style={{ fontWeight: 700, borderTop: '2px solid #000' }}><td>Total Costos y Gastos</td><td class="num">{money(resultados.totalEgresos)}</td></tr>
                  <tr style={{ fontWeight: 800, fontSize: '1rem', borderTop: '2px solid #000' }}><td>Resultado del Periodo</td><td class="num">{money(resultados.resultado)}</td></tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}