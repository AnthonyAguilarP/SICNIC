import { c as createComponent, d as renderComponent, r as renderTemplate } from '../chunks/astro/server_CIiUis8B.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_SMBnb-yw.mjs';
import { jsxs, jsx } from 'react/jsx-runtime';
import { useState, useEffect } from 'react';
import { a as api, m as money, f as formatFecha } from '../chunks/client_BCJq0dwX.mjs';
export { renderers } from '../renderers.mjs';

function ReportesApp() {
  const [tab, setTab] = useState("balanza");
  const [toast, setToast] = useState(null);
  const [emp, setEmp] = useState(null);
  const [bDesde, setBDesde] = useState((/* @__PURE__ */ new Date()).toISOString().slice(0, 7) + "-01");
  const [bHasta, setBHasta] = useState((/* @__PURE__ */ new Date()).toISOString().slice(0, 10));
  const [balanza, setBalanza] = useState([]);
  const [ldDesde, setLdDesde] = useState((/* @__PURE__ */ new Date()).toISOString().slice(0, 7) + "-01");
  const [ldHasta, setLdHasta] = useState((/* @__PURE__ */ new Date()).toISOString().slice(0, 10));
  const [diario, setDiario] = useState([]);
  const [lmDesde, setLmDesde] = useState("2000-01-01");
  const [lmHasta, setLmHasta] = useState((/* @__PURE__ */ new Date()).toISOString().slice(0, 10));
  const [lmCuenta, setLmCuenta] = useState("");
  const [mayor, setMayor] = useState([]);
  const [cuentas, setCuentas] = useState([]);
  const [bgHasta, setBgHasta] = useState((/* @__PURE__ */ new Date()).toISOString().slice(0, 10));
  const [balance, setBalance] = useState(null);
  const [erDesde, setErDesde] = useState((/* @__PURE__ */ new Date()).toISOString().slice(0, 7) + "-01");
  const [erHasta, setErHasta] = useState((/* @__PURE__ */ new Date()).toISOString().slice(0, 10));
  const [resultados, setResultados] = useState(null);
  useEffect(() => {
    (async () => {
      try {
        setEmp(await api("/api/empresa"));
        setCuentas(await api("/api/cuentas"));
        await cargarBalanza();
      } catch (err) {
        if (err.message?.includes("No autorizado")) window.location.href = "/login";
      }
    })();
  }, []);
  function mostrarToast(msg, type = "ok") {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  }
  async function cargarBalanza() {
    try {
      const r = await api(`/api/reportes/balanza?desde=${bDesde}&hasta=${bHasta}`);
      setBalanza(r.filas);
    } catch (err) {
      mostrarToast(err.message, "error");
    }
  }
  async function cargarDiario() {
    try {
      const r = await api(`/api/reportes/libro-diario?desde=${ldDesde}&hasta=${ldHasta}`);
      setDiario(r.asientos);
    } catch (err) {
      mostrarToast(err.message, "error");
    }
  }
  async function cargarMayor() {
    try {
      const q = new URLSearchParams({ desde: lmDesde, hasta: lmHasta });
      if (lmCuenta) q.set("cuenta", lmCuenta);
      const r = await api(`/api/reportes/libro-mayor?${q.toString()}`);
      setMayor(r.filas);
    } catch (err) {
      mostrarToast(err.message, "error");
    }
  }
  async function cargarBalanceGeneral() {
    try {
      setBalance(await api(`/api/reportes/balance-general?hasta=${bgHasta}`));
    } catch (err) {
      mostrarToast(err.message, "error");
    }
  }
  async function cargarResultados() {
    try {
      setResultados(await api(`/api/reportes/estado-resultados?desde=${erDesde}&hasta=${erHasta}`));
    } catch (err) {
      mostrarToast(err.message, "error");
    }
  }
  const tabs = [
    ["balanza", "Balanza de Comprobación"],
    ["diario", "Libro Diario"],
    ["mayor", "Libro Mayor"],
    ["balance", "Balance General"],
    ["resultados", "Estado de Resultados"]
  ];
  const totDebe = balanza.reduce((s, f) => s + f.debe, 0);
  const totHaber = balanza.reduce((s, f) => s + f.haber, 0);
  const totSalDeb = balanza.reduce((s, f) => s + f.saldo_deudor, 0);
  const totSalAcre = balanza.reduce((s, f) => s + f.saldo_acreedor, 0);
  return /* @__PURE__ */ jsxs("div", { children: [
    toast && /* @__PURE__ */ jsx("div", { class: `toast ${toast.type}`, children: toast.msg }),
    /* @__PURE__ */ jsxs("div", { class: "section-title", children: [
      /* @__PURE__ */ jsx("h1", { children: "Reportes Contables" }),
      emp?.nombre && /* @__PURE__ */ jsxs("span", { class: "muted", children: [
        emp.nombre,
        " · RUC ",
        emp.ruc
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { class: "actions", style: { marginBottom: "1.2rem", flexWrap: "wrap" }, children: tabs.map(([k, v]) => /* @__PURE__ */ jsx("button", { class: `btn ${tab === k ? "" : "btn-outline"}`, onClick: () => setTab(k), children: v }, k)) }),
    tab === "balanza" && /* @__PURE__ */ jsxs("div", { class: "card", children: [
      /* @__PURE__ */ jsxs("div", { class: "row", style: { marginBottom: "1rem" }, children: [
        /* @__PURE__ */ jsxs("div", { style: { minWidth: "160px" }, children: [
          /* @__PURE__ */ jsx("label", { class: "label", children: "Desde" }),
          /* @__PURE__ */ jsx("input", { type: "date", value: bDesde, onChange: (e) => setBDesde(e.target.value) })
        ] }),
        /* @__PURE__ */ jsxs("div", { style: { minWidth: "160px" }, children: [
          /* @__PURE__ */ jsx("label", { class: "label", children: "Hasta" }),
          /* @__PURE__ */ jsx("input", { type: "date", value: bHasta, onChange: (e) => setBHasta(e.target.value) })
        ] }),
        /* @__PURE__ */ jsx("button", { class: "btn btn-accent", onClick: cargarBalanza, children: "Generar" })
      ] }),
      /* @__PURE__ */ jsx("p", { class: "muted", style: { marginBottom: ".8rem" }, children: "Disposición Técnica 03-2007 cuarto: saldos del mes anterior, movimientos debe/haber y nuevo saldo del mes que se cierra." }),
      /* @__PURE__ */ jsxs("table", { children: [
        /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsx("th", { children: "Cuenta" }),
          /* @__PURE__ */ jsx("th", { class: "num", children: "Saldo Anterior (Deudor)" }),
          /* @__PURE__ */ jsx("th", { class: "num", children: "Saldo Anterior (Acreedor)" }),
          /* @__PURE__ */ jsx("th", { class: "num", children: "Debe" }),
          /* @__PURE__ */ jsx("th", { class: "num", children: "Haber" }),
          /* @__PURE__ */ jsx("th", { class: "num", children: "Nuevo Saldo Deudor" }),
          /* @__PURE__ */ jsx("th", { class: "num", children: "Nuevo Saldo Acreedor" })
        ] }) }),
        /* @__PURE__ */ jsx("tbody", { children: balanza.map((f) => /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsxs("td", { class: "badge", children: [
            f.codigo,
            " · ",
            f.nombre
          ] }),
          /* @__PURE__ */ jsx("td", { class: "num", children: money(f.anterior_deudor) }),
          /* @__PURE__ */ jsx("td", { class: "num", children: money(f.anterior_acreedor) }),
          /* @__PURE__ */ jsx("td", { class: "num", children: money(f.debe) }),
          /* @__PURE__ */ jsx("td", { class: "num", children: money(f.haber) }),
          /* @__PURE__ */ jsx("td", { class: "num", children: money(f.saldo_deudor) }),
          /* @__PURE__ */ jsx("td", { class: "num", children: money(f.saldo_acreedor) })
        ] }, f.codigo)) }),
        /* @__PURE__ */ jsx("tfoot", { children: /* @__PURE__ */ jsxs("tr", { style: { fontWeight: 700, borderTop: "2px solid #000" }, children: [
          /* @__PURE__ */ jsx("td", { children: "TOTALES" }),
          /* @__PURE__ */ jsx("td", { class: "num" }),
          /* @__PURE__ */ jsx("td", { class: "num" }),
          /* @__PURE__ */ jsx("td", { class: "num", children: money(totDebe) }),
          /* @__PURE__ */ jsx("td", { class: "num", children: money(totHaber) }),
          /* @__PURE__ */ jsx("td", { class: "num", children: money(totSalDeb) }),
          /* @__PURE__ */ jsx("td", { class: "num", children: money(totSalAcre) })
        ] }) })
      ] })
    ] }),
    tab === "diario" && /* @__PURE__ */ jsxs("div", { class: "card", children: [
      /* @__PURE__ */ jsxs("div", { class: "row", style: { marginBottom: "1rem" }, children: [
        /* @__PURE__ */ jsxs("div", { style: { minWidth: "160px" }, children: [
          /* @__PURE__ */ jsx("label", { class: "label", children: "Desde" }),
          /* @__PURE__ */ jsx("input", { type: "date", value: ldDesde, onChange: (e) => setLdDesde(e.target.value) })
        ] }),
        /* @__PURE__ */ jsxs("div", { style: { minWidth: "160px" }, children: [
          /* @__PURE__ */ jsx("label", { class: "label", children: "Hasta" }),
          /* @__PURE__ */ jsx("input", { type: "date", value: ldHasta, onChange: (e) => setLdHasta(e.target.value) })
        ] }),
        /* @__PURE__ */ jsx("button", { class: "btn btn-accent", onClick: cargarDiario, children: "Generar" })
      ] }),
      /* @__PURE__ */ jsx("p", { class: "muted", style: { marginBottom: ".8rem" }, children: "Libro Diario cronológico, anotaciones en córdobas e idioma castellano (Arto. 29 y 1153 Código de Comercio)." }),
      /* @__PURE__ */ jsxs("table", { children: [
        /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsx("th", { children: "Fecha" }),
          /* @__PURE__ */ jsx("th", { children: "Comprob." }),
          /* @__PURE__ */ jsx("th", { children: "Concepto" }),
          /* @__PURE__ */ jsx("th", { children: "Cuenta" }),
          /* @__PURE__ */ jsx("th", { class: "num", children: "Debe" }),
          /* @__PURE__ */ jsx("th", { class: "num", children: "Haber" }),
          /* @__PURE__ */ jsx("th", {})
        ] }) }),
        /* @__PURE__ */ jsx("tbody", { children: diario.map((r, i) => /* @__PURE__ */ jsxs("tr", { style: r.anulado ? { opacity: 0.5 } : {}, children: [
          /* @__PURE__ */ jsx("td", { children: formatFecha(r.fecha) }),
          /* @__PURE__ */ jsx("td", { class: "badge", children: r.asiento_numero }),
          /* @__PURE__ */ jsx("td", { children: r.concepto }),
          /* @__PURE__ */ jsxs("td", { children: [
            r.codigo,
            " · ",
            r.cuenta_nombre
          ] }),
          /* @__PURE__ */ jsx("td", { class: "num", children: money(r.debe) }),
          /* @__PURE__ */ jsx("td", { class: "num", children: money(r.haber) }),
          /* @__PURE__ */ jsx("td", { children: r.anulado ? /* @__PURE__ */ jsx("span", { class: "tag tag-danger", children: "anulado" }) : r.origen !== "manual" ? /* @__PURE__ */ jsx("span", { class: "tag tag-info", children: r.origen }) : "" })
        ] }, i)) })
      ] })
    ] }),
    tab === "mayor" && /* @__PURE__ */ jsxs("div", { class: "card", children: [
      /* @__PURE__ */ jsxs("div", { class: "row", style: { marginBottom: "1rem" }, children: [
        /* @__PURE__ */ jsxs("div", { style: { minWidth: "220px" }, children: [
          /* @__PURE__ */ jsx("label", { class: "label", children: "Cuenta" }),
          /* @__PURE__ */ jsxs("select", { value: lmCuenta, onChange: (e) => setLmCuenta(e.target.value), children: [
            /* @__PURE__ */ jsx("option", { value: "", children: "Todas las cuentas" }),
            cuentas.map((c) => /* @__PURE__ */ jsxs("option", { value: c.id, children: [
              c.codigo,
              " · ",
              c.nombre
            ] }, c.id))
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { style: { minWidth: "150px" }, children: [
          /* @__PURE__ */ jsx("label", { class: "label", children: "Desde" }),
          /* @__PURE__ */ jsx("input", { type: "date", value: lmDesde, onChange: (e) => setLmDesde(e.target.value) })
        ] }),
        /* @__PURE__ */ jsxs("div", { style: { minWidth: "150px" }, children: [
          /* @__PURE__ */ jsx("label", { class: "label", children: "Hasta" }),
          /* @__PURE__ */ jsx("input", { type: "date", value: lmHasta, onChange: (e) => setLmHasta(e.target.value) })
        ] }),
        /* @__PURE__ */ jsx("button", { class: "btn btn-accent", onClick: cargarMayor, children: "Generar" })
      ] }),
      /* @__PURE__ */ jsxs("table", { children: [
        /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsx("th", { children: "Cuenta" }),
          /* @__PURE__ */ jsx("th", { children: "Fecha" }),
          /* @__PURE__ */ jsx("th", { children: "Comprob." }),
          /* @__PURE__ */ jsx("th", { children: "Concepto" }),
          /* @__PURE__ */ jsx("th", { class: "num", children: "Debe" }),
          /* @__PURE__ */ jsx("th", { class: "num", children: "Haber" })
        ] }) }),
        /* @__PURE__ */ jsx("tbody", { children: mayor.map((r, i) => /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsxs("td", { class: "badge", children: [
            r.codigo,
            " · ",
            r.cuenta_nombre
          ] }),
          /* @__PURE__ */ jsx("td", { children: formatFecha(r.fecha) }),
          /* @__PURE__ */ jsx("td", { children: r.asiento_numero }),
          /* @__PURE__ */ jsx("td", { children: r.concepto }),
          /* @__PURE__ */ jsx("td", { class: "num", children: money(r.debe) }),
          /* @__PURE__ */ jsx("td", { class: "num", children: money(r.haber) })
        ] }, i)) })
      ] })
    ] }),
    tab === "balance" && /* @__PURE__ */ jsxs("div", { class: "card", children: [
      /* @__PURE__ */ jsxs("div", { class: "row", style: { marginBottom: "1rem" }, children: [
        /* @__PURE__ */ jsxs("div", { style: { minWidth: "160px" }, children: [
          /* @__PURE__ */ jsx("label", { class: "label", children: "Al corte de" }),
          /* @__PURE__ */ jsx("input", { type: "date", value: bgHasta, onChange: (e) => setBgHasta(e.target.value) })
        ] }),
        /* @__PURE__ */ jsx("button", { class: "btn btn-accent", onClick: cargarBalanceGeneral, children: "Generar" })
      ] }),
      balance && /* @__PURE__ */ jsx("div", { class: "grid grid-2", children: /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsxs("h2", { children: [
          "Balance General al ",
          formatFecha(bgHasta)
        ] }),
        /* @__PURE__ */ jsx("h3", { style: { fontSize: ".95rem", marginTop: ".6rem", color: "var(--primary)" }, children: "Activos" }),
        /* @__PURE__ */ jsx("table", { children: /* @__PURE__ */ jsxs("tbody", { children: [
          balance.activos.map((a) => /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsxs("td", { children: [
              a.codigo,
              " · ",
              a.nombre
            ] }),
            /* @__PURE__ */ jsx("td", { class: "num", children: money(a.saldo) })
          ] }, a.codigo)),
          /* @__PURE__ */ jsxs("tr", { style: { fontWeight: 700, borderTop: "2px solid #000" }, children: [
            /* @__PURE__ */ jsx("td", { children: "Total Activos" }),
            /* @__PURE__ */ jsx("td", { class: "num", children: money(balance.totalActivos) })
          ] })
        ] }) }),
        /* @__PURE__ */ jsx("h3", { style: { fontSize: ".95rem", marginTop: "1rem", color: "var(--primary)" }, children: "Pasivos" }),
        /* @__PURE__ */ jsx("table", { children: /* @__PURE__ */ jsxs("tbody", { children: [
          balance.pasivos.map((p) => /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsxs("td", { children: [
              p.codigo,
              " · ",
              p.nombre
            ] }),
            /* @__PURE__ */ jsx("td", { class: "num", children: money(p.saldo) })
          ] }, p.codigo)),
          /* @__PURE__ */ jsxs("tr", { style: { fontWeight: 700, borderTop: "2px solid #000" }, children: [
            /* @__PURE__ */ jsx("td", { children: "Total Pasivos" }),
            /* @__PURE__ */ jsx("td", { class: "num", children: money(balance.totalPasivos) })
          ] })
        ] }) }),
        /* @__PURE__ */ jsx("h3", { style: { fontSize: ".95rem", marginTop: "1rem", color: "var(--primary)" }, children: "Capital" }),
        /* @__PURE__ */ jsx("table", { children: /* @__PURE__ */ jsxs("tbody", { children: [
          balance.capital.map((c) => /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsxs("td", { children: [
              c.codigo,
              " · ",
              c.nombre
            ] }),
            /* @__PURE__ */ jsx("td", { class: "num", children: money(c.saldo) })
          ] }, c.codigo)),
          /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("td", { children: "Resultado del ejercicio" }),
            /* @__PURE__ */ jsx("td", { class: "num", children: money(balance.resultado_del_ejercicio) })
          ] }),
          /* @__PURE__ */ jsxs("tr", { style: { fontWeight: 700, borderTop: "2px solid #000" }, children: [
            /* @__PURE__ */ jsx("td", { children: "Total Pasivo + Capital" }),
            /* @__PURE__ */ jsx("td", { class: "num", children: money(balance.totalPasivoCapital) })
          ] }),
          /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("td", { class: "muted", children: "Verificación (A = P + C)" }),
            /* @__PURE__ */ jsx("td", { class: "num", style: Math.abs(balance.totalActivos - balance.totalPasivoCapital) < 9e-3 ? { color: "var(--success)", fontWeight: 700 } : { color: "var(--danger)", fontWeight: 700 }, children: money(balance.totalActivos) })
          ] })
        ] }) })
      ] }) })
    ] }),
    tab === "resultados" && /* @__PURE__ */ jsxs("div", { class: "card", children: [
      /* @__PURE__ */ jsxs("div", { class: "row", style: { marginBottom: "1rem" }, children: [
        /* @__PURE__ */ jsxs("div", { style: { minWidth: "160px" }, children: [
          /* @__PURE__ */ jsx("label", { class: "label", children: "Desde" }),
          /* @__PURE__ */ jsx("input", { type: "date", value: erDesde, onChange: (e) => setErDesde(e.target.value) })
        ] }),
        /* @__PURE__ */ jsxs("div", { style: { minWidth: "160px" }, children: [
          /* @__PURE__ */ jsx("label", { class: "label", children: "Hasta" }),
          /* @__PURE__ */ jsx("input", { type: "date", value: erHasta, onChange: (e) => setErHasta(e.target.value) })
        ] }),
        /* @__PURE__ */ jsx("button", { class: "btn btn-accent", onClick: cargarResultados, children: "Generar" })
      ] }),
      resultados && /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsxs("h2", { children: [
          "Estado de Resultados · ",
          formatFecha(erDesde),
          " al ",
          formatFecha(erHasta)
        ] }),
        /* @__PURE__ */ jsx("h3", { style: { fontSize: ".95rem", marginTop: ".6rem", color: "var(--primary)" }, children: "Ingresos" }),
        /* @__PURE__ */ jsx("table", { children: /* @__PURE__ */ jsxs("tbody", { children: [
          resultados.ingresos.map((i) => /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsxs("td", { children: [
              i.codigo,
              " · ",
              i.nombre
            ] }),
            /* @__PURE__ */ jsx("td", { class: "num", children: money(i.saldo) })
          ] }, i.codigo)),
          /* @__PURE__ */ jsxs("tr", { style: { fontWeight: 700, borderTop: "2px solid #000" }, children: [
            /* @__PURE__ */ jsx("td", { children: "Total Ingresos" }),
            /* @__PURE__ */ jsx("td", { class: "num", children: money(resultados.totalIngresos) })
          ] })
        ] }) }),
        /* @__PURE__ */ jsx("h3", { style: { fontSize: ".95rem", marginTop: "1rem", color: "var(--primary)" }, children: "Costos y Gastos" }),
        /* @__PURE__ */ jsx("table", { children: /* @__PURE__ */ jsxs("tbody", { children: [
          resultados.gastos.map((g) => /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsxs("td", { children: [
              g.codigo,
              " · ",
              g.nombre
            ] }),
            /* @__PURE__ */ jsx("td", { class: "num", children: money(g.saldo) })
          ] }, g.codigo)),
          /* @__PURE__ */ jsxs("tr", { style: { fontWeight: 700, borderTop: "2px solid #000" }, children: [
            /* @__PURE__ */ jsx("td", { children: "Total Costos y Gastos" }),
            /* @__PURE__ */ jsx("td", { class: "num", children: money(resultados.totalEgresos) })
          ] }),
          /* @__PURE__ */ jsxs("tr", { style: { fontWeight: 800, fontSize: "1rem", borderTop: "2px solid #000" }, children: [
            /* @__PURE__ */ jsx("td", { children: "Resultado del Periodo" }),
            /* @__PURE__ */ jsx("td", { class: "num", children: money(resultados.resultado) })
          ] })
        ] }) })
      ] })
    ] })
  ] });
}

const $$Reportes = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Reportes" }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "ReportesApp", ReportesApp, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/components/ReportesApp", "client:component-export": "default" })} ` })}`;
}, "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/pages/reportes.astro", void 0);

const $$file = "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/pages/reportes.astro";
const $$url = "/reportes";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Reportes,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
