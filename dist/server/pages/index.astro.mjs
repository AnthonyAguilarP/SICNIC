import { c as createComponent, d as renderComponent, r as renderTemplate } from '../chunks/astro/server_CIiUis8B.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_SMBnb-yw.mjs';
import { jsxs, jsx } from 'react/jsx-runtime';
import { useState, useEffect } from 'react';
import { a as api, m as money, f as formatFecha } from '../chunks/client_BCJq0dwX.mjs';
export { renderers } from '../renderers.mjs';

function DashboardApp() {
  const [data, setData] = useState(null);
  const [emp, setEmp] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    (async () => {
      try {
        const [facturas, asientos, empData] = await Promise.all([
          api("/api/facturas"),
          api("/api/asientos"),
          api("/api/empresa")
        ]);
        setData({ facturas, asientos });
        setEmp(empData);
      } catch (e) {
        if (e.message?.includes("No autorizado")) {
          window.location.href = "/login";
        } else {
          setError(e.message);
        }
      }
    })();
  }, []);
  const activas = (data?.facturas || []).filter((f) => !f.anulada);
  const totalVentas = activas.filter((f) => f.tipo !== "proforma").reduce((s, f) => s + f.total, 0);
  const ivaVendido = activas.filter((f) => f.tipo !== "proforma").reduce((s, f) => s + f.iva, 0);
  const asientosMes = (data?.asientos || []).filter((a) => !a.anulado).length;
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsxs("div", { class: "section-title", children: [
      /* @__PURE__ */ jsx("h1", { children: "Panel de Inicio" }),
      emp?.nombre && /* @__PURE__ */ jsxs("span", { class: "muted", children: [
        emp.nombre,
        " · RUC ",
        emp.ruc
      ] })
    ] }),
    error && /* @__PURE__ */ jsx("div", { class: "toast error", style: { position: "static", marginBottom: "1rem" }, children: error }),
    /* @__PURE__ */ jsxs("div", { class: "grid grid-4", style: { marginBottom: "1.25rem" }, children: [
      /* @__PURE__ */ jsxs("div", { class: "card kpi", children: [
        /* @__PURE__ */ jsx("div", { class: "kpi-value", children: activas.length }),
        /* @__PURE__ */ jsx("div", { class: "kpi-label", children: "Facturas emitidas" })
      ] }),
      /* @__PURE__ */ jsxs("div", { class: "card kpi", children: [
        /* @__PURE__ */ jsx("div", { class: "kpi-value", children: money(totalVentas) }),
        /* @__PURE__ */ jsx("div", { class: "kpi-label", children: "Ventas totales" })
      ] }),
      /* @__PURE__ */ jsxs("div", { class: "card kpi", children: [
        /* @__PURE__ */ jsx("div", { class: "kpi-value", children: money(ivaVendido) }),
        /* @__PURE__ */ jsx("div", { class: "kpi-label", children: "IVA generado" })
      ] }),
      /* @__PURE__ */ jsxs("div", { class: "card kpi", children: [
        /* @__PURE__ */ jsx("div", { class: "kpi-value", children: asientosMes }),
        /* @__PURE__ */ jsx("div", { class: "kpi-label", children: "Asientos contables" })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { class: "card", children: [
      /* @__PURE__ */ jsx("h2", { children: "Últimas facturas" }),
      /* @__PURE__ */ jsxs("table", { children: [
        /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsx("th", { children: "No." }),
          /* @__PURE__ */ jsx("th", { children: "Tipo" }),
          /* @__PURE__ */ jsx("th", { children: "Fecha" }),
          /* @__PURE__ */ jsx("th", { children: "Cliente" }),
          /* @__PURE__ */ jsx("th", { children: "Subtotal" }),
          /* @__PURE__ */ jsx("th", { children: "IVA" }),
          /* @__PURE__ */ jsx("th", { children: "Total" }),
          /* @__PURE__ */ jsx("th", { children: "Estado" })
        ] }) }),
        /* @__PURE__ */ jsx("tbody", { children: (data?.facturas || []).slice(0, 10).map((f) => /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsxs("td", { class: "badge", children: [
            f.serie,
            "-",
            f.numero
          ] }),
          /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("span", { class: `tag ${f.tipo === "contado" ? "tag-ok" : f.tipo === "credito" ? "tag-warn" : "tag-info"}`, children: f.tipo }) }),
          /* @__PURE__ */ jsx("td", { children: formatFecha(f.fecha) }),
          /* @__PURE__ */ jsx("td", { children: f.cliente_nombre }),
          /* @__PURE__ */ jsx("td", { class: "num", children: money(f.subtotal) }),
          /* @__PURE__ */ jsx("td", { class: "num", children: money(f.iva) }),
          /* @__PURE__ */ jsx("td", { class: "num", children: /* @__PURE__ */ jsx("b", { children: money(f.total) }) }),
          /* @__PURE__ */ jsx("td", { children: f.anulada ? /* @__PURE__ */ jsx("span", { class: "tag tag-danger", children: "Anulada" }) : /* @__PURE__ */ jsx("span", { class: "tag tag-ok", children: "Activa" }) })
        ] }, f.id)) })
      ] })
    ] })
  ] });
}

const $$Index = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Inicio" }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "DashboardApp", DashboardApp, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/components/DashboardApp", "client:component-export": "default" })} ` })}`;
}, "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/pages/index.astro", void 0);

const $$file = "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
