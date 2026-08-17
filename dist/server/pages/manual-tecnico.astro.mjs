import { c as createComponent, d as renderComponent, r as renderTemplate, b as createAstro, m as maybeRenderHead } from '../chunks/astro/server_CIiUis8B.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_SMBnb-yw.mjs';
export { renderers } from '../renderers.mjs';

const $$Astro = createAstro();
const $$ManualTecnico = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$ManualTecnico;
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Manual T\xE9cnico" }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="section-title"><h1>Manual Técnico — SICNIC</h1></div> <div class="card"> <h2>1. Información general del sistema</h2> <table> <tbody> <tr><td><b>Nombre del sistema</b></td><td>SICNIC — Sistema Contable Nicaraguense</td></tr> <tr><td><b>Versión</b></td><td>1.0.0</td></tr> <tr><td><b>Lenguaje de desarrollo</b></td><td>JavaScript / TypeScript (Astro 4 + React 18)</td></tr> <tr><td><b>Base de datos</b></td><td>SQLite (mejor-sqlite3), archivo <code>data/contabilidad.db</code></td></tr> <tr><td><b>Entorno de ejecución</b></td><td>Node.js 18+, adaptador Node de Astro (SSR)</td></tr> <tr><td><b>Programas fuentes</b></td><td>Disponibles (código completo del proyecto)</td></tr> <tr><td><b>Módulos integrados</b></td><td>Facturación, Inventario, Ventas, Contabilidad, Costos, Clientes, Respaldo</td></tr> <tr><td><b>Métricas</b></td><td>Moneda: córdobas (C$) · Idioma: castellano</td></tr> </tbody> </table> </div> <div class="card"> <h2>2. Arquitectura</h2> <p>El sistema es una aplicación server-side en Astro (output "server") con componentes interactivos en React montados como islas. Las rutas API (<code>src/pages/api/*</code>) exponen los servicios REST que consumen los componentes. Toda petición se autentica mediante una cookie <code>token</code> (sesión en SQLite, tabla <code>sesiones</code>).</p> <pre style="background:#0f1c2b;color:#cfe3f0;padding:1rem;border-radius:8px;overflow-x:auto;font-size:.82rem"><code>
┌───────────────┐        ┌───────────────────────────────┐
│  React (UI)   │ ──────│  Astro SSR (API routes)       │
│  src/components│        │  src/pages/api/*             │
└───────────────┘        └──────────────┬────────────────┘
                                        │
                              ┌─────────▼─────────┐
                              │ SQLite (better-sqlite3)│
                              │ data/contabilidad.db  │
                              └──────────────────────┘
    </code></pre> </div> <div class="card"> <h2>3. Modelo de datos</h2> <ul style="margin-left:1.2rem;line-height:2;font-size:.9rem"> <li><b>empresa</b> — datos de la empresa y % de IVA, autorización DGI</li> <li><b>usuarios / sesiones</b> — acceso con nombre y clave (hash scrypt con sal)</li> <li><b>cuentas</b> — catálogo de cuentas (código, nombre, tipo, naturaleza)</li> <li><b>asientos / asiento_detalle</b> — comprobantes de diario con partidas</li> <li><b>facturas / factura_detalle</b> — facturas (contado/crédito/pro forma), numeración correlativa</li> <li><b>notas_credito / notas_credito_detalle</b> — devoluciones</li> <li><b>recibos_caja</b> — recibos de caja</li> <li><b>productos</b> — inventario; <b>clientes</b> — maestro de clientes</li> <li><b>salidas_bodega / salida_bodega_detalle</b> — salidas de bodega</li> <li><b>contadores</b> — garantiza numeración consecutiva e inalterable por tipo</li> <li><b>backup_log</b> — historial de respaldos</li> </ul> </div> <div class="card"> <h2>4. Numeración correlativa</h2> <p>La función <code>nextNumber(tipo)</code> (en <code>src/lib/db.ts</code>) asigna el número siguiente dentro de una transacción exclusiva, garantizando ausencia de duplicados o saltos. Los tipos son <code>factura</code>, <code>asiento</code>, <code>notacredito</code>, <code>recibo</code>, <code>salida</code>.</p> </div> <div class="card"> <h2>5. Contabilidad automatizada</h2> <p><code>src/lib/contabilidad.ts</code> expone <code>crearAsiento()</code> / <code>anularAsiento()</code> usados por facturación (partida: caja o cuentas por cobrar / ventas / IVA por pagar), notas de crédito (devolución sobre ventas / IVA / cuentas por cobrar) y recibos (caja / cuentas por cobrar). Toda anulación revierte el asiento y no borra el número correlativo.</p> </div> <div class="card"> <h2>6. Reportes</h2> <p>Los reportes se generan desde consultas SQL agregadas sobre asiento_detalle:</p> <ul style="margin-left:1.2rem;line-height:2;font-size:.9rem"> <li><b>Balanza:</b> saldo anterior (antes del periodo) + movimientos del periodo = nuevo saldo.</li> <li><b>Balance General:</b> activos = pasivos + capital + resultado del ejercicio.</li> <li><b>Estado de Resultados:</b> ingresos − costos/gastos = resultado del periodo.</li> </ul> </div> <div class="card"> <h2>7. Respaldo</h2> <p>El endpoint <code>POST /api/backup</code> ejecuta <code>wal_checkpoint</code> para vaciar la WAL y copia el archivo de la base de datos a <code>data/backups/</code> con fecha y hora. Establezca en <code>package.json</code> un script programado o ejecute el respaldo al cierre de la jornada.</p> </div> <div class="card"> <h2>8. Instalación y ejecución</h2> <pre style="background:#0f1c2b;color:#cfe3f0;padding:1rem;border-radius:8px;overflow-x:auto"><code>npm install        # instala dependencias
npm run dev        # desarrollo en http://localhost:4321
npm run build      # compila a dist/
npm run preview    # sirve el build
</code></pre> <p>En producción puede definirse la variable de entorno <code>DATA_DIR</code> para ubicar la base de datos en otra ruta.</p> </div> <div class="card"> <h2>9. Seguridad de acceso</h2> <p>Las claves se guardan con scrypt + sal (64 bytes) en <code>usuarios.clave_hash</code>. La sesión se identifica con cookie httpOnly <code>token</code>. Cada endpoint verifica la sesión antes de operar. Conforme DT 09-2007 num. 1.3 y DT 03-2007 num. 2.</p> </div> <div class="card"> <h2>10. Plan de contingencia e imprevistos</h2> <p>El manual de usuario describe el plan de contingencia (facturas manuales e ingreso posterior). Cualquier modificación del sistema debe notificarse a la DGI conforme num. 1.6 (09-2007) y num. 9 (03-2007).</p> </div> ` })}`;
}, "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/pages/manual-tecnico.astro", void 0);

const $$file = "C:/Users/Usuario/OneDrive/Escritorio/Anthony Aguilar/SC/src/pages/manual-tecnico.astro";
const $$url = "/manual-tecnico";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$ManualTecnico,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
