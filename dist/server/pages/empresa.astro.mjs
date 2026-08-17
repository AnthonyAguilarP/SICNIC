import { c as createComponent, d as renderComponent, r as renderTemplate } from '../chunks/astro/server_CIiUis8B.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_SMBnb-yw.mjs';
import { jsxs, jsx } from 'react/jsx-runtime';
import { useState, useEffect } from 'react';
import { a as api } from '../chunks/client_BCJq0dwX.mjs';
export { renderers } from '../renderers.mjs';

function EmpresaApp() {
  const [emp, setEmp] = useState(null);
  const [toast, setToast] = useState(null);
  const [form, setForm] = useState({});
  useEffect(() => {
    (async () => {
      try {
        const e = await api("/api/empresa");
        setEmp(e);
        setForm({ ...e });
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
      await api("/api/empresa", { method: "PUT", body: form });
      mostrarToast("Datos de la empresa actualizados");
    } catch (err) {
      mostrarToast(err.message, "error");
    }
  }
  return /* @__PURE__ */ jsxs("div", { children: [
    toast && /* @__PURE__ */ jsx("div", { class: `toast ${toast.type}`, children: toast.msg }),
    /* @__PURE__ */ jsxs("div", { class: "section-title", children: [
      /* @__PURE__ */ jsx("h1", { children: "Datos de la Empresa" }),
      /* @__PURE__ */ jsx("span", { class: "muted", children: "Requisitos: nombre, RUC, ubicación, teléfono, nombre comercial (09-2007 num. 1.8)" })
    ] }),
    emp && /* @__PURE__ */ jsxs("form", { onSubmit: guardar, children: [
      /* @__PURE__ */ jsxs("div", { class: "card", children: [
        /* @__PURE__ */ jsx("h2", { children: "Identificación" }),
        /* @__PURE__ */ jsxs("div", { class: "grid grid-2", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Nombre completo (razón social)" }),
            /* @__PURE__ */ jsx("input", { value: form.nombre, onChange: (e) => setForm({ ...form, nombre: e.target.value }), required: true })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Nombre comercial" }),
            /* @__PURE__ */ jsx("input", { value: form.nombre_comercial, onChange: (e) => setForm({ ...form, nombre_comercial: e.target.value }) })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "RUC" }),
            /* @__PURE__ */ jsx("input", { value: form.ruc, onChange: (e) => setForm({ ...form, ruc: e.target.value }), required: true })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "№ de autorización DGI (sistema de facturación)" }),
            /* @__PURE__ */ jsx("input", { value: form.numero_autorizacion, onChange: (e) => setForm({ ...form, numero_autorizacion: e.target.value }), placeholder: "Ej.: A-284-07" })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Teléfono" }),
            /* @__PURE__ */ jsx("input", { value: form.telefono, onChange: (e) => setForm({ ...form, telefono: e.target.value }) })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Dirección (ubicación del negocio)" }),
            /* @__PURE__ */ jsx("input", { value: form.direccion, onChange: (e) => setForm({ ...form, direccion: e.target.value }) })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Municipio" }),
            /* @__PURE__ */ jsx("input", { value: form.municipio, onChange: (e) => setForm({ ...form, municipio: e.target.value }) })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Departamento" }),
            /* @__PURE__ */ jsx("input", { value: form.departamento, onChange: (e) => setForm({ ...form, departamento: e.target.value }) })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "% de IVA (Ley de Equidad Fiscal)" }),
            /* @__PURE__ */ jsx("input", { type: "number", min: "0", step: "any", value: form.iva_porcentaje, onChange: (e) => setForm({ ...form, iva_porcentaje: Number(e.target.value) }) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { class: "card", children: [
        /* @__PURE__ */ jsx("h2", { children: "Solicitud de autorización (referencia)" }),
        /* @__PURE__ */ jsx("p", { class: "muted", style: { marginBottom: ".6rem" }, children: "Datos del sistema requeridos en la Disposición Técnica 09-2007 y 03-2007 (num. 1.2 / 1.3 / 1.5 / 1.7):" }),
        /* @__PURE__ */ jsxs("ul", { style: { marginLeft: "1.2rem", color: "var(--muted)", fontSize: ".88rem", lineHeight: 1.9 }, children: [
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("b", { children: "Nombre del sistema:" }),
            " SICNIC — Sistema Contable Nicaraguense"
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("b", { children: "Versión:" }),
            " 1.0.0"
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("b", { children: "Lenguaje de desarrollo:" }),
            " JavaScript (Astro + React) · Base de datos SQLite"
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("b", { children: "Posee programas fuentes:" }),
            " Sí"
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("b", { children: "Módulos integrados:" }),
            " Facturación, Inventario, Ventas, Contabilidad (Diario, Mayor, Balanza), Costos, Cuentas por Cobrar"
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("b", { children: "Fecha de adquisición:" }),
            " fecha de instalación del software"
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("b", { children: "Moneda:" }),
            " córdobas (C$) · ",
            /* @__PURE__ */ jsx("b", { children: "Idioma:" }),
            " castellano"
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("b", { children: "Respaldo diario:" }),
            " módulo de Respaldo en menú (soporte magnético)"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("button", { class: "btn btn-accent", children: "Guardar cambios" })
    ] })
  ] });
}

const $$Empresa = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Datos de la Empresa" }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "EmpresaApp", EmpresaApp, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/components/EmpresaApp", "client:component-export": "default" })} ` })}`;
}, "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/pages/empresa.astro", void 0);

const $$file = "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/pages/empresa.astro";
const $$url = "/empresa";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Empresa,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
