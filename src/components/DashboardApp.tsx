import { useEffect, useState } from 'react';
import { api, money, formatFecha } from './lib/client';

export default function DashboardApp() {
  const [data, setData] = useState<any>(null);
  const [emp, setEmp] = useState<any>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const [facturas, asientos, empData] = await Promise.all([
          api('/api/facturas'),
          api('/api/asientos'),
          api('/api/empresa'),
        ]);
        setData({ facturas, asientos });
        setEmp(empData);
      } catch (e: any) {
        if (e.message?.includes('No autorizado')) {
          window.location.href = '/login';
        } else {
          setError(e.message);
        }
      }
    })();
  }, []);

  const activas = (data?.facturas || []).filter((f: any) => !f.anulada);
  const totalVentas = activas.filter((f: any) => f.tipo !== 'proforma').reduce((s: number, f: any) => s + f.total, 0);
  const ivaVendido = activas.filter((f: any) => f.tipo !== 'proforma').reduce((s: number, f: any) => s + f.iva, 0);
  const asientosMes = (data?.asientos || []).filter((a: any) => !a.anulado).length;

  return (
    <div>
      <div class="section-title">
        <h1>Panel de Inicio</h1>
        {emp?.nombre && <span class="muted">{emp.nombre} · RUC {emp.ruc}</span>}
      </div>

      {error && <div class="toast error" style={{ position: 'static', marginBottom: '1rem' }}>{error}</div>}

      <div class="grid grid-4" style={{ marginBottom: '1.25rem' }}>
        <div class="card kpi"><div class="kpi-value">{activas.length}</div><div class="kpi-label">Facturas emitidas</div></div>
        <div class="card kpi"><div class="kpi-value">{money(totalVentas)}</div><div class="kpi-label">Ventas totales</div></div>
        <div class="card kpi"><div class="kpi-value">{money(ivaVendido)}</div><div class="kpi-label">IVA generado</div></div>
        <div class="card kpi"><div class="kpi-value">{asientosMes}</div><div class="kpi-label">Asientos contables</div></div>
      </div>

      <div class="card">
        <h2>Últimas facturas</h2>
        <table>
          <thead><tr><th>No.</th><th>Tipo</th><th>Fecha</th><th>Cliente</th><th>Subtotal</th><th>IVA</th><th>Total</th><th>Estado</th></tr></thead>
          <tbody>
            {(data?.facturas || []).slice(0, 10).map((f: any) => (
              <tr key={f.id}>
                <td class="badge">{f.serie}-{f.numero}</td>
                <td><span class={`tag ${f.tipo === 'contado' ? 'tag-ok' : f.tipo === 'credito' ? 'tag-warn' : 'tag-info'}`}>{f.tipo}</span></td>
                <td>{formatFecha(f.fecha)}</td>
                <td>{f.cliente_nombre}</td>
                <td class="num">{money(f.subtotal)}</td>
                <td class="num">{money(f.iva)}</td>
                <td class="num"><b>{money(f.total)}</b></td>
                <td>{f.anulada ? <span class="tag tag-danger">Anulada</span> : <span class="tag tag-ok">Activa</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}