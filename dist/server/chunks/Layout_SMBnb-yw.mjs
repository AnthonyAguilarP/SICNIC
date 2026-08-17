import { c as createComponent, r as renderTemplate, u as unescapeHTML, a as addAttribute, m as maybeRenderHead, b as createAstro, d as renderComponent, e as renderSlot, f as renderHead } from './astro/server_CIiUis8B.mjs';
import 'kleur/colors';
import 'clsx';
import { u as usuarioPorToken } from './auth_BQdw0LtR.mjs';
import { e as esAdmin, a as puede } from './permisos_D7pfKjLo.mjs';
import { useEffect } from 'react';
/* empty css                            */

var __freeze$1 = Object.freeze;
var __defProp$1 = Object.defineProperty;
var __template$1 = (cooked, raw) => __freeze$1(__defProp$1(cooked, "raw", { value: __freeze$1(cooked.slice()) }));
var _a$1;
const $$Astro$1 = createAstro();
const $$Navbar = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Navbar;
  const iconos = {
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5v0a5.5 5.5 0 0 1-5.5 5.5H11"/>',
    cash: '<path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>',
    book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    list: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
    box: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" y1="22" x2="12" y2="12"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    chart: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
    building: '<rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/>',
    save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',
    key: '<path d="m21 2-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
    layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>'
  };
  const soloAdmin = ["empresa", "backup", "usuarios"];
  const rutas = [
    { href: "/", label: "Inicio", icon: "home" },
    { href: "/facturas", label: "Facturaci\xF3n", icon: "doc" },
    { href: "/notas-credito", label: "Notas Cr\xE9dito", icon: "undo" },
    { href: "/recibos", label: "Recibos", icon: "cash" },
    { href: "/asientos", label: "Diario", icon: "book" },
    { href: "/cuentas", label: "Cuentas", icon: "list" },
    { href: "/productos", label: "Inventario", icon: "box" },
    { href: "/clientes", label: "Clientes", icon: "users" },
    { href: "/reportes", label: "Reportes", icon: "chart" },
    { href: "/empresa", label: "Empresa", icon: "building" },
    { href: "/backup", label: "Respaldo", icon: "save" },
    { href: "/usuarios", label: "Usuarios", icon: "key" }
  ];
  const sesion = Astro2.cookies.get("token")?.value;
  const user = usuarioPorToken(sesion);
  const claveDe = (href) => href.slice(1);
  const visibles = rutas.filter((r) => {
    if (r.href === "/") return true;
    const c = claveDe(r.href);
    if (soloAdmin.includes(c)) return esAdmin(user);
    return puede(user, c);
  });
  const actual = Astro2.url.pathname;
  function activa(href) {
    if (href === "/") return actual === "/";
    return actual.startsWith(href);
  }
  const icono = (nombre) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconos[nombre]}</svg>`;
  const iniciales = (n) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join("") || "?";
  return renderTemplate(_a$1 || (_a$1 = __template$1(["", '<nav class="navbar"> <div class="navbar-inner"> <a class="navbar-brand" href="/" aria-label="SICNIC - Inicio"> <span class="navbar-logo-mark">', '</span> <span class="navbar-brand-text"> <span class="navbar-brand-name">SICNIC</span> <span class="navbar-brand-sub">Contable \xB7 DGI</span> </span> </a> <button id="nav-toggle" class="navbar-toggle" type="button" aria-label="Abrir men\xFA" aria-expanded="false" aria-controls="navbar-menu">', '</button> <div class="navbar-menu" id="navbar-menu"> <div class="navbar-links"> ', ' </div> <div class="navbar-right"> ', " <a", ' href="/manual-usuario" title="Manual de usuario"> <span>', '</span> <span>Manual</span> </a> <button id="tour-btn" class="btn btn-outline btn-sm" type="button" title="Iniciar recorrido guiado"> <span>', '</span> <span>Gu\xEDa</span> </button> <button id="logout-btn" class="btn btn-danger btn-sm" type="button"> <span>', "</span> <span>Salir</span> </button> </div> </div> </div> </nav> <script>\n  (() => {\n    const toggle = document.getElementById('nav-toggle');\n    const menu = document.getElementById('navbar-menu');\n    toggle?.addEventListener('click', () => {\n      const abierto = menu?.classList.toggle('open') ?? false;\n      toggle.setAttribute('aria-expanded', String(abierto));\n    });\n    document.getElementById('logout-btn')?.addEventListener('click', async () => {\n      await fetch('/api/logout', { method: 'POST' });\n      window.location.href = '/login';\n    });\n  })();\n<\/script>"])), maybeRenderHead(), unescapeHTML(icono("layers")), unescapeHTML(icono("list")), visibles.map((r) => renderTemplate`<a${addAttribute(activa(r.href) ? "navbar-link active" : "navbar-link", "class")}${addAttribute(r.href, "href")}> <span>${unescapeHTML(icono(r.icon))}</span> <span>${r.label}</span> </a>`), user && renderTemplate`<div class="navbar-user"> <span class="navbar-avatar">${iniciales(user.nombre_completo)}</span> <span class="navbar-user-text"> <span class="navbar-user-name">${user.nombre_completo}</span> <span${addAttribute(`tag ${esAdmin(user) ? "tag-info" : "tag-warn"}`, "class")}>${esAdmin(user) ? "Admin" : "Usuario"}</span> </span> </div>`, addAttribute(activa("/manual-usuario") || activa("/manual-tecnico") ? "navbar-link active" : "navbar-link", "class"), unescapeHTML(icono("help")), unescapeHTML(icono("compass")), unescapeHTML(icono("logout")));
}, "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/components/Navbar.astro", void 0);

const TITULOS = {
  "/": "Panel de Inicio",
  "/facturas": "Facturación Computarizada",
  "/notas-credito": "Notas de Crédito",
  "/recibos": "Recibos de Caja",
  "/asientos": "Comprobantes de Diario",
  "/cuentas": "Catálogo de Cuentas",
  "/productos": "Inventario",
  "/clientes": "Clientes",
  "/reportes": "Reportes",
  "/empresa": "Datos de la Empresa",
  "/backup": "Respaldos",
  "/manual-usuario": "Manual de Usuario",
  "/manual-tecnico": "Manual Técnico"
};
function construirPasos(ruta) {
  const titulo = TITULOS[ruta] || "Sistema Contable";
  const pasos = [
    {
      element: ".navbar",
      popover: {
        title: "Barra de navegación",
        description: "Accede a todos los módulos del sistema desde aquí: facturación, inventario, contabilidad, reportes y más.",
        side: "bottom",
        align: "start"
      }
    },
    {
      element: "#tour-btn",
      popover: {
        title: "Guía interactiva",
        description: 'Este botón inicia o cierra la guía que estás viendo. Puedes detenerla en cualquier momento con "Finalizar" o la tecla Esc.',
        side: "bottom",
        align: "end"
      }
    }
  ];
  if (ruta !== "/login") {
    pasos.push({
      element: ".section-title",
      popover: {
        title: `Módulo: ${titulo}`,
        description: "Título y acciones principales del módulo actual.",
        side: "bottom",
        align: "start"
      }
    });
  }
  const cta = {
    "/facturas": "+ Nueva Factura",
    "/notas-credito": "+ Nueva Nota de Crédito",
    "/recibos": "+ Nuevo Recibo",
    "/asientos": "+ Nuevo Comprobante",
    "/backup": "Crear respaldo diario"
  };
  if (cta[ruta]) {
    pasos.push({
      element: ".btn-accent",
      popover: {
        title: "Acción principal",
        description: `Usa "${cta[ruta]}" para registrar un nuevo documento en este módulo.`,
        side: "bottom",
        align: "start"
      }
    });
  }
  if (ruta === "/") {
    pasos.push({
      element: ".grid-4 .card.kpi",
      popover: {
        title: "Indicadores",
        description: "Resumen del sistema: facturas emitidas, ventas totales, IVA generado y asientos contables.",
        side: "bottom"
      }
    });
    pasos.push({
      element: "main .card table",
      popover: {
        title: "Últimas facturas",
        description: "Las últimas facturas emitidas en el sistema, con su estado.",
        side: "top"
      }
    });
  }
  const lista = {
    "/facturas": "Listado de facturas fiscales emitidas; puedes verlas o anularlas.",
    "/notas-credito": "Notas de crédito emitidas contra facturas.",
    "/recibos": "Recibos de caja recibidos de clientes.",
    "/asientos": "Comprobantes de diario o asientos contables.",
    "/productos": "Inventario de productos y servicios.",
    "/clientes": "Registro de clientes."
  };
  if (lista[ruta]) {
    pasos.push({
      element: ".card table",
      popover: {
        title: "Información",
        description: lista[ruta],
        side: "top"
      }
    });
  }
  if (ruta === "/cuentas" || ruta === "/productos" || ruta === "/clientes") {
    pasos.push({
      element: () => document.querySelectorAll(".card")[1] ?? null,
      popover: {
        title: "Formulario de registro",
        description: ruta === "/cuentas" ? "Aquí creas o editas cuentas del catálogo (código, nombre y naturaleza)." : ruta === "/productos" ? "Aquí creas o editas productos del inventario." : "Aquí agregas o editas clientes.",
        side: "top"
      }
    });
  }
  if (ruta === "/cuentas") {
    pasos.push({
      element: ".card table",
      popover: {
        title: "Plan de cuentas",
        description: "Catálogo de cuentas con código, nombre, naturaleza y saldos. Los códigos se usan en los asientos.",
        side: "top"
      }
    });
  }
  if (ruta === "/reportes") {
    const titulos = ["Balanza de comprobación", "Libro Diario", "Libro Mayor", "Balance General", "Estado de Resultados"];
    titulos.forEach((t, i) => {
      pasos.push({
        element: () => document.querySelectorAll(".card")[i] ?? null,
        popover: {
          title: t,
          description: `Genera ${t.toLowerCase()} seleccionando un período de fechas.`,
          side: "top"
        }
      });
    });
  }
  if (ruta === "/empresa") {
    pasos.push({
      element: ".card",
      popover: {
        title: "Datos de la empresa",
        description: "Razón social, RUC, número de autorización DGI y porcentaje de IVA. Estos datos aparecen en las facturas impresas.",
        side: "top"
      }
    });
  }
  pasos.push({
    element: "#tour-btn",
    popover: {
      title: "Fin de la guía",
      description: "Continúa explorando los módulos desde la barra de navegación. Consulta el Manual de Usuario para más detalles.",
      side: "bottom",
      align: "end"
    }
  });
  return pasos;
}
function TourApp() {
  useEffect(() => {
    let driverRef = null;
    async function toggle() {
      const { driver } = await import('driver.js');
      if (driverRef && driverRef.isActive()) {
        driverRef.destroy();
        driverRef = null;
        return;
      }
      driverRef = driver({
        showProgress: true,
        progressText: "Paso {{current}} de {{total}}",
        nextBtnText: "Siguiente",
        prevBtnText: "Anterior",
        doneBtnText: "Finalizar",
        showButtons: ["next", "previous", "close"],
        overlayColor: "rgba(15, 35, 60, 0.75)",
        overlayOpacity: 0.9,
        allowClose: true,
        allowKeyboardControl: true,
        skipMissingElement: true,
        smoothScroll: true,
        steps: construirPasos(window.location.pathname)
      });
      driverRef.drive();
    }
    const btn = document.getElementById("tour-btn");
    btn?.addEventListener("click", toggle);
    return () => {
      btn?.removeEventListener("click", toggle);
      driverRef?.destroy();
    };
  }, []);
  return null;
}

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro();
const $$Layout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Layout;
  const { title = "Sistema Contable" } = Astro2.props;
  return renderTemplate(_a || (_a = __template(['<html lang="es"> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>', ' \xB7 SICNIC</title><link rel="stylesheet" href="/fonts.css">', "</head> <body> ", ' <main class="container"> ', " </main> ", " <script>\n      window.SISTEMA = window.SISTEMA || {};\n    <\/script> </body> </html>"])), title, renderHead(), renderComponent($$result, "Navbar", $$Navbar, {}), renderSlot($$result, $$slots["default"]), renderComponent($$result, "TourApp", TourApp, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/components/TourApp", "client:component-export": "default" }));
}, "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/layouts/Layout.astro", void 0);

export { $$Layout as $ };
