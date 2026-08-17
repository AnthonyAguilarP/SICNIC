import { c as createComponent, d as renderComponent, r as renderTemplate } from '../chunks/astro/server_CIiUis8B.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_SMBnb-yw.mjs';
import { jsxs, jsx } from 'react/jsx-runtime';
import { useState, useEffect } from 'react';
import { a as api, m as money } from '../chunks/client_BCJq0dwX.mjs';
export { renderers } from '../renderers.mjs';

function ProductosApp() {
  const [productos, setProductos] = useState([]);
  const [toast, setToast] = useState(null);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState({ codigo: "", nombre: "", descripcion: "", precio: "", costo: "", stock: "" });
  useEffect(() => {
    (async () => {
      try {
        setProductos(await api("/api/productos"));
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
        await api("/api/productos", { method: "PUT", body: { id: editando.id, ...form, precio: Number(form.precio) || 0, costo: Number(form.costo) || 0, stock: Number(form.stock) || 0 } });
        mostrarToast("Producto actualizado");
      } else {
        await api("/api/productos", { method: "POST", body: { ...form, precio: Number(form.precio) || 0, costo: Number(form.costo) || 0, stock: Number(form.stock) || 0 } });
        mostrarToast("Producto registrado");
      }
      setProductos(await api("/api/productos"));
      setEditando(null);
      setForm({ codigo: "", nombre: "", descripcion: "", precio: "", costo: "", stock: "" });
    } catch (err) {
      mostrarToast(err.message, "error");
    }
  }
  async function eliminar(id) {
    if (!confirm("¿Eliminar este producto?")) return;
    try {
      await api("/api/productos", { method: "DELETE", body: { id } });
      setProductos(await api("/api/productos"));
      mostrarToast("Producto eliminado");
    } catch (err) {
      mostrarToast(err.message, "error");
    }
  }
  function editar(p) {
    setEditando(p);
    setForm({ codigo: p.codigo, nombre: p.nombre, descripcion: p.descripcion, precio: String(p.precio), costo: String(p.costo), stock: String(p.stock) });
  }
  return /* @__PURE__ */ jsxs("div", { children: [
    toast && /* @__PURE__ */ jsx("div", { class: `toast ${toast.type}`, children: toast.msg }),
    /* @__PURE__ */ jsxs("div", { class: "section-title", children: [
      /* @__PURE__ */ jsx("h1", { children: "Inventario de Productos" }),
      /* @__PURE__ */ jsx("span", { class: "muted", children: "Módulo de inventario integrado a facturación (salidas de bodega automáticas)" })
    ] }),
    /* @__PURE__ */ jsxs("div", { class: "card", children: [
      /* @__PURE__ */ jsx("h2", { children: editando ? `Editar ${editando.nombre}` : "Nuevo producto" }),
      /* @__PURE__ */ jsxs("form", { onSubmit: guardar, children: [
        /* @__PURE__ */ jsxs("div", { class: "grid grid-3", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Código" }),
            /* @__PURE__ */ jsx("input", { value: form.codigo, onChange: (e) => setForm({ ...form, codigo: e.target.value }), required: true })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Nombre" }),
            /* @__PURE__ */ jsx("input", { value: form.nombre, onChange: (e) => setForm({ ...form, nombre: e.target.value }), required: true })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Descripción" }),
            /* @__PURE__ */ jsx("input", { value: form.descripcion, onChange: (e) => setForm({ ...form, descripcion: e.target.value }) })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Precio de venta" }),
            /* @__PURE__ */ jsx("input", { type: "number", min: "0", step: "any", value: form.precio, onChange: (e) => setForm({ ...form, precio: e.target.value }), required: true })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Costo" }),
            /* @__PURE__ */ jsx("input", { type: "number", min: "0", step: "any", value: form.costo, onChange: (e) => setForm({ ...form, costo: e.target.value }) })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { class: "label", children: "Stock inicial" }),
            /* @__PURE__ */ jsx("input", { type: "number", min: "0", step: "any", value: form.stock, onChange: (e) => setForm({ ...form, stock: e.target.value }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { class: "actions", style: { marginTop: ".9rem" }, children: [
          /* @__PURE__ */ jsx("button", { class: "btn btn-accent", children: editando ? "Guardar" : "Registrar" }),
          editando && /* @__PURE__ */ jsx("button", { type: "button", class: "btn", onClick: () => {
            setEditando(null);
            setForm({ codigo: "", nombre: "", descripcion: "", precio: "", costo: "", stock: "" });
          }, children: "Cancelar" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { class: "card", children: /* @__PURE__ */ jsxs("table", { children: [
      /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
        /* @__PURE__ */ jsx("th", { children: "Código" }),
        /* @__PURE__ */ jsx("th", { children: "Nombre" }),
        /* @__PURE__ */ jsx("th", { children: "Precio" }),
        /* @__PURE__ */ jsx("th", { children: "Costo" }),
        /* @__PURE__ */ jsx("th", { children: "Stock" }),
        /* @__PURE__ */ jsx("th", {})
      ] }) }),
      /* @__PURE__ */ jsx("tbody", { children: productos.map((p) => /* @__PURE__ */ jsxs("tr", { children: [
        /* @__PURE__ */ jsx("td", { class: "badge", children: p.codigo }),
        /* @__PURE__ */ jsx("td", { children: p.nombre }),
        /* @__PURE__ */ jsx("td", { class: "num", children: money(p.precio) }),
        /* @__PURE__ */ jsx("td", { class: "num", children: money(p.costo) }),
        /* @__PURE__ */ jsx("td", { class: "num", style: p.stock < 5 ? { color: "var(--danger)", fontWeight: 700 } : {}, children: p.stock }),
        /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsxs("div", { class: "actions", children: [
          /* @__PURE__ */ jsx("button", { class: "btn btn-outline btn-sm", onClick: () => editar(p), children: "Editar" }),
          /* @__PURE__ */ jsx("button", { class: "btn btn-danger btn-sm", onClick: () => eliminar(p.id), children: "Eliminar" })
        ] }) })
      ] }, p.id)) })
    ] }) })
  ] });
}

const $$Productos = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Inventario" }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "ProductosApp", ProductosApp, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/components/ProductosApp", "client:component-export": "default" })} ` })}`;
}, "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/pages/productos.astro", void 0);

const $$file = "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/pages/productos.astro";
const $$url = "/productos";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Productos,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
