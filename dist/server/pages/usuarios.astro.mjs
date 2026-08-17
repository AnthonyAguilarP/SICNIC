import { c as createComponent, d as renderComponent, r as renderTemplate } from '../chunks/astro/server_CIiUis8B.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_SMBnb-yw.mjs';
import { jsxs, jsx, Fragment } from 'react/jsx-runtime';
import { useState, useEffect } from 'react';
import { a as api } from '../chunks/client_BCJq0dwX.mjs';
export { renderers } from '../renderers.mjs';

function UsuariosApp() {
  const [usuarios, setUsuarios] = useState([]);
  const [modulos, setModulos] = useState([]);
  const [adminOnly, setAdminOnly] = useState([]);
  const [toast, setToast] = useState(null);
  const [form, setForm] = useState({ usuario: "", clave: "", nombre_completo: "", rol: "usuario", activo: true });
  const [permId, setPermId] = useState(null);
  const [permForm, setPermForm] = useState({});
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({ nombre_completo: "", rol: "usuario", clave: "", activo: true });
  const [cargando, setCargando] = useState(false);
  useEffect(() => {
    (async () => {
      try {
        const [u, m] = await Promise.all([api("/api/usuarios"), api("/api/usuarios/modulos")]);
        setUsuarios(u);
        setModulos(m.modulos);
        setAdminOnly(m.adminOnly);
      } catch (err) {
        if (err.message?.includes("No autorizado") || err.message?.includes("Solo administradores")) window.location.href = "/";
        else setToast({ msg: err.message, type: "error" });
      }
    })();
  }, []);
  function mostrarToast(msg, type = "ok") {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  }
  async function recargar() {
    setUsuarios(await api("/api/usuarios"));
  }
  async function crear(e) {
    e.preventDefault();
    setCargando(true);
    try {
      await api("/api/usuarios", { method: "POST", body: form });
      await recargar();
      setForm({ usuario: "", clave: "", nombre_completo: "", rol: "usuario", activo: true });
      mostrarToast("Usuario creado");
    } catch (err) {
      mostrarToast(err.message, "error");
    } finally {
      setCargando(false);
    }
  }
  function abrirPermisos(u) {
    if (permId === u.id) {
      setPermId(null);
      return;
    }
    setPermId(u.id);
    setPermForm({ ...u.permisos });
  }
  async function guardarPermisos() {
    if (permId == null) return;
    try {
      await api("/api/usuarios/permisos", { method: "PUT", body: { id: permId, permisos: permForm } });
      await recargar();
      setPermId(null);
      mostrarToast("Permisos guardados");
    } catch (err) {
      mostrarToast(err.message, "error");
    }
  }
  function abrirEditar(u) {
    if (editId === u.id) {
      setEditId(null);
      return;
    }
    setEditId(u.id);
    setEditForm({ nombre_completo: u.nombre_completo, rol: u.rol, clave: "", activo: !!u.activo });
  }
  async function guardarEdicion() {
    if (editId == null) return;
    try {
      await api("/api/usuarios", { method: "PUT", body: { id: editId, ...editForm } });
      await recargar();
      setEditId(null);
      mostrarToast("Usuario actualizado");
    } catch (err) {
      mostrarToast(err.message, "error");
    }
  }
  async function activarDesactivar(u) {
    try {
      await api("/api/usuarios", { method: "PUT", body: { id: u.id, activo: !u.activo } });
      await recargar();
      mostrarToast(u.activo ? "Usuario desactivado" : "Usuario activado");
    } catch (err) {
      mostrarToast(err.message, "error");
    }
  }
  async function eliminar(u) {
    if (!confirm(`¿Eliminar al usuario "${u.usuario}"? Se conservará su cuenta de forma definitiva.`)) return;
    try {
      await api("/api/usuarios", { method: "DELETE", body: { id: u.id } });
      await recargar();
      mostrarToast("Usuario eliminado");
    } catch (err) {
      mostrarToast(err.message, "error");
    }
  }
  return /* @__PURE__ */ jsxs("div", { children: [
    toast && /* @__PURE__ */ jsx("div", { class: `toast ${toast.type}`, children: toast.msg }),
    /* @__PURE__ */ jsxs("div", { class: "section-title", children: [
      /* @__PURE__ */ jsx("h1", { children: "Usuarios y Permisos" }),
      /* @__PURE__ */ jsx("span", { class: "muted", children: "Controle quién accede al sistema y a qué módulos" })
    ] }),
    /* @__PURE__ */ jsxs("div", { class: "card", children: [
      /* @__PURE__ */ jsx("h2", { children: "Nuevo usuario" }),
      /* @__PURE__ */ jsxs("form", { onSubmit: crear, children: [
        /* @__PURE__ */ jsxs("div", { class: "grid grid-3", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Usuario *" }),
            /* @__PURE__ */ jsx("input", { value: form.usuario, onChange: (e) => setForm({ ...form, usuario: e.target.value }), required: true })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Clave *" }),
            /* @__PURE__ */ jsx("input", { type: "password", value: form.clave, onChange: (e) => setForm({ ...form, clave: e.target.value }), required: true })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Nombre completo *" }),
            /* @__PURE__ */ jsx("input", { value: form.nombre_completo, onChange: (e) => setForm({ ...form, nombre_completo: e.target.value }), required: true })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Rol" }),
            /* @__PURE__ */ jsxs("select", { value: form.rol, onChange: (e) => setForm({ ...form, rol: e.target.value }), children: [
              /* @__PURE__ */ jsx("option", { value: "usuario", children: "Usuario (permisos limitados)" }),
              /* @__PURE__ */ jsx("option", { value: "admin", children: "Administrador (acceso total)" })
            ] })
          ] }),
          /* @__PURE__ */ jsx("div", { style: { display: "flex", alignItems: "flex-end", gap: ".5rem", paddingBottom: ".5rem" }, children: /* @__PURE__ */ jsxs("label", { style: { display: "flex", alignItems: "center", gap: ".4rem", fontSize: ".85rem" }, children: [
            /* @__PURE__ */ jsx("input", { type: "checkbox", checked: form.activo, onChange: (e) => setForm({ ...form, activo: e.target.checked }), style: { width: "auto" } }),
            "Activo"
          ] }) })
        ] }),
        /* @__PURE__ */ jsx("button", { class: "btn btn-accent", style: { marginTop: ".9rem" }, disabled: cargando, children: cargando ? "Creando…" : "Crear usuario" })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { class: "card", children: /* @__PURE__ */ jsxs("table", { children: [
      /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
        /* @__PURE__ */ jsx("th", { children: "Usuario" }),
        /* @__PURE__ */ jsx("th", { children: "Nombre" }),
        /* @__PURE__ */ jsx("th", { children: "Rol" }),
        /* @__PURE__ */ jsx("th", { children: "Estado" }),
        /* @__PURE__ */ jsx("th", { children: "Permisos" }),
        /* @__PURE__ */ jsx("th", {})
      ] }) }),
      /* @__PURE__ */ jsx("tbody", { children: usuarios.map((u) => /* @__PURE__ */ jsxs(Fragment2, { children: [
        /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsx("td", { class: "badge", children: u.usuario }),
          /* @__PURE__ */ jsx("td", { children: u.nombre_completo }),
          /* @__PURE__ */ jsx("td", { children: u.rol === "admin" ? /* @__PURE__ */ jsx("span", { class: "tag tag-info", children: "Administrador" }) : /* @__PURE__ */ jsx("span", { class: "tag tag-warn", children: "Usuario" }) }),
          /* @__PURE__ */ jsx("td", { children: u.activo ? /* @__PURE__ */ jsx("span", { class: "tag tag-ok", children: "Activo" }) : /* @__PURE__ */ jsx("span", { class: "tag tag-danger", children: "Desactivado" }) }),
          /* @__PURE__ */ jsx("td", { children: u.rol === "admin" ? "Acceso total" : `${Object.values(u.permisos).filter(Boolean).length}/${modulos.length}` }),
          /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsxs("div", { class: "actions", children: [
            /* @__PURE__ */ jsx("button", { class: "btn btn-outline btn-sm", onClick: () => abrirPermisos(u), children: permId === u.id ? "Cerrar" : "Permisos" }),
            /* @__PURE__ */ jsx("button", { class: "btn btn-outline btn-sm", onClick: () => abrirEditar(u), children: editId === u.id ? "Cerrar" : "Editar" }),
            /* @__PURE__ */ jsx("button", { class: "btn btn-sm", onClick: () => activarDesactivar(u), children: u.activo ? "Desactivar" : "Activar" }),
            /* @__PURE__ */ jsx("button", { class: "btn btn-danger btn-sm", onClick: () => eliminar(u), children: "Eliminar" })
          ] }) })
        ] }),
        permId === u.id && /* @__PURE__ */ jsx("tr", { style: { background: "#f8fafc" }, children: /* @__PURE__ */ jsxs("td", { colSpan: 6, children: [
          /* @__PURE__ */ jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: ".6rem" }, children: [
            /* @__PURE__ */ jsxs("strong", { children: [
              "Permisos de ",
              u.nombre_completo
            ] }),
            u.rol === "admin" && /* @__PURE__ */ jsx("span", { class: "muted", children: "El administrador siempre tiene acceso total." })
          ] }),
          u.rol === "admin" ? /* @__PURE__ */ jsx("p", { class: "muted", children: "Marque los módulos o guárdelo: al seleccionar rol Administrador se ignora esta lista." }) : /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsx("div", { class: "perm-grid", children: modulos.map((m) => {
              const soloAdmin = adminOnly.includes(m.clave);
              return /* @__PURE__ */ jsxs("label", { class: `perm-item${soloAdmin ? " locked" : ""}`, children: [
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: !!permForm[m.clave] && !soloAdmin,
                    disabled: soloAdmin,
                    onChange: (e) => setPermForm({ ...permForm, [m.clave]: e.target.checked }),
                    style: { width: "auto" }
                  }
                ),
                /* @__PURE__ */ jsx("span", { children: m.etiqueta }),
                soloAdmin && /* @__PURE__ */ jsx("span", { class: "tag tag-warn", children: "solo admin" })
              ] }, m.clave);
            }) }),
            /* @__PURE__ */ jsx("div", { class: "actions", style: { marginTop: ".8rem" }, children: /* @__PURE__ */ jsx("button", { class: "btn btn-accent btn-sm", onClick: guardarPermisos, children: "Guardar permisos" }) })
          ] })
        ] }) }),
        editId === u.id && /* @__PURE__ */ jsx("tr", { style: { background: "#f8fafc" }, children: /* @__PURE__ */ jsxs("td", { colSpan: 6, children: [
          /* @__PURE__ */ jsxs("div", { class: "grid grid-4", style: { gap: ".7rem" }, children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { class: "label", children: "Nombre completo" }),
              /* @__PURE__ */ jsx("input", { value: editForm.nombre_completo, onChange: (e) => setEditForm({ ...editForm, nombre_completo: e.target.value }) })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { class: "label", children: "Rol" }),
              /* @__PURE__ */ jsxs("select", { value: editForm.rol, onChange: (e) => setEditForm({ ...editForm, rol: e.target.value }), children: [
                /* @__PURE__ */ jsx("option", { value: "usuario", children: "Usuario" }),
                /* @__PURE__ */ jsx("option", { value: "admin", children: "Administrador" })
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { class: "label", children: "Nueva clave (opcional)" }),
              /* @__PURE__ */ jsx("input", { type: "password", value: editForm.clave, placeholder: "••••••", onChange: (e) => setEditForm({ ...editForm, clave: e.target.value }) })
            ] }),
            /* @__PURE__ */ jsx("div", { style: { display: "flex", alignItems: "flex-end", gap: ".6rem", paddingBottom: ".4rem" }, children: /* @__PURE__ */ jsxs("label", { style: { display: "flex", alignItems: "center", gap: ".4rem", fontSize: ".85rem" }, children: [
              /* @__PURE__ */ jsx("input", { type: "checkbox", checked: editForm.activo, onChange: (e) => setEditForm({ ...editForm, activo: e.target.checked }), style: { width: "auto" } }),
              "Activo"
            ] }) })
          ] }),
          /* @__PURE__ */ jsx("div", { class: "actions", style: { marginTop: ".6rem" }, children: /* @__PURE__ */ jsx("button", { class: "btn btn-accent btn-sm", onClick: guardarEdicion, children: "Guardar cambios" }) })
        ] }) })
      ] }, u.id)) })
    ] }) })
  ] });
}
function Fragment2(props) {
  return /* @__PURE__ */ jsx(Fragment, { children: props.children });
}

const $$Usuarios = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Usuarios y Permisos" }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "UsuariosApp", UsuariosApp, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/components/UsuariosApp", "client:component-export": "default" })} ` })}`;
}, "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/pages/usuarios.astro", void 0);

const $$file = "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/pages/usuarios.astro";
const $$url = "/usuarios";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Usuarios,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
