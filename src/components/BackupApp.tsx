import { useEffect, useState } from 'react';
import { api } from './lib/client';

export default function BackupApp() {
  const [log, setLog] = useState<any[]>([]);
  const [toast, setToast] = useState<{ msg: string; type: string } | null>(null);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        setLog(await api('/api/backup'));
      } catch (err: any) {
        if (err.message?.includes('No autorizado')) window.location.href = '/login';
      }
    })();
  }, []);

  function mostrarToast(msg: string, type = 'ok') {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  }

  async function respaldar() {
    setCargando(true);
    try {
      const r = await api('/api/backup', { method: 'POST' });
      setLog(await api('/api/backup'));
      mostrarToast(`Respaldo creado: ${r.nombre} (${(r.tamano / 1024).toFixed(1)} KB)`);
    } catch (err: any) {
      mostrarToast(err.message, 'error');
    } finally {
      setCargando(false);
    }
  }

  return (
    <div>
      {toast && <div class={`toast ${toast.type}`}>{toast.msg}</div>}
      <div class="section-title">
        <h1>Respaldo de Información</h1>
        <button class="btn btn-accent" onClick={respaldar} disabled={cargando}>{cargando ? 'Respaldando…' : 'Crear respaldo diario'}</button>
      </div>
      <div class="card">
        <p class="muted" style={{ marginBottom: '.8rem' }}>
          Disposición Técnica 09-2007 num. 1.4 y 03-2007 num. 7: respaldo diario de la información en medios magnéticos para resguardo de las operaciones. Los respaldos se guardan en <code>data/backups/</code> y pueden copiarse a un medio externo.
        </p>
        <table>
          <thead><tr><th>Fecha</th><th>Archivo</th><th>Tamaño</th></tr></thead>
          <tbody>
            {log.map((b: any) => (
              <tr key={b.id}>
                <td>{b.fecha}</td>
                <td class="badge">{b.ruta}</td>
                <td>{(b.tamano / 1024).toFixed(1)} KB</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}