import { c as createComponent, d as renderComponent, r as renderTemplate } from '../chunks/astro/server_CIiUis8B.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_SMBnb-yw.mjs';
import { jsxs, jsx, Fragment } from 'react/jsx-runtime';
import { useState, useEffect } from 'react';
import { h as hoy, a as api, f as formatFecha, m as money } from '../chunks/client_BCJq0dwX.mjs';
export { renderers } from '../renderers.mjs';

function RecibosApp() {
  const [recibos, setRecibos] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [vista, setVista] = useState("lista");
  const [toast, setToast] = useState(null);
  const [fecha, setFecha] = useState(hoy());
  const [clienteId, setClienteId] = useState("");
  const [clienteNombre, setClienteNombre] = useState("");
  const [concepto, setConcepto] = useState("");
  const [monto, setMonto] = useState("");
  const [cargando, setCargando] = useState(false);
  useEffect(() => {
    (async () => {
      try {
        const [r, c] = await Promise.all([api("/api/recibos"), api("/api/clientes")]);
        setRecibos(r);
        setClientes(c);
      } catch (err) {
        if (err.message?.includes("No autorizado")) window.location.href = "/login";
      }
    })();
  }, []);
  function mostrarToast(msg, type = "ok") {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  }
  function seleccionar(idV) {
    setClienteId(idV);
    const c = clientes.find((x) => String(x.id) === idV);
    if (c) setClienteNombre(c.nombre);
    else setClienteNombre("");
  }
  async function emitir(e) {
    e.preventDefault();
    setCargando(true);
    try {
      const r = await api("/api/recibos", { method: "POST", body: {
        fecha,
        cliente_id: clienteId || null,
        cliente_nombre: clienteNombre || "Consumidor Final",
        concepto,
        monto: Number(monto) || 0
      } });
      mostrarToast(`Recibo de caja No. ${r.numero} emitido`);
      setRecibos(await api("/api/recibos"));
      setVista("lista");
      setClienteNombre("");
      setClienteId("");
      setConcepto("");
      setMonto("");
    } catch (err) {
      mostrarToast(err.message, "error");
    } finally {
      setCargando(false);
    }
  }
  async function anular(id) {
    if (!confirm("¿Anular este recibo de caja?")) return;
    try {
      await api("/api/recibos", { method: "DELETE", body: { id } });
      setRecibos(await api("/api/recibos"));
      mostrarToast("Recibo anulado");
    } catch (err) {
      mostrarToast(err.message, "error");
    }
  }
  return /* @__PURE__ */ jsxs("div", { children: [
    toast && /* @__PURE__ */ jsx("div", { class: `toast ${toast.type}`, children: toast.msg }),
    /* @__PURE__ */ jsxs("div", { class: "section-title", children: [
      /* @__PURE__ */ jsx("h1", { children: "Recibos de Caja" }),
      /* @__PURE__ */ jsx("button", { class: "btn btn-accent", onClick: () => setVista("nueva"), children: "+ Nuevo Recibo" })
    ] }),
    /* @__PURE__ */ jsx("p", { class: "muted", style: { marginBottom: "1rem" }, children: "Disposición Técnica 09-2007, num. 3.2: el recibo de caja equivale a factura de contado y justifica la recepción de abonos o cancelaciones de ventas al crédito." }),
    vista === "lista" && /* @__PURE__ */ jsx("div", { class: "card", children: /* @__PURE__ */ jsxs("table", { children: [
      /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
        /* @__PURE__ */ jsx("th", { children: "No." }),
        /* @__PURE__ */ jsx("th", { children: "Fecha" }),
        /* @__PURE__ */ jsx("th", { children: "Cliente" }),
        /* @__PURE__ */ jsx("th", { children: "Concepto" }),
        /* @__PURE__ */ jsx("th", { children: "Monto" }),
        /* @__PURE__ */ jsx("th", { children: "Estado" }),
        /* @__PURE__ */ jsx("th", {})
      ] }) }),
      /* @__PURE__ */ jsx("tbody", { children: recibos.map((r) => /* @__PURE__ */ jsxs("tr", { children: [
        /* @__PURE__ */ jsxs("td", { class: "badge", children: [
          r.serie,
          "-",
          r.numero
        ] }),
        /* @__PURE__ */ jsx("td", { children: formatFecha(r.fecha) }),
        /* @__PURE__ */ jsx("td", { children: r.cliente_nombre }),
        /* @__PURE__ */ jsx("td", { children: r.concepto || "—" }),
        /* @__PURE__ */ jsx("td", { class: "num", children: /* @__PURE__ */ jsx("b", { children: money(r.monto) }) }),
        /* @__PURE__ */ jsx("td", { children: r.anulada ? /* @__PURE__ */ jsx("span", { className: "tag tag-danger", children: "Anulado" }) : /* @__PURE__ */ jsx("span", { className: "tag tag-ok", children: "Activo" }) }),
        /* @__PURE__ */ jsx("td", { children: !r.anulada && /* @__PURE__ */ jsx("button", { class: "btn btn-danger btn-sm", onClick: () => anular(r.id), children: "Anular" }) })
      ] }, r.id)) })
    ] }) }),
    vista === "nueva" && /* @__PURE__ */ jsxs("form", { onSubmit: emitir, class: "card", style: { maxWidth: "640px" }, children: [
      /* @__PURE__ */ jsx("h2", { children: "Nuevo recibo de caja" }),
      /* @__PURE__ */ jsx("div", { class: "row", style: { marginBottom: ".8rem" }, children: /* @__PURE__ */ jsxs("div", { style: { minWidth: "160px" }, children: [
        /* @__PURE__ */ jsx("label", { class: "label", children: "Fecha" }),
        /* @__PURE__ */ jsx("input", { type: "date", value: fecha, onChange: (e) => setFecha(e.target.value), required: true })
      ] }) }),
      /* @__PURE__ */ jsxs("div", { class: "grid grid-2", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { class: "label", children: "Cliente" }),
          /* @__PURE__ */ jsxs("select", { value: clienteId, onChange: (e) => seleccionar(e.target.value), children: [
            /* @__PURE__ */ jsx("option", { value: "", children: "— Otro / consumidor final —" }),
            clientes.map((c) => /* @__PURE__ */ jsx("option", { value: c.id, children: c.nombre }, c.id))
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { children: clienteId === "" && /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx("label", { class: "label", children: "Nombre del cliente" }),
          /* @__PURE__ */ jsx("input", { value: clienteNombre, onChange: (e) => setClienteNombre(e.target.value) })
        ] }) }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { class: "label", children: "Concepto" }),
          /* @__PURE__ */ jsx("input", { value: concepto, onChange: (e) => setConcepto(e.target.value), placeholder: "Abono a factura, pago de servicio…" })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { class: "label", children: "Monto (C$)" }),
          /* @__PURE__ */ jsx("input", { type: "number", min: "0", step: "any", value: monto, onChange: (e) => setMonto(e.target.value), required: true })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { class: "actions", style: { marginTop: "1rem" }, children: [
        /* @__PURE__ */ jsx("button", { class: "btn btn-accent", disabled: cargando, children: cargando ? "Emitiendo…" : "Emitir Recibo" }),
        /* @__PURE__ */ jsx("button", { type: "button", class: "btn", onClick: () => setVista("lista"), children: "Cancelar" })
      ] })
    ] })
  ] });
}

const $$Recibos = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Recibos de Caja" }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "RecibosApp", RecibosApp, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/components/RecibosApp", "client:component-export": "default" })} ` })}`;
}, "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/pages/recibos.astro", void 0);

const $$file = "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/pages/recibos.astro";
const $$url = "/recibos";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Recibos,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
