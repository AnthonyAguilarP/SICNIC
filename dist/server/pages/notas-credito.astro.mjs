import { c as createComponent, d as renderComponent, r as renderTemplate } from '../chunks/astro/server_CIiUis8B.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_SMBnb-yw.mjs';
import { jsxs, jsx } from 'react/jsx-runtime';
import { useState, useEffect } from 'react';
import { h as hoy, a as api, f as formatFecha, m as money } from '../chunks/client_BCJq0dwX.mjs';
export { renderers } from '../renderers.mjs';

function NotasCreditoApp() {
  const [notas, setNotas] = useState([]);
  const [productos, setProductos] = useState([]);
  const [emp, setEmp] = useState(null);
  const [vista, setVista] = useState("lista");
  const [toast, setToast] = useState(null);
  const [facturaReferencia, setFacturaReferencia] = useState("");
  const [fecha, setFecha] = useState(hoy());
  const [clienteNombre, setClienteNombre] = useState("");
  const [concepto, setConcepto] = useState("");
  const [items, setItems] = useState([{ producto_id: null, descripcion: "", cantidad: 1, precio: 0, gravado: true }]);
  const [cargando, setCargando] = useState(false);
  useEffect(() => {
    (async () => {
      try {
        const [n, p, e] = await Promise.all([api("/api/notas-credito"), api("/api/productos"), api("/api/empresa")]);
        setNotas(n);
        setProductos(p);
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
  const iva = (subtotal - exento) * (pctIva / 100);
  const total = subtotal + iva;
  function cambiar(idx, campo, valor) {
    setItems(items.map((i, k) => k === idx ? { ...i, [campo]: valor } : i));
  }
  async function emitir(e) {
    e.preventDefault();
    setCargando(true);
    try {
      const r = await api("/api/notas-credito", { method: "POST", body: {
        fecha,
        concepto,
        cliente_nombre: clienteNombre || "Consumidor Final",
        factura_id: facturaReferencia ? Number(facturaReferencia) : null,
        items
      } });
      mostrarToast(`Nota de crédito ${r.numero} emitida`);
      setNotas(await api("/api/notas-credito"));
      setVista("lista");
      setItems([{ producto_id: null, descripcion: "", cantidad: 1, precio: 0, gravado: true }]);
      setClienteNombre("");
      setConcepto("");
      setFacturaReferencia("");
    } catch (err) {
      mostrarToast(err.message, "error");
    } finally {
      setCargando(false);
    }
  }
  async function anular(id) {
    if (!confirm("¿Anular esta nota de crédito?")) return;
    try {
      await api("/api/notas-credito", { method: "DELETE", body: { id } });
      setNotas(await api("/api/notas-credito"));
      mostrarToast("Nota de crédito anulada");
    } catch (err) {
      mostrarToast(err.message, "error");
    }
  }
  return /* @__PURE__ */ jsxs("div", { children: [
    toast && /* @__PURE__ */ jsx("div", { class: `toast ${toast.type}`, children: toast.msg }),
    /* @__PURE__ */ jsxs("div", { class: "section-title", children: [
      /* @__PURE__ */ jsx("h1", { children: "Notas de Crédito" }),
      /* @__PURE__ */ jsx("button", { class: "btn btn-accent", onClick: () => setVista("nueva"), children: "+ Nueva Nota de Crédito" })
    ] }),
    /* @__PURE__ */ jsx("p", { class: "muted", style: { marginBottom: "1rem" }, children: "Conforme Arto. 46 Ley de Equidad Fiscal y Arto. 102 de su Reglamento: las devoluciones en días posteriores se efectúan mediante nota de crédito, revirtiendo el inventario y la factura original." }),
    vista === "lista" && /* @__PURE__ */ jsx("div", { class: "card", children: /* @__PURE__ */ jsxs("table", { children: [
      /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
        /* @__PURE__ */ jsx("th", { children: "No." }),
        /* @__PURE__ */ jsx("th", { children: "Fecha" }),
        /* @__PURE__ */ jsx("th", { children: "Factura Ref." }),
        /* @__PURE__ */ jsx("th", { children: "Cliente" }),
        /* @__PURE__ */ jsx("th", { children: "Subtotal" }),
        /* @__PURE__ */ jsx("th", { children: "IVA" }),
        /* @__PURE__ */ jsx("th", { children: "Total" }),
        /* @__PURE__ */ jsx("th", { children: "Estado" }),
        /* @__PURE__ */ jsx("th", {})
      ] }) }),
      /* @__PURE__ */ jsx("tbody", { children: notas.map((n) => /* @__PURE__ */ jsxs("tr", { children: [
        /* @__PURE__ */ jsxs("td", { class: "badge", children: [
          n.serie,
          "-",
          n.numero
        ] }),
        /* @__PURE__ */ jsx("td", { children: formatFecha(n.fecha) }),
        /* @__PURE__ */ jsx("td", { children: n.factura_id ? `#${n.factura_id}` : "—" }),
        /* @__PURE__ */ jsx("td", { children: n.cliente_nombre }),
        /* @__PURE__ */ jsx("td", { class: "num", children: money(n.subtotal) }),
        /* @__PURE__ */ jsx("td", { class: "num", children: money(n.iva) }),
        /* @__PURE__ */ jsx("td", { class: "num", children: /* @__PURE__ */ jsx("b", { children: money(n.total) }) }),
        /* @__PURE__ */ jsx("td", { children: n.anulada ? /* @__PURE__ */ jsx("span", { className: "tag tag-danger", children: "Anulada" }) : /* @__PURE__ */ jsx("span", { className: "tag tag-ok", children: "Activa" }) }),
        /* @__PURE__ */ jsx("td", { children: !n.anulada && /* @__PURE__ */ jsx("button", { class: "btn btn-danger btn-sm", onClick: () => anular(n.id), children: "Anular" }) })
      ] }, n.id)) })
    ] }) }),
    vista === "nueva" && /* @__PURE__ */ jsxs("form", { onSubmit: emitir, children: [
      /* @__PURE__ */ jsxs("div", { class: "card", children: [
        /* @__PURE__ */ jsx("h2", { children: "Datos de la nota" }),
        /* @__PURE__ */ jsxs("div", { class: "row", children: [
          /* @__PURE__ */ jsxs("div", { style: { minWidth: "150px" }, children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Fecha" }),
            /* @__PURE__ */ jsx("input", { type: "date", value: fecha, onChange: (e) => setFecha(e.target.value), required: true })
          ] }),
          /* @__PURE__ */ jsxs("div", { style: { minWidth: "150px" }, children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Factura original (N.º)" }),
            /* @__PURE__ */ jsx("input", { type: "number", value: facturaReferencia, onChange: (e) => setFacturaReferencia(e.target.value) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { style: { marginTop: ".7rem" }, children: [
          /* @__PURE__ */ jsx("label", { class: "label", children: "Cliente" }),
          /* @__PURE__ */ jsx("input", { value: clienteNombre, onChange: (e) => setClienteNombre(e.target.value), placeholder: "Nombre completo", required: true })
        ] }),
        /* @__PURE__ */ jsxs("div", { style: { marginTop: ".7rem" }, children: [
          /* @__PURE__ */ jsx("label", { class: "label", children: "Motivo / Concepto" }),
          /* @__PURE__ */ jsx("input", { value: concepto, onChange: (e) => setConcepto(e.target.value), placeholder: "Devolución de mercadería, etc." })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { class: "card", children: [
        /* @__PURE__ */ jsx("h2", { children: "Productos devueltos" }),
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
            /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsxs("select", { value: it.producto_id ?? "", onChange: (e) => {
              const v = e.target.value ? Number(e.target.value) : null;
              const p = productos.find((x) => x.id === v);
              setItems(items.map((i, k) => k === idx ? { ...i, producto_id: v, descripcion: p?.nombre || i.descripcion, precio: p?.precio ?? i.precio } : i));
            }, children: [
              /* @__PURE__ */ jsx("option", { value: "", children: "Producto…" }),
              productos.map((p) => /* @__PURE__ */ jsxs("option", { value: p.id, children: [
                p.codigo,
                " - ",
                p.nombre
              ] }, p.id))
            ] }) }),
            /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("input", { value: it.descripcion, onChange: (e) => cambiar(idx, "descripcion", e.target.value) }) }),
            /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("input", { type: "number", min: "0", step: "any", value: it.cantidad, onChange: (e) => cambiar(idx, "cantidad", Number(e.target.value)) }) }),
            /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("input", { type: "number", min: "0", step: "any", value: it.precio, onChange: (e) => cambiar(idx, "precio", Number(e.target.value)) }) }),
            /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("input", { type: "checkbox", checked: it.gravado, onChange: (e) => cambiar(idx, "gravado", e.target.checked), style: { width: "auto" } }) }),
            /* @__PURE__ */ jsx("td", { class: "num", children: money(it.precio * it.cantidad) }),
            /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("button", { type: "button", class: "btn btn-danger btn-sm", onClick: () => setItems(items.filter((_, k) => k !== idx)), children: "×" }) })
          ] }, idx)) })
        ] }),
        /* @__PURE__ */ jsx("button", { type: "button", class: "btn btn-outline btn-sm", onClick: () => setItems([...items, { producto_id: null, descripcion: "", cantidad: 1, precio: 0, gravado: true }]), children: "+ Agregar línea" }),
        /* @__PURE__ */ jsx("div", { style: { display: "flex", justifyContent: "flex-end", marginTop: "1rem" }, children: /* @__PURE__ */ jsx("table", { style: { maxWidth: "320px" }, children: /* @__PURE__ */ jsxs("tbody", { children: [
          /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("td", { children: "Subtotal" }),
            /* @__PURE__ */ jsx("td", { class: "num", children: money(subtotal) })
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
        /* @__PURE__ */ jsx("button", { class: "btn btn-accent", disabled: cargando, children: cargando ? "Emitiendo…" : "Emitir Nota de Crédito" }),
        /* @__PURE__ */ jsx("button", { type: "button", class: "btn", onClick: () => setVista("lista"), children: "Cancelar" })
      ] })
    ] })
  ] });
}

const $$NotasCredito = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Notas de Cr\xE9dito" }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "NotasCreditoApp", NotasCreditoApp, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/components/NotasCreditoApp", "client:component-export": "default" })} ` })}`;
}, "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/pages/notas-credito.astro", void 0);

const $$file = "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/pages/notas-credito.astro";
const $$url = "/notas-credito";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$NotasCredito,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
