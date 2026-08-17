import { useEffect, useState } from 'react';
import { api } from './lib/client';

export default function EmpresaApp() {
  const [emp, setEmp] = useState<any>(null);
  const [toast, setToast] = useState<{ msg: string; type: string } | null>(null);
  const [form, setForm] = useState<any>({});

  useEffect(() => {
    (async () => {
      try {
        const e = await api('/api/empresa');
        setEmp(e);
        setForm({ ...e });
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
      await api('/api/empresa', { method: 'PUT', body: form });
      mostrarToast('Datos de la empresa actualizados');
    } catch (err: any) {
      mostrarToast(err.message, 'error');
    }
  }

  return (
    <div>
      {toast && <div class={`toast ${toast.type}`}>{toast.msg}</div>}
      <div class="section-title">
        <h1>Datos de la Empresa</h1>
        <span class="muted">Requisitos: nombre, RUC, ubicación, teléfono, nombre comercial (09-2007 num. 1.8)</span>
      </div>

      {emp && (
        <form onSubmit={guardar}>
          <div class="card">
            <h2>Identificación</h2>
            <div class="grid grid-2">
              <div><label class="label">Nombre completo (razón social)</label><input value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} required /></div>
              <div><label class="label">Nombre comercial</label><input value={form.nombre_comercial} onChange={(e) => setForm({ ...form, nombre_comercial: e.target.value })} /></div>
              <div><label class="label">RUC</label><input value={form.ruc} onChange={(e) => setForm({ ...form, ruc: e.target.value })} required /></div>
              <div><label class="label">№ de autorización DGI (sistema de facturación)</label><input value={form.numero_autorizacion} onChange={(e) => setForm({ ...form, numero_autorizacion: e.target.value })} placeholder="Ej.: A-284-07" /></div>
              <div><label class="label">Teléfono</label><input value={form.telefono} onChange={(e) => setForm({ ...form, telefono: e.target.value })} /></div>
              <div><label class="label">Dirección (ubicación del negocio)</label><input value={form.direccion} onChange={(e) => setForm({ ...form, direccion: e.target.value })} /></div>
              <div><label class="label">Municipio</label><input value={form.municipio} onChange={(e) => setForm({ ...form, municipio: e.target.value })} /></div>
              <div><label class="label">Departamento</label><input value={form.departamento} onChange={(e) => setForm({ ...form, departamento: e.target.value })} /></div>
              <div><label class="label">% de IVA (Ley de Equidad Fiscal)</label><input type="number" min="0" step="any" value={form.iva_porcentaje} onChange={(e) => setForm({ ...form, iva_porcentaje: Number(e.target.value) })} /></div>
            </div>
          </div>

          <div class="card">
            <h2>Solicitud de autorización (referencia)</h2>
            <p class="muted" style={{ marginBottom: '.6rem' }}>Datos del sistema requeridos en la Disposición Técnica 09-2007 y 03-2007 (num. 1.2 / 1.3 / 1.5 / 1.7):</p>
            <ul style={{ marginLeft: '1.2rem', color: 'var(--muted)', fontSize: '.88rem', lineHeight: 1.9 }}>
              <li><b>Nombre del sistema:</b> SICNIC — Sistema Contable Nicaraguense</li>
              <li><b>Versión:</b> 1.0.0</li>
              <li><b>Lenguaje de desarrollo:</b> JavaScript (Astro + React) · Base de datos SQLite</li>
              <li><b>Posee programas fuentes:</b> Sí</li>
              <li><b>Módulos integrados:</b> Facturación, Inventario, Ventas, Contabilidad (Diario, Mayor, Balanza), Costos, Cuentas por Cobrar</li>
              <li><b>Fecha de adquisición:</b> fecha de instalación del software</li>
              <li><b>Moneda:</b> córdobas (C$) · <b>Idioma:</b> castellano</li>
              <li><b>Respaldo diario:</b> módulo de Respaldo en menú (soporte magnético)</li>
            </ul>
          </div>

          <button class="btn btn-accent">Guardar cambios</button>
        </form>
      )}
    </div>
  );
}