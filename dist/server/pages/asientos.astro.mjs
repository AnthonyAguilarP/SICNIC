import { c as createComponent, d as renderComponent, r as renderTemplate } from '../chunks/astro/server_CIiUis8B.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_SMBnb-yw.mjs';
import { jsxs, jsx } from 'react/jsx-runtime';
import { useState, useEffect } from 'react';
import { h as hoy, a as api, f as formatFecha, m as money } from '../chunks/client_BCJq0dwX.mjs';
export { renderers } from '../renderers.mjs';

function AsientosApp() {
  const [asientos, setAsientos] = useState([]);
  const [cuentas, setCuentas] = useState([]);
  const [vista, setVista] = useState("lista");
  const [verAsiento, setVerAsiento] = useState(null);
  const [detalle, setDetalle] = useState([]);
  const [toast, setToast] = useState(null);
  const [fecha, setFecha] = useState(hoy());
  const [concepto, setConcepto] = useState("");
  const [lineas, setLineas] = useState([{ cuenta: "1.1.01", descripcion: "", debe: "", haber: "" }]);
  const [cargando, setCargando] = useState(false);
  useEffect(() => {
    (async () => {
      try {
        const [a, c] = await Promise.all([api("/api/asientos"), api("/api/cuentas")]);
        setAsientos(a);
        setCuentas(c);
      } catch (err) {
        if (err.message?.includes("No autorizado")) window.location.href = "/login";
      }
    })();
  }, []);
  function mostrarToast(msg, type = "ok") {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  }
  const totalDebe = lineas.reduce((s, l) => s + (Number(l.debe) || 0), 0);
  const totalHaber = lineas.reduce((s, l) => s + (Number(l.haber) || 0), 0);
  const balanceado = Math.abs(totalDebe - totalHaber) < 9e-3;
  function cambiar(idx, campo, valor) {
    setLineas(lineas.map((l, k) => k === idx ? { ...l, [campo]: valor } : l));
  }
  async function guardar(e) {
    e.preventDefault();
    setCargando(true);
    try {
      const r = await api("/api/asientos", { method: "POST", body: {
        fecha,
        concepto,
        lineas: lineas.map((l) => ({ cuenta: l.cuenta, descripcion: l.descripcion || concepto, debe: Number(l.debe) || 0, haber: Number(l.haber) || 0 }))
      } });
      mostrarToast(`Comprobante de diario generado`);
      setAsientos(await api("/api/asientos"));
      setVista("lista");
      setLineas([{ cuenta: "1.1.01", descripcion: "", debe: "", haber: "" }]);
      setConcepto("");
    } catch (err) {
      mostrarToast(err.message, "error");
    } finally {
      setCargando(false);
    }
  }
  async function anular(id) {
    if (!confirm("¿Anular este comprobante de diario?")) return;
    try {
      await api("/api/asientos", { method: "DELETE", body: { id } });
      setAsientos(await api("/api/asientos"));
      mostrarToast("Comprobante anulado");
    } catch (err) {
      mostrarToast(err.message, "error");
    }
  }
  async function ver(id) {
    const a = asientos.find((x) => x.id === id);
    if (!a) return;
    setVerAsiento(a);
    const d = await api(`/api/asientos/detalle/${id}`).catch(() => []);
    setDetalle(d);
  }
  return /* @__PURE__ */ jsxs("div", { children: [
    toast && /* @__PURE__ */ jsx("div", { class: `toast ${toast.type}`, children: toast.msg }),
    /* @__PURE__ */ jsxs("div", { class: "section-title", children: [
      /* @__PURE__ */ jsx("h1", { children: "Comprobantes de Diario" }),
      /* @__PURE__ */ jsx("button", { class: "btn btn-accent", onClick: () => setVista("nuevo"), children: "+ Nuevo Comprobante" })
    ] }),
    /* @__PURE__ */ jsx("p", { class: "muted", style: { marginBottom: "1rem" }, children: "Numeración consecutiva e independiente conforme Disposición Técnica 03-2007, num. 3. Las partidas de facturación, notas de crédito y recibos se generan automáticamente." }),
    vista === "lista" && /* @__PURE__ */ jsx("div", { class: "card", children: /* @__PURE__ */ jsxs("table", { children: [
      /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
        /* @__PURE__ */ jsx("th", { children: "No." }),
        /* @__PURE__ */ jsx("th", { children: "Fecha" }),
        /* @__PURE__ */ jsx("th", { children: "Concepto" }),
        /* @__PURE__ */ jsx("th", { children: "Origen" }),
        /* @__PURE__ */ jsx("th", { children: "Estado" }),
        /* @__PURE__ */ jsx("th", {})
      ] }) }),
      /* @__PURE__ */ jsx("tbody", { children: asientos.map((a) => /* @__PURE__ */ jsxs("tr", { children: [
        /* @__PURE__ */ jsx("td", { class: "badge", children: a.numero }),
        /* @__PURE__ */ jsx("td", { children: formatFecha(a.fecha) }),
        /* @__PURE__ */ jsx("td", { children: a.concepto }),
        /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("span", { class: "tag tag-info", children: a.origen }) }),
        /* @__PURE__ */ jsx("td", { children: a.anulado ? /* @__PURE__ */ jsx("span", { className: "tag tag-danger", children: "Anulado" }) : /* @__PURE__ */ jsx("span", { className: "tag tag-ok", children: "Activo" }) }),
        /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsxs("div", { class: "actions", children: [
          /* @__PURE__ */ jsx("button", { class: "btn btn-outline btn-sm", onClick: () => ver(a.id), children: "Ver" }),
          !a.anulado && /* @__PURE__ */ jsx("button", { class: "btn btn-danger btn-sm", onClick: () => anular(a.id), children: "Anular" })
        ] }) })
      ] }, a.id)) })
    ] }) }),
    vista === "nuevo" && /* @__PURE__ */ jsxs("form", { onSubmit: guardar, children: [
      /* @__PURE__ */ jsxs("div", { class: "card", children: [
        /* @__PURE__ */ jsx("h2", { children: "Datos del comprobante" }),
        /* @__PURE__ */ jsxs("div", { class: "row", children: [
          /* @__PURE__ */ jsxs("div", { style: { minWidth: "160px" }, children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Fecha" }),
            /* @__PURE__ */ jsx("input", { type: "date", value: fecha, onChange: (e) => setFecha(e.target.value), required: true })
          ] }),
          /* @__PURE__ */ jsxs("div", { style: { flex: 1, minWidth: "280px" }, children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Concepto *" }),
            /* @__PURE__ */ jsx("input", { value: concepto, onChange: (e) => setConcepto(e.target.value), required: true })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { class: "card", children: [
        /* @__PURE__ */ jsx("h2", { children: "Partidas (debe / haber)" }),
        /* @__PURE__ */ jsxs("table", { children: [
          /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("th", { children: "Cuenta" }),
            /* @__PURE__ */ jsx("th", { children: "Descripción" }),
            /* @__PURE__ */ jsx("th", { style: { width: "110px" }, children: "Debe" }),
            /* @__PURE__ */ jsx("th", { style: { width: "110px" }, children: "Haber" }),
            /* @__PURE__ */ jsx("th", {})
          ] }) }),
          /* @__PURE__ */ jsx("tbody", { children: lineas.map((l, idx) => /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("select", { value: l.cuenta, onChange: (e) => cambiar(idx, "cuenta", e.target.value), children: cuentas.map((c) => /* @__PURE__ */ jsxs("option", { value: c.codigo, children: [
              c.codigo,
              " · ",
              c.nombre
            ] }, c.id)) }) }),
            /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("input", { value: l.descripcion, onChange: (e) => cambiar(idx, "descripcion", e.target.value), placeholder: "Detalle de la partida" }) }),
            /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("input", { type: "number", min: "0", step: "any", value: l.debe, onChange: (e) => cambiar(idx, "debe", e.target.value) }) }),
            /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("input", { type: "number", min: "0", step: "any", value: l.haber, onChange: (e) => cambiar(idx, "haber", e.target.value) }) }),
            /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("button", { type: "button", class: "btn btn-danger btn-sm", onClick: () => setLineas(lineas.filter((_, k) => k !== idx)), children: "×" }) })
          ] }, idx)) })
        ] }),
        /* @__PURE__ */ jsxs("div", { class: "row", style: { marginTop: ".7rem", justifyContent: "space-between" }, children: [
          /* @__PURE__ */ jsx("button", { type: "button", class: "btn btn-outline btn-sm", onClick: () => setLineas([...lineas, { cuenta: "", descripcion: "", debe: "", haber: "" }]), children: "+ Agregar partida" }),
          /* @__PURE__ */ jsxs("div", { style: { fontWeight: 700 }, children: [
            "Debe: ",
            money(totalDebe),
            " · Haber: ",
            money(totalHaber),
            " · ",
            " ",
            balanceado ? /* @__PURE__ */ jsx("span", { style: { color: "var(--success)" }, children: "Balanceado ✓" }) : /* @__PURE__ */ jsx("span", { style: { color: "var(--danger)" }, children: "Desbalanceado ✗" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { class: "actions", children: [
        /* @__PURE__ */ jsx("button", { class: "btn btn-accent", disabled: cargando || !balanceado, children: cargando ? "Guardando…" : "Guardar Comprobante" }),
        /* @__PURE__ */ jsx("button", { type: "button", class: "btn", onClick: () => setVista("lista"), children: "Cancelar" })
      ] })
    ] }),
    vista === "lista" && verAsiento && detalle.length > 0 && /* @__PURE__ */ jsxs("div", { class: "card", children: [
      /* @__PURE__ */ jsxs("div", { class: "section-title", children: [
        /* @__PURE__ */ jsxs("h2", { children: [
          "Comprobante No. ",
          verAsiento.numero,
          " · ",
          formatFecha(verAsiento.fecha)
        ] }),
        /* @__PURE__ */ jsx("button", { class: "btn btn-sm", onClick: () => setVerAsiento(null), children: "Cerrar" })
      ] }),
      /* @__PURE__ */ jsxs("p", { class: "muted", style: { marginBottom: ".8rem" }, children: [
        verAsiento.concepto,
        " · Origen: ",
        verAsiento.origen
      ] }),
      /* @__PURE__ */ jsxs("table", { children: [
        /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsx("th", { children: "Cuenta" }),
          /* @__PURE__ */ jsx("th", { children: "Descripción" }),
          /* @__PURE__ */ jsx("th", { class: "num", children: "Debe" }),
          /* @__PURE__ */ jsx("th", { class: "num", children: "Haber" })
        ] }) }),
        /* @__PURE__ */ jsx("tbody", { children: detalle.map((d) => /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsxs("td", { children: [
            d.codigo,
            " · ",
            d.nombre
          ] }),
          /* @__PURE__ */ jsx("td", { children: d.descripcion }),
          /* @__PURE__ */ jsx("td", { class: "num", children: money(d.debe) }),
          /* @__PURE__ */ jsx("td", { class: "num", children: money(d.haber) })
        ] }, d.id)) })
      ] })
    ] })
  ] });
}

const $$Asientos = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Comprobantes de Diario" }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "AsientosApp", AsientosApp, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/components/AsientosApp", "client:component-export": "default" })} ` })}`;
}, "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/pages/asientos.astro", void 0);

const $$file = "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/pages/asientos.astro";
const $$url = "/asientos";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Asientos,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
