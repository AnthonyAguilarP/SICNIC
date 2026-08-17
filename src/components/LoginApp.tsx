import { useState } from 'react';
import { api } from './lib/client';

export default function LoginApp() {
  const [usuario, setUsuario] = useState('');
  const [clave, setClave] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  async function entrar(e: React.FormEvent) {
    e.preventDefault();
    setCargando(true);
    setError('');
    try {
      await api('/api/auth', { method: 'POST', body: { usuario, clave } });
      window.location.href = '/';
    } catch (err: any) {
      setError(err.message || 'Error al iniciar sesión');
    } finally {
      setCargando(false);
    }
  }

  return (
    <div class="login-wrap">
      <form class="login-card" onSubmit={entrar}>
        <h1>SICNIC</h1>
        <p class="muted" style={{ marginBottom: '1.2rem' }}>Sistema Contable Nicaraguense · Facturación Computarizada DGI</p>
        {error && <div class="toast error" style={{ position: 'static', marginBottom: '1rem' }}>{error}</div>}
        <div style={{ marginBottom: '.9rem' }}>
          <label class="label">Usuario</label>
          <input value={usuario} onChange={(e) => setUsuario(e.target.value)} placeholder="admin" autoFocus autocomplete="username" />
        </div>
        <div style={{ marginBottom: '1.2rem' }}>
          <label class="label">Clave</label>
          <input type="password" value={clave} onChange={(e) => setClave(e.target.value)} placeholder="••••••" autocomplete="current-password" />
        </div>
        <button class="btn" type="submit" style={{ width: '100%' }} disabled={cargando}>{cargando ? 'Entrando…' : 'Entrar al sistema'}</button>
        <p class="footer-note">Acceso controlado conforme Disposición Técnica 09-2007, num. 1.3 y 03-2007 num. 2</p>
      </form>
    </div>
  );
}