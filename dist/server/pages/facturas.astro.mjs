import { c as createComponent, d as renderComponent, r as renderTemplate } from '../chunks/astro/server_CIiUis8B.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_SMBnb-yw.mjs';
import { jsxs, jsx } from 'react/jsx-runtime';
import { useState, useEffect } from 'react';
import { h as hoy, a as api, f as formatFecha, m as money } from '../chunks/client_BCJq0dwX.mjs';
export { renderers } from '../renderers.mjs';

function FacturasApp() {
  const [facturas, setFacturas] = useState([]);
  const [productos, setProductos] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [emp, setEmp] = useState(null);
  const [vista, setVista] = useState("lista");
  const [sel, setSel] = useState(null);
  const [detalle, setDetalle] = useState([]);
  const [toast, setToast] = useState(null);
  const [tipo, setTipo] = useState("contado");
  const [fecha, setFecha] = useState(hoy());
  const [clienteId, setClienteId] = useState("");
  const [clienteNombre, setClienteNombre] = useState("");
  const [clienteRuc, setClienteRuc] = useState("");
  const [clienteDireccion, setClienteDireccion] = useState("");
  const [clienteTelefono, setClienteTelefono] = useState("");
  const [concepto, setConcepto] = useState("");
  const [items, setItems] = useState([{ producto_id: null, descripcion: "", cantidad: 1, precio: 0, gravado: true }]);
  const [guardarCliente, setGuardarCliente] = useState(false);
  const [cargando, setCargando] = useState(false);
  useEffect(() => {
    (async () => {
      try {
        const [f, p, c, e] = await Promise.all([api("/api/facturas"), api("/api/productos"), api("/api/clientes"), api("/api/empresa")]);
        setFacturas(f);
        setProductos(p);
        setClientes(c);
        setEmp(e);
      } catch (err) {
        if (err.message?.includes("No autorizado")) window.location.href = "/login";
      }
    })();
  }, []);
  function mostrarToast(msg, type = "ok") {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  }
  const pctIva = emp?.iva_porcentaje ?? 15;
  const subtotal = items.reduce((s, i) => s + i.precio * i.cantidad, 0);
  const exento = items.filter((i) => !i.gravado).reduce((s, i) => s + i.precio * i.cantidad, 0);
  const gravado = subtotal - exento;
  const iva = gravado * (pctIva / 100);
  const total = subtotal + iva;
  function cambiarFila(idx, campo, valor) {
    const nueva = items.map((i, k) => k === idx ? { ...i, [campo]: valor } : i);
    setItems(nueva);
  }
  function agregarFila() {
    setItems([...items, { producto_id: null, descripcion: "", cantidad: 1, precio: 0, gravado: true }]);
  }
  function quitarFila(idx) {
    setItems(items.filter((_, k) => k !== idx));
  }
  function seleccionarCliente(idV) {
    setClienteId(idV);
    const c = clientes.find((x) => String(x.id) === idV);
    if (c) {
      setClienteNombre(c.nombre);
      setClienteRuc(c.ruc || "");
      setClienteDireccion(c.direccion || "");
      setClienteTelefono(c.telefono || "");
      setGuardarCliente(false);
    }
  }
  async function emitir(e) {
    e.preventDefault();
    if (items.length === 0) return;
    setCargando(true);
    try {
      const r = await api("/api/facturas", { method: "POST", body: {
        tipo,
        fecha,
        cliente_id: clienteId || null,
        cliente_nombre: clienteNombre || "Consumidor Final",
        cliente_ruc: clienteRuc,
        cliente_direccion: clienteDireccion,
        cliente_telefono: clienteTelefono,
        concepto,
        items,
        guardar_cliente: guardarCliente
      } });
      mostrarToast(`Factura ${r.numero} emitida correctamente`);
      const f = await api("/api/facturas");
      setFacturas(f);
      setVista("lista");
      setItems([{ producto_id: null, descripcion: "", cantidad: 1, precio: 0, gravado: true }]);
      setClienteNombre("");
      setClienteRuc("");
      setClienteId("");
      setClienteDireccion("");
      setClienteTelefono("");
      setConcepto("");
    } catch (err) {
      mostrarToast(err.message, "error");
    } finally {
      setCargando(false);
    }
  }
  async function anular(id) {
    if (!confirm("¿Está seguro de anular esta factura? Se conservará con sello ANULADO y se revertirá el asiento contable e inventario.")) return;
    try {
      await api("/api/facturas", { method: "DELETE", body: { id } });
      setFacturas(await api("/api/facturas"));
      mostrarToast("Factura anulada y archivada");
    } catch (err) {
      mostrarToast(err.message, "error");
    }
  }
  async function ver(id) {
    try {
      const d = await api(`/api/facturas/${id}`);
      setSel(d.factura);
      setDetalle(d.detalle);
      setVista("ver");
    } catch (err) {
      mostrarToast(err.message, "error");
    }
  }
  async function imprimir() {
    window.print();
  }
  return /* @__PURE__ */ jsxs("div", { children: [
    toast && /* @__PURE__ */ jsx("div", { class: `toast ${toast.type}`, children: toast.msg }),
    /* @__PURE__ */ jsxs("div", { class: "section-title", children: [
      /* @__PURE__ */ jsx("h1", { children: "Facturación Computarizada" }),
      /* @__PURE__ */ jsxs("div", { class: "actions", children: [
        emp?.numero_autorizacion && /* @__PURE__ */ jsxs("span", { class: "tag tag-info", children: [
          "Autorización DGI: ",
          emp.numero_autorizacion
        ] }),
        /* @__PURE__ */ jsx("button", { class: "btn btn-accent", onClick: () => {
          setVista("nueva");
        }, children: "+ Nueva Factura" })
      ] })
    ] }),
    vista === "lista" && /* @__PURE__ */ jsx("div", { class: "card", children: /* @__PURE__ */ jsxs("table", { children: [
      /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
        /* @__PURE__ */ jsx("th", { children: "No." }),
        /* @__PURE__ */ jsx("th", { children: "Fecha" }),
        /* @__PURE__ */ jsx("th", { children: "Tipo" }),
        /* @__PURE__ */ jsx("th", { children: "Cliente" }),
        /* @__PURE__ */ jsx("th", { children: "Subtotal" }),
        /* @__PURE__ */ jsx("th", { children: "IVA" }),
        /* @__PURE__ */ jsx("th", { children: "Total" }),
        /* @__PURE__ */ jsx("th", { children: "Estado" }),
        /* @__PURE__ */ jsx("th", {})
      ] }) }),
      /* @__PURE__ */ jsx("tbody", { children: facturas.map((f) => /* @__PURE__ */ jsxs("tr", { children: [
        /* @__PURE__ */ jsxs("td", { class: "badge", children: [
          f.serie,
          "-",
          f.numero
        ] }),
        /* @__PURE__ */ jsx("td", { children: formatFecha(f.fecha) }),
        /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("span", { class: `tag ${f.tipo === "contado" ? "tag-ok" : f.tipo === "credito" ? "tag-warn" : "tag-info"}`, children: f.tipo }) }),
        /* @__PURE__ */ jsx("td", { children: f.cliente_nombre }),
        /* @__PURE__ */ jsx("td", { class: "num", children: money(f.subtotal) }),
        /* @__PURE__ */ jsx("td", { class: "num", children: money(f.iva) }),
        /* @__PURE__ */ jsx("td", { class: "num", children: /* @__PURE__ */ jsx("b", { children: money(f.total) }) }),
        /* @__PURE__ */ jsx("td", { children: f.anulada ? /* @__PURE__ */ jsx("span", { class: "tag tag-danger", children: "Anulada" }) : /* @__PURE__ */ jsx("span", { class: "tag tag-ok", children: "Activa" }) }),
        /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsxs("div", { class: "actions", children: [
          /* @__PURE__ */ jsx("button", { class: "btn btn-outline btn-sm", onClick: () => ver(f.id), children: "Ver" }),
          !f.anulada && /* @__PURE__ */ jsx("button", { class: "btn btn-danger btn-sm", onClick: () => anular(f.id), children: "Anular" })
        ] }) })
      ] }, f.id)) })
    ] }) }),
    vista === "nueva" && /* @__PURE__ */ jsxs("form", { onSubmit: emitir, children: [
      /* @__PURE__ */ jsxs("div", { class: "card", children: [
        /* @__PURE__ */ jsx("h2", { children: "Datos de la factura" }),
        /* @__PURE__ */ jsxs("div", { class: "row", style: { marginBottom: ".9rem" }, children: [
          /* @__PURE__ */ jsxs("div", { style: { minWidth: "150px" }, children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Tipo" }),
            /* @__PURE__ */ jsxs("select", { value: tipo, onChange: (e) => setTipo(e.target.value), children: [
              /* @__PURE__ */ jsx("option", { value: "contado", children: "Factura de Contado" }),
              /* @__PURE__ */ jsx("option", { value: "credito", children: "Factura de Crédito" }),
              /* @__PURE__ */ jsx("option", { value: "proforma", children: "Pro Forma" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { style: { minWidth: "150px" }, children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Fecha" }),
            /* @__PURE__ */ jsx("input", { type: "date", value: fecha, onChange: (e) => setFecha(e.target.value), required: true })
          ] })
        ] }),
        /* @__PURE__ */ jsx("h3", { style: { fontSize: "1rem", marginBottom: ".5rem" }, children: "Cliente" }),
        /* @__PURE__ */ jsx("div", { class: "row", children: /* @__PURE__ */ jsxs("div", { style: { minWidth: "220px", flex: 1 }, children: [
          /* @__PURE__ */ jsx("label", { class: "label", children: "Seleccionar cliente" }),
          /* @__PURE__ */ jsxs("select", { value: clienteId, onChange: (e) => seleccionarCliente(e.target.value), children: [
            /* @__PURE__ */ jsx("option", { value: "", children: "— Nuevo / consumidor final —" }),
            clientes.map((c) => /* @__PURE__ */ jsx("option", { value: c.id, children: c.nombre }, c.id))
          ] })
        ] }) }),
        clienteId === "" && /* @__PURE__ */ jsxs("div", { class: "grid grid-2", style: { marginTop: ".7rem" }, children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Nombre completo *" }),
            /* @__PURE__ */ jsx("input", { value: clienteNombre, onChange: (e) => setClienteNombre(e.target.value), placeholder: "Nombre completo", required: true })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "RUC / Cédula" }),
            /* @__PURE__ */ jsx("input", { value: clienteRuc, onChange: (e) => setClienteRuc(e.target.value) })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Dirección" }),
            /* @__PURE__ */ jsx("input", { value: clienteDireccion, onChange: (e) => setClienteDireccion(e.target.value) })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Teléfono" }),
            /* @__PURE__ */ jsx("input", { value: clienteTelefono, onChange: (e) => setClienteTelefono(e.target.value) })
          ] })
        ] }),
        /* @__PURE__ */ jsx("p", { style: { marginTop: ".5rem" }, children: /* @__PURE__ */ jsxs("label", { style: { fontSize: ".85rem", display: "flex", gap: ".4rem", alignItems: "center" }, children: [
          /* @__PURE__ */ jsx("input", { type: "checkbox", checked: guardarCliente, onChange: (e) => setGuardarCliente(e.target.checked), style: { width: "auto" } }),
          "Guardar como cliente nuevo en el registro"
        ] }) }),
        /* @__PURE__ */ jsx("h3", { style: { fontSize: "1rem", margin: ".9rem 0 .5rem" }, children: "Concepto / Nota" }),
        /* @__PURE__ */ jsx("input", { value: concepto, onChange: (e) => setConcepto(e.target.value), placeholder: "Concepto, orden de trabajo u observación" })
      ] }),
      /* @__PURE__ */ jsxs("div", { class: "card", children: [
        /* @__PURE__ */ jsx("h2", { children: "Detalle de la venta" }),
        /* @__PURE__ */ jsxs("table", { children: [
          /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("th", { style: { width: "30%" }, children: "Producto" }),
            /* @__PURE__ */ jsx("th", { children: "Descripción" }),
            /* @__PURE__ */ jsx("th", { style: { width: "80px" }, children: "Cant." }),
            /* @__PURE__ */ jsx("th", { style: { width: "120px" }, children: "Precio" }),
            /* @__PURE__ */ jsx("th", { style: { width: "90px" }, children: "Gravado" }),
            /* @__PURE__ */ jsx("th", { style: { width: "130px" }, children: "Subtotal" }),
            /* @__PURE__ */ jsx("th", {})
          ] }) }),
          /* @__PURE__ */ jsx("tbody", { children: items.map((it, idx) => /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsxs("select", { value: it.producto_id ?? "", onChange: (e) => cambiarFila(idx, "producto_id", e.target.value ? Number(e.target.value) : null), children: [
              /* @__PURE__ */ jsx("option", { value: "", children: "Producto…" }),
              productos.map((p) => /* @__PURE__ */ jsxs("option", { value: p.id, children: [
                p.codigo,
                " - ",
                p.nombre
              ] }, p.id))
            ] }) }),
            /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("input", { value: it.descripcion, onChange: (e) => cambiarFila(idx, "descripcion", e.target.value), placeholder: "Descripción" }) }),
            /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("input", { type: "number", min: "0", step: "any", value: it.cantidad, onChange: (e) => cambiarFila(idx, "cantidad", Number(e.target.value)) }) }),
            /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("input", { type: "number", min: "0", step: "any", value: it.precio, onChange: (e) => cambiarFila(idx, "precio", Number(e.target.value)) }) }),
            /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("input", { type: "checkbox", checked: it.gravado, onChange: (e) => cambiarFila(idx, "gravado", e.target.checked), style: { width: "auto" } }) }),
            /* @__PURE__ */ jsx("td", { class: "num", children: money(it.precio * it.cantidad) }),
            /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("button", { type: "button", class: "btn btn-danger btn-sm", onClick: () => quitarFila(idx), children: "×" }) })
          ] }, idx)) })
        ] }),
        /* @__PURE__ */ jsx("div", { class: "row", style: { marginTop: ".7rem" }, children: /* @__PURE__ */ jsx("button", { type: "button", class: "btn btn-outline btn-sm", onClick: agregarFila, children: "+ Agregar línea" }) }),
        /* @__PURE__ */ jsx("div", { style: { display: "flex", justifyContent: "flex-end", marginTop: "1rem" }, children: /* @__PURE__ */ jsx("table", { style: { maxWidth: "360px" }, children: /* @__PURE__ */ jsxs("tbody", { children: [
          /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("td", { children: "Subtotal" }),
            /* @__PURE__ */ jsx("td", { class: "num", children: money(subtotal) })
          ] }),
          /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("td", { children: "Exento" }),
            /* @__PURE__ */ jsx("td", { class: "num", children: money(exento) })
          ] }),
          /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsxs("td", { children: [
              "IVA (",
              pctIva,
              "%)"
            ] }),
            /* @__PURE__ */ jsx("td", { class: "num", children: money(iva) })
          ] }),
          /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("b", { children: "Total" }) }),
            /* @__PURE__ */ jsx("td", { class: "num", children: /* @__PURE__ */ jsx("b", { children: money(total) }) })
          ] })
        ] }) }) })
      ] }),
      /* @__PURE__ */ jsxs("div", { class: "actions", children: [
        /* @__PURE__ */ jsx("button", { type: "submit", class: "btn btn-accent", disabled: cargando, children: cargando ? "Emiiendo…" : "Emitir Factura" }),
        /* @__PURE__ */ jsx("button", { type: "button", class: "btn", onClick: () => setVista("lista"), children: "Cancelar" })
      ] })
    ] }),
    vista === "ver" && sel && /* @__PURE__ */ jsxs("div", { id: "factura-print", children: [
      /* @__PURE__ */ jsxs("div", { class: "card", style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: ".6rem" }, children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("h2", { style: { margin: 0 }, children: [
            "Factura ",
            sel.tipo,
            " No. ",
            sel.serie,
            "-",
            sel.numero
          ] }),
          /* @__PURE__ */ jsxs("p", { class: "muted", children: [
            "Fecha: ",
            formatFecha(sel.fecha),
            " · Emitida el ",
            formatFecha(sel.creado_en)
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { class: "actions", children: [
          sel.anulada && /* @__PURE__ */ jsx("span", { class: "tag tag-danger", style: { fontSize: "1rem" }, children: "ANULADA" }),
          /* @__PURE__ */ jsx("button", { class: "btn", onClick: imprimir, children: "🖨 Imprimir" }),
          /* @__PURE__ */ jsx("button", { class: "btn btn-outline", onClick: () => setVista("lista"), children: "Volver" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { class: "card", style: { border: "2px solid #000", borderRadius: "4px" }, children: [
        /* @__PURE__ */ jsxs("div", { style: { display: "flex", justifyContent: "space-between", gap: "1.5rem", paddingBottom: ".8rem", borderBottom: "1px solid #000", marginBottom: "1rem", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h2", { style: { margin: 0 }, children: emp?.nombre || "RAZÓN SOCIAL" }),
            /* @__PURE__ */ jsxs("p", { class: "muted", style: { margin: ".2rem 0" }, children: [
              "RUC: ",
              emp?.ruc
            ] }),
            /* @__PURE__ */ jsxs("p", { class: "muted", style: { margin: ".2rem 0" }, children: [
              "Nombre comercial: ",
              emp?.nombre_comercial || "—"
            ] }),
            /* @__PURE__ */ jsx("p", { class: "muted", style: { margin: ".2rem 0" }, children: emp?.direccion }),
            /* @__PURE__ */ jsxs("p", { class: "muted", style: { margin: ".2rem 0" }, children: [
              "Tel: ",
              emp?.telefono,
              " · ",
              emp?.municipio,
              ", ",
              emp?.departamento
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { style: { textAlign: "right" }, children: [
            /* @__PURE__ */ jsx("p", { style: { fontWeight: 700, fontSize: "1.25rem" }, children: "FACTURA COMPUTARIZADA" }),
            /* @__PURE__ */ jsxs("p", { children: [
              /* @__PURE__ */ jsx("b", { children: "Serie:" }),
              " ",
              sel.serie,
              " · ",
              /* @__PURE__ */ jsx("b", { children: "No.:" }),
              " ",
              sel.numero
            ] }),
            /* @__PURE__ */ jsxs("p", { class: "muted", children: [
              "Tipo: ",
              sel.tipo
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { style: { marginBottom: "1rem" }, children: [
          /* @__PURE__ */ jsxs("p", { style: { margin: ".15rem 0" }, children: [
            /* @__PURE__ */ jsx("b", { children: "Cliente:" }),
            " ",
            sel.cliente_nombre
          ] }),
          /* @__PURE__ */ jsxs("p", { style: { margin: ".15rem 0" }, children: [
            /* @__PURE__ */ jsx("b", { children: "RUC:" }),
            " ",
            sel.cliente_ruc || "—"
          ] }),
          /* @__PURE__ */ jsxs("p", { style: { margin: ".15rem 0" }, children: [
            /* @__PURE__ */ jsx("b", { children: "Concepto:" }),
            " ",
            sel.concepto || "—"
          ] })
        ] }),
        /* @__PURE__ */ jsxs("table", { style: { border: "1px solid #000" }, children: [
          /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("th", { children: "Cant." }),
            /* @__PURE__ */ jsx("th", { children: "Descripción" }),
            /* @__PURE__ */ jsx("th", { children: "Precio" }),
            /* @__PURE__ */ jsx("th", { children: "Subtotal" })
          ] }) }),
          /* @__PURE__ */ jsx("tbody", { children: detalle.map((d) => /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("td", { children: d.cantidad }),
            /* @__PURE__ */ jsx("td", { children: d.descripcion }),
            /* @__PURE__ */ jsx("td", { class: "num", children: money(d.precio) }),
            /* @__PURE__ */ jsx("td", { class: "num", children: money(d.subtotal) })
          ] }, d.id)) })
        ] }),
        /* @__PURE__ */ jsx("div", { style: { display: "flex", justifyContent: "flex-end", marginTop: "1rem" }, children: /* @__PURE__ */ jsx("table", { style: { maxWidth: "320px" }, children: /* @__PURE__ */ jsxs("tbody", { children: [
          /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("td", { children: "Subtotal" }),
            /* @__PURE__ */ jsx("td", { class: "num", children: money(sel.subtotal) })
          ] }),
          /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("td", { children: "IVA" }),
            /* @__PURE__ */ jsx("td", { class: "num", children: money(sel.iva) })
          ] }),
          /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("b", { children: "Total a pagar" }) }),
            /* @__PURE__ */ jsx("td", { class: "num", children: /* @__PURE__ */ jsx("b", { children: money(sel.total) }) })
          ] })
        ] }) }) }),
        /* @__PURE__ */ jsxs("div", { style: { display: "flex", justifyContent: "space-between", marginTop: "2rem", gap: "2rem", borderTop: "1px solid #000", paddingTop: ".8rem", fontSize: ".85rem" }, children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("p", { class: "muted", children: "Firma y sello del emisor" }),
            /* @__PURE__ */ jsx("div", { style: { height: "60px" } }),
            /* @__PURE__ */ jsxs("p", { class: "muted", children: [
              "N.o de autorización DGI: ",
              emp?.numero_autorizacion || "—",
              " (inferior derecha)"
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { style: { textAlign: "right" }, children: [
            /* @__PURE__ */ jsx("p", { class: "muted", children: "Recibido por / Firma" }),
            /* @__PURE__ */ jsx("div", { style: { height: "60px" } }),
            /* @__PURE__ */ jsxs("p", { class: "muted", children: [
              "Impreso por SICNIC · Serie ",
              sel.serie,
              "-No.",
              sel.numero
            ] })
          ] })
        ] })
      ] })
    ] })
  ] });
}

const $$Facturas = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Facturaci\xF3n" }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "FacturasApp", FacturasApp, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/components/FacturasApp", "client:component-export": "default" })} ` })}`;
}, "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/pages/facturas.astro", void 0);

const $$file = "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/pages/facturas.astro";
const $$url = "/facturas";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Facturas,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
