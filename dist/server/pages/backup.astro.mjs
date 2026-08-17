import { c as createComponent, d as renderComponent, r as renderTemplate } from '../chunks/astro/server_CIiUis8B.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_SMBnb-yw.mjs';
import { jsxs, jsx } from 'react/jsx-runtime';
import { useState, useEffect } from 'react';
import { a as api } from '../chunks/client_BCJq0dwX.mjs';
export { renderers } from '../renderers.mjs';

function BackupApp() {
  const [log, setLog] = useState([]);
  const [toast, setToast] = useState(null);
  const [cargando, setCargando] = useState(false);
  useEffect(() => {
    (async () => {
      try {
        setLog(await api("/api/backup"));
      } catch (err) {
        if (err.message?.includes("No autorizado")) window.location.href = "/login";
      }
    })();
  }, []);
  function mostrarToast(msg, type = "ok") {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  }
  async function respaldar() {
    setCargando(true);
    try {
      const r = await api("/api/backup", { method: "POST" });
      setLog(await api("/api/backup"));
      mostrarToast(`Respaldo creado: ${r.nombre} (${(r.tamano / 1024).toFixed(1)} KB)`);
    } catch (err) {
      mostrarToast(err.message, "error");
    } finally {
      setCargando(false);
    }
  }
  return /* @__PURE__ */ jsxs("div", { children: [
    toast && /* @__PURE__ */ jsx("div", { class: `toast ${toast.type}`, children: toast.msg }),
    /* @__PURE__ */ jsxs("div", { class: "section-title", children: [
      /* @__PURE__ */ jsx("h1", { children: "Respaldo de Información" }),
      /* @__PURE__ */ jsx("button", { class: "btn btn-accent", onClick: respaldar, disabled: cargando, children: cargando ? "Respaldando…" : "Crear respaldo diario" })
    ] }),
    /* @__PURE__ */ jsxs("div", { class: "card", children: [
      /* @__PURE__ */ jsxs("p", { class: "muted", style: { marginBottom: ".8rem" }, children: [
        "Disposición Técnica 09-2007 num. 1.4 y 03-2007 num. 7: respaldo diario de la información en medios magnéticos para resguardo de las operaciones. Los respaldos se guardan en ",
        /* @__PURE__ */ jsx("code", { children: "data/backups/" }),
        " y pueden copiarse a un medio externo."
      ] }),
      /* @__PURE__ */ jsxs("table", { children: [
        /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsx("th", { children: "Fecha" }),
          /* @__PURE__ */ jsx("th", { children: "Archivo" }),
          /* @__PURE__ */ jsx("th", { children: "Tamaño" })
        ] }) }),
        /* @__PURE__ */ jsx("tbody", { children: log.map((b) => /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsx("td", { children: b.fecha }),
          /* @__PURE__ */ jsx("td", { class: "badge", children: b.ruta }),
          /* @__PURE__ */ jsxs("td", { children: [
            (b.tamano / 1024).toFixed(1),
            " KB"
          ] })
        ] }, b.id)) })
      ] })
    ] })
  ] });
}

const $$Backup = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Respaldo de Informaci\xF3n" }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "BackupApp", BackupApp, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/components/BackupApp", "client:component-export": "default" })} ` })}`;
}, "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/pages/backup.astro", void 0);

const $$file = "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/pages/backup.astro";
const $$url = "/backup";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Backup,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
