import { c as createComponent, d as renderComponent, r as renderTemplate } from '../chunks/astro/server_CIiUis8B.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_SMBnb-yw.mjs';
import { jsx, jsxs } from 'react/jsx-runtime';
import { useState } from 'react';
import { a as api } from '../chunks/client_BCJq0dwX.mjs';
export { renderers } from '../renderers.mjs';

function LoginApp() {
  const [usuario, setUsuario] = useState("");
  const [clave, setClave] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);
  async function entrar(e) {
    e.preventDefault();
    setCargando(true);
    setError("");
    try {
      await api("/api/auth", { method: "POST", body: { usuario, clave } });
      window.location.href = "/";
    } catch (err) {
      setError(err.message || "Error al iniciar sesión");
    } finally {
      setCargando(false);
    }
  }
  return /* @__PURE__ */ jsx("div", { class: "login-wrap", children: /* @__PURE__ */ jsxs("form", { class: "login-card", onSubmit: entrar, children: [
    /* @__PURE__ */ jsx("h1", { children: "SICNIC" }),
    /* @__PURE__ */ jsx("p", { class: "muted", style: { marginBottom: "1.2rem" }, children: "Sistema Contable Nicaraguense · Facturación Computarizada DGI" }),
    error && /* @__PURE__ */ jsx("div", { class: "toast error", style: { position: "static", marginBottom: "1rem" }, children: error }),
    /* @__PURE__ */ jsxs("div", { style: { marginBottom: ".9rem" }, children: [
      /* @__PURE__ */ jsx("label", { class: "label", children: "Usuario" }),
      /* @__PURE__ */ jsx("input", { value: usuario, onChange: (e) => setUsuario(e.target.value), placeholder: "admin", autoFocus: true, autocomplete: "username" })
    ] }),
    /* @__PURE__ */ jsxs("div", { style: { marginBottom: "1.2rem" }, children: [
      /* @__PURE__ */ jsx("label", { class: "label", children: "Clave" }),
      /* @__PURE__ */ jsx("input", { type: "password", value: clave, onChange: (e) => setClave(e.target.value), placeholder: "••••••", autocomplete: "current-password" })
    ] }),
    /* @__PURE__ */ jsx("button", { class: "btn", type: "submit", style: { width: "100%" }, disabled: cargando, children: cargando ? "Entrando…" : "Entrar al sistema" }),
    /* @__PURE__ */ jsx("p", { class: "footer-note", children: "Acceso controlado conforme Disposición Técnica 09-2007, num. 1.3 y 03-2007 num. 2" })
  ] }) });
}

const $$Login = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Iniciar Sesi\xF3n" }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "LoginApp", LoginApp, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/components/LoginApp", "client:component-export": "default" })} ` })}`;
}, "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/pages/login.astro", void 0);

const $$file = "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/pages/login.astro";
const $$url = "/login";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Login,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
