import { c as createComponent, d as renderComponent, r as renderTemplate } from '../chunks/astro/server_CIiUis8B.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_SMBnb-yw.mjs';
import { jsxs, jsx } from 'react/jsx-runtime';
import { useState, useEffect } from 'react';
import { a as api } from '../chunks/client_BCJq0dwX.mjs';
export { renderers } from '../renderers.mjs';

function ClientesApp() {
  const [clientes, setClientes] = useState([]);
  const [toast, setToast] = useState(null);
  const [form, setForm] = useState({ nombre: "", ruc: "", cedula: "", direccion: "", telefono: "" });
  useEffect(() => {
    (async () => {
      try {
        setClientes(await api("/api/clientes"));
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
      await api("/api/clientes", { method: "POST", body: form });
      setClientes(await api("/api/clientes"));
      setForm({ nombre: "", ruc: "", cedula: "", direccion: "", telefono: "" });
      mostrarToast("Cliente registrado");
    } catch (err) {
      mostrarToast(err.message, "error");
    }
  }
  async function eliminar(id) {
    if (!confirm("¿Eliminar cliente?")) return;
    try {
      await api("/api/clientes", { method: "DELETE", body: { id } });
      setClientes(await api("/api/clientes"));
      mostrarToast("Cliente eliminado");
    } catch (err) {
      mostrarToast(err.message, "error");
    }
  }
  return /* @__PURE__ */ jsxs("div", { children: [
    toast && /* @__PURE__ */ jsx("div", { class: `toast ${toast.type}`, children: toast.msg }),
    /* @__PURE__ */ jsx("div", { class: "section-title", children: /* @__PURE__ */ jsx("h1", { children: "Clientes" }) }),
    /* @__PURE__ */ jsxs("div", { class: "card", children: [
      /* @__PURE__ */ jsx("h2", { children: "Nuevo cliente" }),
      /* @__PURE__ */ jsxs("form", { onSubmit: guardar, children: [
        /* @__PURE__ */ jsxs("div", { class: "grid grid-3", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Nombre *" }),
            /* @__PURE__ */ jsx("input", { value: form.nombre, onChange: (e) => setForm({ ...form, nombre: e.target.value }), required: true })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "RUC" }),
            /* @__PURE__ */ jsx("input", { value: form.ruc, onChange: (e) => setForm({ ...form, ruc: e.target.value }) })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Cédula" }),
            /* @__PURE__ */ jsx("input", { value: form.cedula, onChange: (e) => setForm({ ...form, cedula: e.target.value }) })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Dirección" }),
            /* @__PURE__ */ jsx("input", { value: form.direccion, onChange: (e) => setForm({ ...form, direccion: e.target.value }) })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Teléfono" }),
            /* @__PURE__ */ jsx("input", { value: form.telefono, onChange: (e) => setForm({ ...form, telefono: e.target.value }) })
          ] })
        ] }),
        /* @__PURE__ */ jsx("button", { class: "btn btn-accent", style: { marginTop: ".9rem" }, children: "Registrar" })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { class: "card", children: /* @__PURE__ */ jsxs("table", { children: [
      /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
        /* @__PURE__ */ jsx("th", { children: "Nombre" }),
        /* @__PURE__ */ jsx("th", { children: "RUC" }),
        /* @__PURE__ */ jsx("th", { children: "Cédula" }),
        /* @__PURE__ */ jsx("th", { children: "Dirección" }),
        /* @__PURE__ */ jsx("th", { children: "Teléfono" }),
        /* @__PURE__ */ jsx("th", {})
      ] }) }),
      /* @__PURE__ */ jsx("tbody", { children: clientes.map((c) => /* @__PURE__ */ jsxs("tr", { children: [
        /* @__PURE__ */ jsx("td", { class: "badge", children: c.nombre }),
        /* @__PURE__ */ jsx("td", { children: c.ruc || "—" }),
        /* @__PURE__ */ jsx("td", { children: c.cedula || "—" }),
        /* @__PURE__ */ jsx("td", { children: c.direccion || "—" }),
        /* @__PURE__ */ jsx("td", { children: c.telefono || "—" }),
        /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("button", { class: "btn btn-danger btn-sm", onClick: () => eliminar(c.id), children: "Eliminar" }) })
      ] }, c.id)) })
    ] }) })
  ] });
}

const $$Clientes = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Clientes" }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "ClientesApp", ClientesApp, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/components/ClientesApp", "client:component-export": "default" })} ` })}`;
}, "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/pages/clientes.astro", void 0);

const $$file = "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/pages/clientes.astro";
const $$url = "/clientes";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Clientes,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
