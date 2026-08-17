# SICNIC — Sistema Contable Nicaraguense

Sistema contable y de facturación computarizada conforme la **Disposición Técnica 09-2007** (facturación) y la **Disposición Técnica 03-2007** (contabilidad) de la **DGI — Dirección General de Ingresos de Nicaragua**, en el marco de la **Ley de Equidad Fiscal** (Ley 453 y su Reglamento).

La aplicación integra facturación fiscal (consecutiva e inalterable), inventario, contabilidad de partida doble automática, reportes financieros y control de acceso por usuarios y permisos, todo sobre una base de datos local (SQLite) lista para operar en córdobas (C$).

---

## Tabla de contenidos

1. [Características](#caracter%C3%ADsticas)
2. [Rol de permisos](#roles-y-permisos)
3. [Requisitos](#requisitos)
4. [Instalación y ejecución](#instalaci%C3%B3n-y-ejecuci%C3%B3n)
5. [Acceso inicial](#acceso-inicial)
6. [Estructura del proyecto](#estructura-del-proyecto)
7. [Módulos](#m%C3%B3dulos)
8. [Modelo contable](#modelo-contable)
9. [API (endpoints)](#api-endpoints)
10. [Base de datos](#base-de-datos)
11. [Recorrido guiado](#recorrido-guiado)
12. [Notas técnicas para desarrolladores](#notas-t%C3%A9cnicas-para-desarrolladores)
13. [Seguridad](#seguridad)
14. [Solución de problemas](#soluci%C3%B3n-de-problemas)

---

## Características

| Área | Detalle |
|---|---|
| **Facturación** | Facturas de contado, crédito y pro forma; serie `A`, numeración consecutiva e inalterable; IVA configurable (15 % por defecto); desglose de gravado/exento; vista imprimible; anulación con sello *ANULADA* que revierte inventario y asiento. |
| **Notas de crédito** | Serie `NC`; devoluciones sobre ventas (Arto. 46 LEF), revierten inventario y asiento contable. |
| **Recibos de caja** | Serie `RC`; equivale a factura de contado y registra abonos a cuentas por cobrar. |
| **Contabilidad** | Comprobantes de diario manuales (serie propia), validación debe = haber, asientos automáticos para la operación. |
| **Catálogo de cuentas** | Plan de cuentas de 4 dígitos por naturaleza (activo, pasivo, capital, ingreso, costo, gasto). |
| **Inventario** | Productos con precio, costo y stock; descarga automática en ventas y reversión en notas/·anulaciones. |
| **Clientes** | Registro de clientes y/o captura en línea al facturar. |
| **Reportes** | Balanza de comprobación, Libro Diario, Libro Mayor, Balance General y Estado de Resultados. |
| **Empresa** | Datos de la razón social, RUC, N.º de autorización DGI e IVA que aparecen en la factura. |
| **Usuarios y permisos** | Creación de usuarios, rol administrador/usuario y permisos por módulo. |
| **Respaldo** | Copia de la base de datos en `data/backups/` con registro de auditoría. |
| **Extras** | Barra de navegación responsive e íconos, recorrido guiado (driver.js), manuales de usuario y técnico. |

## Roles y permisos

- **Administrador (`admin`)** — acceso total a todos los módulos (página, API y navegación).
- **Usuario (`usuario`)** — puede acceder únicamente a los módulos que un administrador le otorgue. Por defecto **no tiene ningún permiso**.

### Módulos protegidos

| Módulo | Ruta | Administrador | Usuario (con permiso) |
|---|---|---|---|
| Inicio | `/` | ✔ | ✔ (siempre, previa autenticación) |
| Facturación | `/facturas` | ✔ | ✔ si se le otorga |
| Notas de Crédito | `/notas-credito` | ✔ | ✔ si se le otorga |
| Recibos de Caja | `/recibos` | ✔ | ✔ si se le otorga |
| Comprobantes de Diario | `/asientos` | ✔ | ✔ si se le otorga |
| Catálogo de Cuentas | `/cuentas` | ✔ | ✔ si se le otorga |
| Inventario | `/productos` | ✔ | ✔ si se le otorga |
| Clientes | `/clientes` | ✔ | ✔ si se le otorga |
| Reportes | `/reportes` | ✔ | ✔ si se le otorga |
| Datos de la Empresa | `/empresa` | ✔ | ✖ (solo admin) |
| Respaldos | `/backup` | ✔ | ✖ (solo admin) |
| Usuarios y Permisos | `/usuarios` | ✔ | ✖ (solo admin) |
| Manuales | `/manual-usuario`, `/manual-tecnico` | ✔ | ✔ (autenticados) |

La aplicación impone tres capas:

1. **Navbar**: oculta los enlaces que el usuario no puede usar.
2. **Middlewares** (`src/middleware.ts`): las páginas sin permiso redirigen a `/`; las API sin permiso responden `403`.
3. **Handlers de API**: todas las operaciones de usuarios/permisos/empresa/respaldo exigen rol administrador.

Salvaguardas sobre el usuario raíz: no se puede eliminar, degradar ni desactivar al último administrador, ni eliminarse a sí mismo; desactivar un usuario invalida todas sus sesiones activas.

## Requisitos

- **Node.js ≥ 18** (probado con Node 22)
- **npm** (o pnpm/yarn/bun)
- Sin base de datos externa: **SQLite** embebido vía `better-sqlite3`

## Instalación y ejecución

```bash
# 1. Instalar dependencias
npm install

# 2. Desarrollo (recarga en caliente, puerto 4321)
npm run dev

# 3. Compilar para producción
npm run build

# 4. Servir la versión de producción (carpeta dist/)
npm run start          # equivalente a: node ./dist/server/entry.mjs
```

Abrir <http://localhost:4321>. La base de datos se crea automáticamente la primera vez en `data/contabilidad.db`.

Variables de entorno opcionales:

- `DATA_DIR` — carpeta donde se almacena la base de datos (por defecto `data/`).
- `HOST` / `PORT` — dirección y puerto del servidor standalone.

## Acceso inicial

| Campo | Valor |
|---|---|
| Usuario | `admin` |
| Clave | `admin123` |

> **Importante**: cambie la clave y complete los datos de la empresa (RUC, N.º de autorización DGI, IVA) en el módulo **Empresa** antes de operar.

## Estructura del proyecto

```
├── astro.config.mjs            # Configuración de Astro (SSR + adaptador Node + React)
├── package.json
├── tsconfig.json
├── data/                       # Base de datos SQLite (contabilidad.db) y respaldos/
├── public/
│   └── fonts.css
└── src/
    ├── layouts/Layout.astro    # Plantilla base: navbar + contenido + recorrido guiado
    ├── middleware.ts           # Autenticación y permisos (páginas y API)
    ├── styles/global.css       # Estilos del sistema
    ├── lib/
    │   ├── db.ts               # Esquema SQLite, seed inicial y contadores
    │   ├── auth.ts             # Claves (scrypt), sesiones y token
    │   ├── contabilidad.ts     # Partida doble: crear/anular asientos
    │   └── permisos.ts         # Módulos, permisos por usuario, admin-only
    ├── components/             # Aplicaciones React (islands) y navbar
    │   └── lib/client.ts       # Helper `api()`, formato moneda/fecha
    └── pages/
        ├── *.astro             # Rutas públicas (login, dashboard, módulos, manuales)
        └── api/*.ts            # Endpoints REST
```

### Componentes (islands React)

`LoginApp`, `DashboardApp`, `FacturasApp`, `NotasCreditoApp`, `RecibosApp`, `AsientosApp`, `CuentasApp`, `ProductosApp`, `ClientesApp`, `ReportesApp`, `EmpresaApp`, `BackupApp`, `UsuariosApp` y `TourApp` (recorrido guiado con driver.js).

## Módulos

### Inicio (`/`)
Indicadores (facturas emitidas, ventas, IVA generado, asientos) y últimas facturas.

### Facturación (`/facturas`)
- Tipos: **contado**, **crédito** y **pro forma**. La pro forma no tiene valor fiscal: no descarga inventario ni genera asiento (num. 1.11 DT 09-2007).
- Registro del cliente (seleccionar existente o capturar nuevo, con opción de guardarlo en el registro).
- Detalle de líneas con cantidad, precio y marcado de **gravado/exento**; el IVA se calcula automáticamente.
- Vista con formato de **factura computarizada** para imprimir (serie-N.º, razón social, RUC, N.º de autorización, firma y sello).
- **Anulación**: conserva el documento con sello *ANULADA* (numeración consecutiva e inalterable, num. 1.7), revierte stock e inutiliza el asiento. Las devoluciones en días posteriores se hacen con **Nota de Crédito**, no anulando.

### Notas de Crédito (`/notas-credito`)
Serie `NC`, contra facturas emitidas (opcional). Revierte inventario y genera el asiento de devolución. Se puede anular (nunca borrar).

### Recibos de Caja (`/recibos`)
Serie `RC`. El recibo de caja equivale a una factura de contado (num. 3.2) y sirve para abonos o cancelación parcial de créditos: asiento **Caja vs Cuentas por Cobrar**.

### Comprobantes de Diario (`/asientos`)
Asientos manuales con numeración consecutiva e independiente (DT 03-2007, num. 3). El sistema rechaza asientos desbalanceados. Solo se pueden anular los de origen manual; los automáticos se anulan desde su documento fuente.

### Catálogo de Cuentas (`/cuentas`)
Alta/edición de cuentas con código único, nombre, tipo y naturaleza. Es la fuente de cuentas para los asientos y reportes.

### Inventario (`/productos`)
Productos con código, precio, costo y stock. El stock se resalta en rojo cuando es menor a 5.

### Clientes (`/clientes`)
Registro de clientes con RUC/cédula y datos de contacto.

### Reportes (`/reportes`)
| Reporte | Descripción |
|---|---|
| **Balanza de Comprobación** | Saldo anterior (deudor/acreedor), movimientos del periodo y nuevo saldo (DT 03-2007, cuarto). |
| **Libro Diario** | Cronológico con fecha, comprobante, concepto y cuenta (Arto. 29 y 1153 Código de Comercio). |
| **Libro Mayor** | Movimientos por cuenta, o todas las cuentas con filtros de fecha. |
| **Balance General** | Activo, pasivo, capital y resultado del ejercicio; verifica `A = P + C`. |
| **Estado de Resultados** | Ingresos, costos y gastos, y resultado del periodo. |

### Empresa (`/empresa`)
Razón social, RUC, nombre comercial, dirección, municipio/departamento, N.º de autorización DGI y % IVA. Estos datos se imprimen en la factura. **Solo administradores.**

### Respaldo (`/backup`)
Crea una copia de `contabilidad.db` en `data/backups/` (con `WAL checkpoint`) y registra fecha, nombre y tamaño. Copie la carpeta a un medio externo al cierre de cada jornada (num. 1.4 y DT 03-2007 num. 7). **Solo administradores.**

### Usuarios y Permisos (`/usuarios`)
Crear usuario, editar datos, cambiar clave, activar/desactivar, eliminar y otorgar/denegar permisos por módulo (casillas). **Solo administradores.**

## Modelo contable

El sistema usa **partida doble** con el siguiente catálogo inicial:

```
1   Activo
1.1     Activo Corriente
1.1.01      Caja                        (deudora)
1.1.02      Bancos                      (deudora)
1.1.03      Cuentas por Cobrar          (deudora)
1.1.04      Inventario                  (deudora)
1.1.05      IVA Acreditable             (deudora)
1.2     Activo No Corriente
1.2.01      Propiedad, Planta y Equipo  (deudora)
1.2.02      Depreciación Acumulada      (acreedora)
2   Pasivo
2.1.01      Proveedores                 (acreedora)
2.1.02      IVA por Pagar               (acreedora)
2.1.03      Retenciones por Pagar       (acreedora)
2.1.04      Cuentas por Pagar           (acreedora)
3   Capital
3.1.01      Capital Social              (acreedora)
3.1.02      Resultados Acumulados       (acreedora)
3.1.03      Resultado del Ejercicio     (acreedora)
4   Ingresos
4.1.01      Ventas                      (acreedora)
4.1.02      Devoluciones y Descuentos   (deudora)
5   Costos y Gastos
5.1.01      Costo de Venta              (deudora)
5.2.01/02/03 Gastos de Adm./Venta/Fin.  (deudora)
```

### Asientos automáticos

| Evento | Débito | Crédito |
|---|---|---|
| Venta de contado | Caja `1.1.01` (total) | Ventas `4.1.01` (subtotal) · IVA por Pagar `2.1.02` (IVA) |
| Venta al crédito | Cuentas por Cobrar `1.1.03` (total) | Ventas `4.1.01` · IVA por Pagar `2.1.02` |
| Nota de crédito | Devoluciones sobre Ventas `4.1.02` (subtotal) · IVA `2.1.02` (IVA) | Caja `1.1.01` o CxC `1.1.03` según la factura original |
| Recibo de caja | Caja `1.1.01` | Cuentas por Cobrar `1.1.03` |
| Pro forma | — (sin asiento ni inventario) | — |

La anulación de un documento **marca el asiento como anulado** (no se borra); los reportes excluyen los asientos anulados.

## API (endpoints)

Todas las API exigen sesión (cookie `token` httpOnly) y devuelven JSON. Endpoints protegidos por permiso devuelven `403`, y sin autenticación `401`.

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/api/auth` | Iniciar sesión (`usuario`, `clave`) → fija cookie `token` |
| GET | `/api/auth` | Estado de la sesión |
| POST | `/api/logout` | Cerrar sesión |
| GET | `/api/empresa` · PUT | Leer / actualizar datos de la empresa (admin) |
| GET | `/api/facturas` · POST | Listar (serie A) / emitir factura |
| GET | `/api/facturas/:id` | Factura + detalle + datos de empresa |
| DELETE | `/api/facturas` | Anular factura (`{id}`) |
| GET | `/api/notas-credito` · POST · DELETE | Notas de crédito |
| GET | `/api/recibos` · POST · DELETE | Recibos de caja |
| GET | `/api/asientos` · POST · DELETE | Asientos manuales (POST valida debe=haber) |
| GET | `/api/cuentas` · POST · PUT | Catálogo de cuentas |
| GET | `/api/productos` · POST · PUT · DELETE | Inventario |
| GET | `/api/clientes` · POST · DELETE | Clientes |
| GET | `/api/backup` · POST | Listar / crear respaldos (admin) |
| GET | `/api/usuarios` · POST · PUT · DELETE | Gestión de usuarios (admin) |
| GET | `/api/usuarios/modulos` | Lista de módulos y claves admin-only (admin) |
| PUT | `/api/usuarios/permisos` | Guardar permisos por módulo de un usuario (admin) |
| GET | `/api/reportes/balanza?desde&hasta` | Balanza de comprobación |
| GET | `/api/reportes/libro-diario?desde&hasta` | Libro diario |
| GET | `/api/reportes/libro-mayor?desde&hasta&cuenta` | Libro mayor |
| GET | `/api/reportes/balance-general?hasta` | Balance general |
| GET | `/api/reportes/estado-resultados?desde&hasta` | Estado de resultados |

## Base de datos

Archivo SQLite (`WAL`) en `data/contabilidad.db`. Tablas:

`empresa`, `usuarios`, `sesiones`, `permisos`, `cuentas`, `asientos`, `asiento_detalle`, `productos`, `clientes`, `facturas`, `factura_detalle`, `notas_credito`, `notas_credito_detalle`, `recibos_caja`, `salidas_bodega`, `salida_bodega_detalle`, `contadores`, `backup_log`.

- `contadores` mantiene la numeración consecutiva por tipo (`factura`, `asiento`, `notacredito`, `recibo`, `salida`).
- Las claves se guardan **scrypt con sal** (`sal:hash`); el token de sesión es aleatorio de 256 bits y httpOnly.

## Recorrido guiado

Botón **Guía** en la barra de navegación: inicia una visita interactiva (driver.js) por las secciones de la página actual; puede cerrarse en cualquier momento (Finalizar o Esc). Cada módulo tiene pasos propios.

## Notas técnicas para desarrolladores

- **Rutas de página**: `src/pages/*.astro` (SSR). Cada módulo monta su isla React con `client:load` (p. ej. `<FacturasApp client:load />`).
- **Endpoints API**: `src/pages/api/*.ts`. Los archivos `.ts` bajo `api/` **no deben llevar** cercos `---` de frontmatter y los imports hacia `lib/` usan `../../lib/*` (desde `api/` el nivel extra). Archivos anidados (p. ej. `api/facturas/[id].ts`, `api/usuarios/permisos.ts`) usan `../../../lib/*`.
- **React SSR**: la prop `style` debe ser un **objeto** (`style={{ marginTop: '8px' }}`), nunca una cadena. Evite ternarios que devuelvan strings de CSS (`style={x ? 'color:red' : ''}` falla en SSR); use objetos `style={x ? { color: 'red' } : {}}`.
- **Clases**: los islands usan `class` (no `className`) para reutilizar `src/styles/global.css`.
- **Permisos**: agregar un módulo nuevo implica (1) sumarlo a `MODULOS` en `src/lib/permisos.ts`, (2) incluirlo en `protegidas` del middleware si corresponde y (3) añadir el enlace en `src/components/Navbar.astro`.
- **Contabilidad**: los asientos automáticos se construyen en los handlers de API usando `crearAsiento()` (`src/lib/contabilidad.ts`); los asientos de origen no manual (`factura`, `notacredito`, `recibo`) no se anulan desde `/asientos`.
- **Estilos**: paleta en `:root` de `global.css` (`--primary`, `--accent`, etc.). La navbar es fija/sticky con menú responsive (hamburguesa < 1080 px).
- **Tour**: los pasos de la guía se definen en `src/components/TourApp.tsx` (selectores por ruta).

### Flujo de un permiso nuevo

1. En `UsuariosApp` el administrador activa la casilla del módulo y guarda (PUT `/api/usuarios/permisos`).
2. `puede(user, clave)` lo resuelve para admin/módulos restringidos.
3. El middleware niega página (302 a `/`) y API (403). La navbar oculta el enlace.

## Seguridad

- Claves con `scrypt` + sal por usuario; comparación en tiempo constante.
- Sesiones por token aleatorio almacenado en cookie `httpOnly`, `sameSite=lax`, 7 días; se invalidan al salir o al desactivar el usuario.
- Acceso a páginas protegidas; redirección desde `/login` si ya hay sesión.
- Control por **roles + permisos por módulo** en página, API y navegación.
- Módulos sensibles (empresa, respaldos, usuarios) restringidos a administradores.
- Nunca se devuelven hashes de clave por la API.

## Solución de problemas

| Problema | Solución |
|---|---|
| `node-gyp` / `better-sqlite3` falla al instalar | Requiere las herramientas de compilación de Windows (o usar un Node LTS). Ver `npm install` previo a `node-gyp rebuild`. |
| `ApiError: Expected ( but found {` al compilar API | Elimine los cercos `---` de frontmatter en los `.ts` bajo `src/pages/api/`. |
| Error de React `The style prop expects a mapping...` | Convierta la prop a objeto: `style={{…}}` (ver «Notas técnicas»). |
| `data/contabilidad.db` bloqueada | Detenga el servidor node activo antes de borrar/copiar la base. |
| Cambios no visibles en producción | Ejecute `npm run build` y reinicie `npm run start`. |
| Acceso denegado con usuario válido | Revisar los **permisos** del usuario en `/usuarios` (y que esté `Activo`). |