import { c as createComponent, d as renderComponent, r as renderTemplate } from '../chunks/astro/server_CIiUis8B.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_SMBnb-yw.mjs';
import { jsxs, jsx } from 'react/jsx-runtime';
import { useState, useEffect } from 'react';
import { a as api } from '../chunks/client_BCJq0dwX.mjs';
export { renderers } from '../renderers.mjs';

function CuentasApp() {
  const [cuentas, setCuentas] = useState([]);
  const [toast, setToast] = useState(null);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState({ codigo: "", nombre: "", tipo: "activo", naturaleza: "deudora" });
  useEffect(() => {
    (async () => {
      try {
        setCuentas(await api("/api/cuentas"));
      } catch (err) {
        if (err.message?.includes("No autorizado")) window.location.href = "/login";
      }
    })();
  }, []);
  function mostrarToast(msg, type = "ok") {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  }
  async function guardar(e) {
    e.preventDefault();
    try {
      if (editando) {
        await api("/api/cuentas", { method: "PUT", body: { id: editando.id, ...form } });
        mostrarToast("Cuenta actualizada");
      } else {
        await api("/api/cuentas", { method: "POST", body: form });
        mostrarToast("Cuenta creada");
      }
      setCuentas(await api("/api/cuentas"));
      setEditando(null);
      setForm({ codigo: "", nombre: "", tipo: "activo", naturaleza: "deudora" });
    } catch (err) {
      mostrarToast(err.message, "error");
    }
  }
  function editar(c) {
    setEditando(c);
    setForm({ codigo: c.codigo, nombre: c.nombre, tipo: c.tipo, naturaleza: c.naturaleza });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  const tipos = { activo: "Activo", pasivo: "Pasivo", capital: "Capital", ingreso: "Ingreso", costo: "Costo", gasto: "Gasto" };
  return /* @__PURE__ */ jsxs("div", { children: [
    toast && /* @__PURE__ */ jsx("div", { class: `toast ${toast.type}`, children: toast.msg }),
    /* @__PURE__ */ jsxs("div", { class: "section-title", children: [
      /* @__PURE__ */ jsx("h1", { children: "Catálogo de Cuentas" }),
      /* @__PURE__ */ jsx("span", { class: "muted", children: "Plan de cuentas según PCGA aplicado en Nicaragua" })
    ] }),
    /* @__PURE__ */ jsxs("div", { class: "card", children: [
      /* @__PURE__ */ jsx("h2", { children: editando ? `Editar cuenta ${editando.codigo}` : "Nueva cuenta" }),
      /* @__PURE__ */ jsxs("form", { onSubmit: guardar, children: [
        /* @__PURE__ */ jsxs("div", { class: "grid grid-4", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Código" }),
            /* @__PURE__ */ jsx("input", { value: form.codigo, onChange: (e) => setForm({ ...form, codigo: e.target.value }), placeholder: "1.1.01", required: true })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Nombre" }),
            /* @__PURE__ */ jsx("input", { value: form.nombre, onChange: (e) => setForm({ ...form, nombre: e.target.value }), required: true })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Tipo" }),
            /* @__PURE__ */ jsx("select", { value: form.tipo, onChange: (e) => setForm({ ...form, tipo: e.target.value }), children: Object.entries(tipos).map(([k, v]) => /* @__PURE__ */ jsx("option", { value: k, children: v }, k)) })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Naturaleza" }),
            /* @__PURE__ */ jsxs("select", { value: form.naturaleza, onChange: (e) => setForm({ ...form, naturaleza: e.target.value }), children: [
              /* @__PURE__ */ jsx("option", { value: "deudora", children: "Deudora" }),
              /* @__PURE__ */ jsx("option", { value: "acreedora", children: "Acreedora" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { class: "actions", style: { marginTop: ".9rem" }, children: [
          /* @__PURE__ */ jsx("button", { class: "btn btn-accent", children: editando ? "Guardar cambios" : "Agregar cuenta" }),
          editando && /* @__PURE__ */ jsx("button", { type: "button", class: "btn", onClick: () => {
            setEditando(null);
            setForm({ codigo: "", nombre: "", tipo: "activo", naturaleza: "deudora" });
          }, children: "Cancelar" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { class: "card", children: /* @__PURE__ */ jsxs("table", { children: [
      /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
        /* @__PURE__ */ jsx("th", { children: "Código" }),
        /* @__PURE__ */ jsx("th", { children: "Nombre" }),
        /* @__PURE__ */ jsx("th", { children: "Tipo" }),
        /* @__PURE__ */ jsx("th", { children: "Naturaleza" }),
        /* @__PURE__ */ jsx("th", {})
      ] }) }),
      /* @__PURE__ */ jsx("tbody", { children: cuentas.map((c) => /* @__PURE__ */ jsxs("tr", { children: [
        /* @__PURE__ */ jsx("td", { class: "badge", children: c.codigo }),
        /* @__PURE__ */ jsx("td", { children: c.nombre }),
        /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("span", { class: "tag tag-info", children: tipos[c.tipo] || c.tipo }) }),
        /* @__PURE__ */ jsx("td", { children: c.naturaleza }),
        /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("button", { class: "btn btn-outline btn-sm", onClick: () => editar(c), children: "Editar" }) })
      ] }, c.id)) })
    ] }) })
  ] });
}

const $$Cuentas = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Cat\xE1logo de Cuentas" }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "CuentasApp", CuentasApp, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/components/CuentasApp", "client:component-export": "default" })} ` })}`;
}, "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/pages/cuentas.astro", void 0);

const $$file = "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/pages/cuentas.astro";
const $$url = "/cuentas";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Cuentas,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
