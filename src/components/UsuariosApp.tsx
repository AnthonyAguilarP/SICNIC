import { useEffect, useState } from 'react';
import { api } from './lib/client';

interface Usuario { id: number; usuario: string; nombre_completo: string; rol: string; activo: number; creado_en: string; permisos: Record<string, boolean> }
interface Modulo { clave: string; etiqueta: string; ruta: string }

export default function UsuariosApp() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [modulos, setModulos] = useState<Modulo[]>([]);
  const [adminOnly, setAdminOnly] = useState<string[]>([]);
  const [toast, setToast] = useState<{ msg: string; type: string } | null>(null);

  const [form, setForm] = useState({ usuario: '', clave: '', nombre_completo: '', rol: 'usuario', activo: true });
  const [permId, setPermId] = useState<number | null>(null);
  const [permForm, setPermForm] = useState<Record<string, boolean>>({});
  const [editId, setEditId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState({ nombre_completo: '', rol: 'usuario', clave: '', activo: true });
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const [u, m] = await Promise.all([api('/api/usuarios'), api('/api/usuarios/modulos')]);
        setUsuarios(u); setModulos(m.modulos); setAdminOnly(m.adminOnly);
      } catch (err: any) {
        if (err.message?.includes('No autorizado') || err.message?.includes('Solo administradores')) window.location.href = '/';
        else setToast({ msg: err.message, type: 'error' });
      }
    })();
  }, []);

  function mostrarToast(msg: string, type = 'ok') {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  }

  async function recargar() {
    setUsuarios(await api('/api/usuarios'));
  }

  async function crear(e: React.FormEvent) {
    e.preventDefault();
    setCargando(true);
    try {
      await api('/api/usuarios', { method: 'POST', body: form });
      await recargar();
      setForm({ usuario: '', clave: '', nombre_completo: '', rol: 'usuario', activo: true });
      mostrarToast('Usuario creado');
    } catch (err: any) {
      mostrarToast(err.message, 'error');
    } finally {
      setCargando(false);
    }
  }

  function abrirPermisos(u: Usuario) {
    if (permId === u.id) { setPermId(null); return; }
    setPermId(u.id);
    setPermForm({ ...u.permisos });
  }

  async function guardarPermisos() {
    if (permId == null) return;
    try {
      await api('/api/usuarios/permisos', { method: 'PUT', body: { id: permId, permisos: permForm } });
      await recargar();
      setPermId(null);
      mostrarToast('Permisos guardados');
    } catch (err: any) {
      mostrarToast(err.message, 'error');
    }
  }

  function abrirEditar(u: Usuario) {
    if (editId === u.id) { setEditId(null); return; }
    setEditId(u.id);
    setEditForm({ nombre_completo: u.nombre_completo, rol: u.rol, clave: '', activo: !!u.activo });
  }

  async function guardarEdicion() {
    if (editId == null) return;
    try {
      await api('/api/usuarios', { method: 'PUT', body: { id: editId, ...editForm } });
      await recargar();
      setEditId(null);
      mostrarToast('Usuario actualizado');
    } catch (err: any) {
      mostrarToast(err.message, 'error');
    }
  }

  async function activarDesactivar(u: Usuario) {
    try {
      await api('/api/usuarios', { method: 'PUT', body: { id: u.id, activo: !u.activo } });
      await recargar();
      mostrarToast(u.activo ? 'Usuario desactivado' : 'Usuario activado');
    } catch (err: any) {
      mostrarToast(err.message, 'error');
    }
  }

  async function eliminar(u: Usuario) {
    if (!confirm(`¿Eliminar al usuario "${u.usuario}"? Se conservará su cuenta de forma definitiva.`)) return;
    try {
      await api('/api/usuarios', { method: 'DELETE', body: { id: u.id } });
      await recargar();
      mostrarToast('Usuario eliminado');
    } catch (err: any) {
      mostrarToast(err.message, 'error');
    }
  }

  return (
    <div>
      {toast && <div class={`toast ${toast.type}`}>{toast.msg}</div>}
      <div class="section-title">
        <h1>Usuarios y Permisos</h1>
        <span class="muted">Controle quién accede al sistema y a qué módulos</span>
      </div>

      <div class="card">
        <h2>Nuevo usuario</h2>
        <form onSubmit={crear}>
          <div class="grid grid-3">
            <div><label class="label">Usuario *</label><input value={form.usuario} onChange={(e) => setForm({ ...form, usuario: e.target.value })} required /></div>
            <div><label class="label">Clave *</label><input type="password" value={form.clave} onChange={(e) => setForm({ ...form, clave: e.target.value })} required /></div>
            <div><label class="label">Nombre completo *</label><input value={form.nombre_completo} onChange={(e) => setForm({ ...form, nombre_completo: e.target.value })} required /></div>
            <div>
              <label class="label">Rol</label>
              <select value={form.rol} onChange={(e) => setForm({ ...form, rol: e.target.value })}>
                <option value="usuario">Usuario (permisos limitados)</option>
                <option value="admin">Administrador (acceso total)</option>
              </select>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '.5rem', paddingBottom: '.5rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '.4rem', fontSize: '.85rem' }}>
                <input type="checkbox" checked={form.activo} onChange={(e) => setForm({ ...form, activo: e.target.checked })} style={{ width: 'auto' }} />
                Activo
              </label>
            </div>
          </div>
          <button class="btn btn-accent" style={{ marginTop: '.9rem' }} disabled={cargando}>{cargando ? 'Creando…' : 'Crear usuario'}</button>
        </form>
      </div>

      <div class="card">
        <table>
          <thead>
            <tr><th>Usuario</th><th>Nombre</th><th>Rol</th><th>Estado</th><th>Permisos</th><th></th></tr>
          </thead>
          <tbody>
            {usuarios.map((u) => (
              <Fragment key={u.id}>
                <tr>
                  <td class="badge">{u.usuario}</td>
                  <td>{u.nombre_completo}</td>
                  <td>{u.rol === 'admin' ? <span class="tag tag-info">Administrador</span> : <span class="tag tag-warn">Usuario</span>}</td>
                  <td>{u.activo ? <span class="tag tag-ok">Activo</span> : <span class="tag tag-danger">Desactivado</span>}</td>
                  <td>{u.rol === 'admin' ? 'Acceso total' : `${Object.values(u.permisos).filter(Boolean).length}/${modulos.length}`}</td>
                  <td>
                    <div class="actions">
                      <button class="btn btn-outline btn-sm" onClick={() => abrirPermisos(u)}>{permId === u.id ? 'Cerrar' : 'Permisos'}</button>
                      <button class="btn btn-outline btn-sm" onClick={() => abrirEditar(u)}>{editId === u.id ? 'Cerrar' : 'Editar'}</button>
                      <button class="btn btn-sm" onClick={() => activarDesactivar(u)}>{u.activo ? 'Desactivar' : 'Activar'}</button>
                      <button class="btn btn-danger btn-sm" onClick={() => eliminar(u)}>Eliminar</button>
                    </div>
                  </td>
                </tr>

                {permId === u.id && (
                  <tr style={{ background: '#f8fafc' }}>
                    <td colSpan={6}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '.6rem' }}>
                        <strong>Permisos de {u.nombre_completo}</strong>
                        {u.rol === 'admin' && <span class="muted">El administrador siempre tiene acceso total.</span>}
                      </div>
                      {u.rol === 'admin' ? (
                        <p class="muted">Marque los módulos o guárdelo: al seleccionar rol Administrador se ignora esta lista.</p>
                      ) : (
                        <>
                          <div class="perm-grid">
                            {modulos.map((m) => {
                              const soloAdmin = adminOnly.includes(m.clave);
                              return (
                                <label class={`perm-item${soloAdmin ? ' locked' : ''}`} key={m.clave}>
                                  <input
                                    type="checkbox"
                                    checked={!!permForm[m.clave] && !soloAdmin}
                                    disabled={soloAdmin}
                                    onChange={(e) => setPermForm({ ...permForm, [m.clave]: e.target.checked })}
                                    style={{ width: 'auto' }}
                                  />
                                  <span>{m.etiqueta}</span>
                                  {soloAdmin && <span class="tag tag-warn">solo admin</span>}
                                </label>
                              );
                            })}
                          </div>
                          <div class="actions" style={{ marginTop: '.8rem' }}>
                            <button class="btn btn-accent btn-sm" onClick={guardarPermisos}>Guardar permisos</button>
                          </div>
                        </>
                      )}
                    </td>
                  </tr>
                )}

                {editId === u.id && (
                  <tr style={{ background: '#f8fafc' }}>
                    <td colSpan={6}>
                      <div class="grid grid-4" style={{ gap: '.7rem' }}>
                        <div><label class="label">Nombre completo</label><input value={editForm.nombre_completo} onChange={(e) => setEditForm({ ...editForm, nombre_completo: e.target.value })} /></div>
                        <div>
                          <label class="label">Rol</label>
                          <select value={editForm.rol} onChange={(e) => setEditForm({ ...editForm, rol: e.target.value })}>
                            <option value="usuario">Usuario</option>
                            <option value="admin">Administrador</option>
                          </select>
                        </div>
                        <div><label class="label">Nueva clave (opcional)</label><input type="password" value={editForm.clave} placeholder="••••••" onChange={(e) => setEditForm({ ...editForm, clave: e.target.value })} /></div>
                        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '.6rem', paddingBottom: '.4rem' }}>
                          <label style={{ display: 'flex', alignItems: 'center', gap: '.4rem', fontSize: '.85rem' }}>
                            <input type="checkbox" checked={editForm.activo} onChange={(e) => setEditForm({ ...editForm, activo: e.target.checked })} style={{ width: 'auto' }} />
                            Activo
                          </label>
                        </div>
                      </div>
                      <div class="actions" style={{ marginTop: '.6rem' }}>
                        <button class="btn btn-accent btn-sm" onClick={guardarEdicion}>Guardar cambios</button>
                      </div>
                    </td>
                  </tr>
                )}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Fragment(props: { children: React.ReactNode }) {
  return <>{props.children}</>;
}