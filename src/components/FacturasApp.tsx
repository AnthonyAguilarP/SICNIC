import { useEffect, useState } from 'react';
import { api, money, hoy, formatFecha } from './lib/client';

interface Item { producto_id: number | null; descripcion: string; cantidad: number; precio: number; gravado: boolean }

export default function FacturasApp() {
  const [facturas, setFacturas] = useState<any[]>([]);
  const [productos, setProductos] = useState<any[]>([]);
  const [clientes, setClientes] = useState<any[]>([]);
  const [emp, setEmp] = useState<any>(null);
  const [vista, setVista] = useState<'lista' | 'nueva' | 'ver'>('lista');
  const [sel, setSel] = useState<any>(null);
  const [detalle, setDetalle] = useState<any[]>([]);
  const [toast, setToast] = useState<{ msg: string; type: string } | null>(null);

  // form nueva factura
  const [tipo, setTipo] = useState('contado');
  const [fecha, setFecha] = useState(hoy());
  const [clienteId, setClienteId] = useState('');
  const [clienteNombre, setClienteNombre] = useState('');
  const [clienteRuc, setClienteRuc] = useState('');
  const [clienteDireccion, setClienteDireccion] = useState('');
  const [clienteTelefono, setClienteTelefono] = useState('');
  const [concepto, setConcepto] = useState('');
  const [items, setItems] = useState<Item[]>([{ producto_id: null, descripcion: '', cantidad: 1, precio: 0, gravado: true }]);
  const [guardarCliente, setGuardarCliente] = useState(false);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const [f, p, c, e] = await Promise.all([api('/api/facturas'), api('/api/productos'), api('/api/clientes'), api('/api/empresa')]);
        setFacturas(f); setProductos(p); setClientes(c); setEmp(e);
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
  const gravado = subtotal - exento;
  const iva = gravado * (pctIva / 100);
  const total = subtotal + iva;

  function agregarProducto(fila: Item) {
    const p = productos.find((x) => x.id === fila.producto_id);
    if (p) {
      setItems(items.map(i => i === fila ? { ...i, descripcion: p.nombre, precio: p.precio } : i));
    }
  }

  function cambiarFila(idx: number, campo: string, valor: any) {
    const nueva = items.map((i, k) => k === idx ? { ...i, [campo]: valor } : i);
    setItems(nueva);
  }

  function agregarFila() {
    setItems([...items, { producto_id: null, descripcion: '', cantidad: 1, precio: 0, gravado: true }]);
  }

  function quitarFila(idx: number) {
    setItems(items.filter((_, k) => k !== idx));
  }

  function seleccionarCliente(idV: string) {
    setClienteId(idV);
    const c = clientes.find((x) => String(x.id) === idV);
    if (c) {
      setClienteNombre(c.nombre); setClienteRuc(c.ruc || ''); setClienteDireccion(c.direccion || '');
      setClienteTelefono(c.telefono || '');
      setGuardarCliente(false);
    }
  }

  async function emitir(e: React.FormEvent) {
    e.preventDefault();
    if (items.length === 0) return;
    setCargando(true);
    try {
      const r = await api('/api/facturas', { method: 'POST', body: {
        tipo, fecha, cliente_id: clienteId || null, cliente_nombre: clienteNombre || 'Consumidor Final',
        cliente_ruc: clienteRuc, cliente_direccion: clienteDireccion, cliente_telefono: clienteTelefono,
        concepto, items, guardar_cliente: guardarCliente,
      }});
      mostrarToast(`Factura ${r.numero} emitida correctamente`);
      const f = await api('/api/facturas');
      setFacturas(f);
      setVista('lista');
      // reset
      setItems([{ producto_id: null, descripcion: '', cantidad: 1, precio: 0, gravado: true }]);
      setClienteNombre(''); setClienteRuc(''); setClienteId(''); setClienteDireccion(''); setClienteTelefono(''); setConcepto('');
    } catch (err: any) {
      mostrarToast(err.message, 'error');
    } finally {
      setCargando(false);
    }
  }

  async function anular(id: number) {
    if (!confirm('¿Está seguro de anular esta factura? Se conservará con sello ANULADO y se revertirá el asiento contable e inventario.')) return;
    try {
      await api('/api/facturas', { method: 'DELETE', body: { id } });
      setFacturas(await api('/api/facturas'));
      mostrarToast('Factura anulada y archivada');
    } catch (err: any) {
      mostrarToast(err.message, 'error');
    }
  }

  async function ver(id: number) {
    try {
      const d = await api(`/api/facturas/${id}`);
      setSel(d.factura); setDetalle(d.detalle); setVista('ver');
    } catch (err: any) {
      mostrarToast(err.message, 'error');
    }
  }

  async function imprimir() {
    window.print();
  }

  return (
    <div>
      {toast && <div class={`toast ${toast.type}`}>{toast.msg}</div>}

      <div class="section-title">
        <h1>Facturación Computarizada</h1>
        <div class="actions">
          {emp?.numero_autorizacion && <span class="tag tag-info">Autorización DGI: {emp.numero_autorizacion}</span>}
          <button class="btn btn-accent" onClick={() => { setVista('nueva') }}>+ Nueva Factura</button>
        </div>
      </div>

      {vista === 'lista' && (
        <div class="card">
          <table>
            <thead>
              <tr><th>No.</th><th>Fecha</th><th>Tipo</th><th>Cliente</th><th>Subtotal</th><th>IVA</th><th>Total</th><th>Estado</th><th></th></tr>
            </thead>
            <tbody>
              {facturas.map((f: any) => (
                <tr key={f.id}>
                  <td class="badge">{f.serie}-{f.numero}</td>
                  <td>{formatFecha(f.fecha)}</td>
                  <td><span class={`tag ${f.tipo === 'contado' ? 'tag-ok' : f.tipo === 'credito' ? 'tag-warn' : 'tag-info'}`}>{f.tipo}</span></td>
                  <td>{f.cliente_nombre}</td>
                  <td class="num">{money(f.subtotal)}</td>
                  <td class="num">{money(f.iva)}</td>
                  <td class="num"><b>{money(f.total)}</b></td>
                  <td>{f.anulada ? <span class="tag tag-danger">Anulada</span> : <span class="tag tag-ok">Activa</span>}</td>
                  <td>
                    <div class="actions">
                      <button class="btn btn-outline btn-sm" onClick={() => ver(f.id)}>Ver</button>
                      {!f.anulada && <button class="btn btn-danger btn-sm" onClick={() => anular(f.id)}>Anular</button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {vista === 'nueva' && (
        <form onSubmit={emitir}>
          <div class="card">
            <h2>Datos de la factura</h2>
            <div class="row" style={{ marginBottom: '.9rem' }}>
              <div style={{ minWidth: '150px' }}>
                <label class="label">Tipo</label>
                <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
                  <option value="contado">Factura de Contado</option>
                  <option value="credito">Factura de Crédito</option>
                  <option value="proforma">Pro Forma</option>
                </select>
              </div>
              <div style={{ minWidth: '150px' }}>
                <label class="label">Fecha</label>
                <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} required />
              </div>
            </div>

            <h3 style={{ fontSize: '1rem', marginBottom: '.5rem' }}>Cliente</h3>
            <div class="row">
              <div style={{ minWidth: '220px', flex: 1 }}>
                <label class="label">Seleccionar cliente</label>
                <select value={clienteId} onChange={(e) => seleccionarCliente(e.target.value)}>
                  <option value="">— Nuevo / consumidor final —</option>
                  {clientes.map((c: any) => <option key={c.id} value={c.id}>{c.nombre}</option>)}
                </select>
              </div>
            </div>
            {clienteId === '' && (
              <div class="grid grid-2" style={{ marginTop: '.7rem' }}>
                <div><label class="label">Nombre completo *</label><input value={clienteNombre} onChange={(e) => setClienteNombre(e.target.value)} placeholder="Nombre completo" required /></div>
                <div><label class="label">RUC / Cédula</label><input value={clienteRuc} onChange={(e) => setClienteRuc(e.target.value)} /></div>
                <div><label class="label">Dirección</label><input value={clienteDireccion} onChange={(e) => setClienteDireccion(e.target.value)} /></div>
                <div><label class="label">Teléfono</label><input value={clienteTelefono} onChange={(e) => setClienteTelefono(e.target.value)} /></div>
              </div>
            )}
            <p style={{ marginTop: '.5rem' }}>
              <label style={{ fontSize: '.85rem', display: 'flex', gap: '.4rem', alignItems: 'center' }}>
                <input type="checkbox" checked={guardarCliente} onChange={(e) => setGuardarCliente(e.target.checked)} style={{ width: 'auto' }} />
                Guardar como cliente nuevo en el registro
              </label>
            </p>

            <h3 style={{ fontSize: '1rem', margin: '.9rem 0 .5rem' }}>Concepto / Nota</h3>
            <input value={concepto} onChange={(e) => setConcepto(e.target.value)} placeholder="Concepto, orden de trabajo u observación" />
          </div>

          <div class="card">
            <h2>Detalle de la venta</h2>
            <table>
              <thead>
                <tr><th style={{ width: '30%' }}>Producto</th><th>Descripción</th><th style={{ width: '80px' }}>Cant.</th><th style={{ width: '120px' }}>Precio</th><th style={{ width: '90px' }}>Gravado</th><th style={{ width: '130px' }}>Subtotal</th><th></th></tr>
              </thead>
              <tbody>
                {items.map((it, idx) => (
                  <tr key={idx}>
                    <td>
                      <select value={it.producto_id ?? ''} onChange={(e) => cambiarFila(idx, 'producto_id', e.target.value ? Number(e.target.value) : null)}>
                        <option value="">Producto…</option>
                        {productos.map((p: any) => <option key={p.id} value={p.id}>{p.codigo} - {p.nombre}</option>)}
                      </select>
                    </td>
                    <td><input value={it.descripcion} onChange={(e) => cambiarFila(idx, 'descripcion', e.target.value)} placeholder="Descripción" /></td>
                    <td><input type="number" min="0" step="any" value={it.cantidad} onChange={(e) => cambiarFila(idx, 'cantidad', Number(e.target.value))} /></td>
                    <td><input type="number" min="0" step="any" value={it.precio} onChange={(e) => cambiarFila(idx, 'precio', Number(e.target.value))} /></td>
                    <td><input type="checkbox" checked={it.gravado} onChange={(e) => cambiarFila(idx, 'gravado', e.target.checked)} style={{ width: 'auto' }} /></td>
                    <td class="num">{money(it.precio * it.cantidad)}</td>
                    <td><button type="button" class="btn btn-danger btn-sm" onClick={() => quitarFila(idx)}>×</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div class="row" style={{ marginTop: '.7rem' }}>
              <button type="button" class="btn btn-outline btn-sm" onClick={agregarFila}>+ Agregar línea</button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
              <table style={{ maxWidth: '360px' }}>
                <tbody>
                  <tr><td>Subtotal</td><td class="num">{money(subtotal)}</td></tr>
                  <tr><td>Exento</td><td class="num">{money(exento)}</td></tr>
                  <tr><td>IVA ({pctIva}%)</td><td class="num">{money(iva)}</td></tr>
                  <tr><td><b>Total</b></td><td class="num"><b>{money(total)}</b></td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="actions">
            <button type="submit" class="btn btn-accent" disabled={cargando}>{cargando ? 'Emiiendo…' : 'Emitir Factura'}</button>
            <button type="button" class="btn" onClick={() => setVista('lista')}>Cancelar</button>
          </div>
        </form>
      )}

      {vista === 'ver' && sel && (
        <div id="factura-print">
          <div class="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '.6rem' }}>
            <div>
              <h2 style={{ margin: 0 }}>Factura {sel.tipo} No. {sel.serie}-{sel.numero}</h2>
              <p class="muted">Fecha: {formatFecha(sel.fecha)} · Emitida el {formatFecha(sel.creado_en)}</p>
            </div>
            <div class="actions">
              {sel.anulada && <span class="tag tag-danger" style={{ fontSize: '1rem' }}>ANULADA</span>}
              <button class="btn" onClick={imprimir}>🖨 Imprimir</button>
              <button class="btn btn-outline" onClick={() => setVista('lista')}>Volver</button>
            </div>
          </div>

          <div class="card" style={{ border: '2px solid #000', borderRadius: '4px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1.5rem', paddingBottom: '.8rem', borderBottom: '1px solid #000', marginBottom: '1rem', flexWrap: 'wrap' }}>
              <div>
                <h2 style={{ margin: 0 }}>{emp?.nombre || 'RAZÓN SOCIAL'}</h2>
                <p class="muted" style={{ margin: '.2rem 0' }}>RUC: {emp?.ruc}</p>
                <p class="muted" style={{ margin: '.2rem 0' }}>Nombre comercial: {emp?.nombre_comercial || '—'}</p>
                <p class="muted" style={{ margin: '.2rem 0' }}>{emp?.direccion}</p>
                <p class="muted" style={{ margin: '.2rem 0' }}>Tel: {emp?.telefono} · {emp?.municipio}, {emp?.departamento}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontWeight: 700, fontSize: '1.25rem' }}>FACTURA COMPUTARIZADA</p>
                <p><b>Serie:</b> {sel.serie} · <b>No.:</b> {sel.numero}</p>
                <p class="muted">Tipo: {sel.tipo}</p>
              </div>
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <p style={{ margin: '.15rem 0' }}><b>Cliente:</b> {sel.cliente_nombre}</p>
              <p style={{ margin: '.15rem 0' }}><b>RUC:</b> {sel.cliente_ruc || '—'}</p>
              <p style={{ margin: '.15rem 0' }}><b>Concepto:</b> {sel.concepto || '—'}</p>
            </div>

            <table style={{ border: '1px solid #000' }}>
              <thead><tr><th>Cant.</th><th>Descripción</th><th>Precio</th><th>Subtotal</th></tr></thead>
              <tbody>
                {detalle.map((d: any) => (
                  <tr key={d.id}><td>{d.cantidad}</td><td>{d.descripcion}</td><td class="num">{money(d.precio)}</td><td class="num">{money(d.subtotal)}</td></tr>
                ))}
              </tbody>
            </table>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
              <table style={{ maxWidth: '320px' }}>
                <tbody>
                  <tr><td>Subtotal</td><td class="num">{money(sel.subtotal)}</td></tr>
                  <tr><td>IVA</td><td class="num">{money(sel.iva)}</td></tr>
                  <tr><td><b>Total a pagar</b></td><td class="num"><b>{money(sel.total)}</b></td></tr>
                </tbody>
              </table>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem', gap: '2rem', borderTop: '1px solid #000', paddingTop: '.8rem', fontSize: '.85rem' }}>
              <div>
                <p class="muted">Firma y sello del emisor</p>
                <div style={{ height: '60px' }}></div>
                <p class="muted">N.o de autorización DGI: {emp?.numero_autorizacion || '—'} (inferior derecha)</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p class="muted">Recibido por / Firma</p>
                <div style={{ height: '60px' }}></div>
                <p class="muted">Impreso por SICNIC · Serie {sel.serie}-No.{sel.numero}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}