import { renderers } from './renderers.mjs';
import { c as createExports, s as serverEntrypointModule } from './chunks/_@astrojs-ssr-adapter_DbPylyKV.mjs';
import { manifest } from './manifest_ChrzFpTf.mjs';

const _page0 = () => import('./pages/_image.astro.mjs');
const _page1 = () => import('./pages/api/asientos/detalle/_id_.astro.mjs');
const _page2 = () => import('./pages/api/asientos.astro.mjs');
const _page3 = () => import('./pages/api/auth.astro.mjs');
const _page4 = () => import('./pages/api/backup.astro.mjs');
const _page5 = () => import('./pages/api/clientes.astro.mjs');
const _page6 = () => import('./pages/api/cuentas.astro.mjs');
const _page7 = () => import('./pages/api/empresa.astro.mjs');
const _page8 = () => import('./pages/api/facturas/_id_.astro.mjs');
const _page9 = () => import('./pages/api/facturas.astro.mjs');
const _page10 = () => import('./pages/api/logout.astro.mjs');
const _page11 = () => import('./pages/api/notas-credito.astro.mjs');
const _page12 = () => import('./pages/api/productos.astro.mjs');
const _page13 = () => import('./pages/api/recibos.astro.mjs');
const _page14 = () => import('./pages/api/reportes/balance-general.astro.mjs');
const _page15 = () => import('./pages/api/reportes/balanza.astro.mjs');
const _page16 = () => import('./pages/api/reportes/estado-resultados.astro.mjs');
const _page17 = () => import('./pages/api/reportes/libro-diario.astro.mjs');
const _page18 = () => import('./pages/api/reportes/libro-mayor.astro.mjs');
const _page19 = () => import('./pages/api/usuarios/modulos.astro.mjs');
const _page20 = () => import('./pages/api/usuarios/permisos.astro.mjs');
const _page21 = () => import('./pages/api/usuarios.astro.mjs');
const _page22 = () => import('./pages/asientos.astro.mjs');
const _page23 = () => import('./pages/backup.astro.mjs');
const _page24 = () => import('./pages/clientes.astro.mjs');
const _page25 = () => import('./pages/cuentas.astro.mjs');
const _page26 = () => import('./pages/empresa.astro.mjs');
const _page27 = () => import('./pages/facturas.astro.mjs');
const _page28 = () => import('./pages/login.astro.mjs');
const _page29 = () => import('./pages/manual-tecnico.astro.mjs');
const _page30 = () => import('./pages/manual-usuario.astro.mjs');
const _page31 = () => import('./pages/notas-credito.astro.mjs');
const _page32 = () => import('./pages/productos.astro.mjs');
const _page33 = () => import('./pages/recibos.astro.mjs');
const _page34 = () => import('./pages/reportes.astro.mjs');
const _page35 = () => import('./pages/usuarios.astro.mjs');
const _page36 = () => import('./pages/index.astro.mjs');

const pageMap = new Map([
    ["node_modules/astro/dist/assets/endpoint/node.js", _page0],
    ["src/pages/api/asientos/detalle/[id].ts", _page1],
    ["src/pages/api/asientos.ts", _page2],
    ["src/pages/api/auth.ts", _page3],
    ["src/pages/api/backup.ts", _page4],
    ["src/pages/api/clientes.ts", _page5],
    ["src/pages/api/cuentas.ts", _page6],
    ["src/pages/api/empresa.ts", _page7],
    ["src/pages/api/facturas/[id].ts", _page8],
    ["src/pages/api/facturas.ts", _page9],
    ["src/pages/api/logout.ts", _page10],
    ["src/pages/api/notas-credito.ts", _page11],
    ["src/pages/api/productos.ts", _page12],
    ["src/pages/api/recibos.ts", _page13],
    ["src/pages/api/reportes/balance-general.ts", _page14],
    ["src/pages/api/reportes/balanza.ts", _page15],
    ["src/pages/api/reportes/estado-resultados.ts", _page16],
    ["src/pages/api/reportes/libro-diario.ts", _page17],
    ["src/pages/api/reportes/libro-mayor.ts", _page18],
    ["src/pages/api/usuarios/modulos.ts", _page19],
    ["src/pages/api/usuarios/permisos.ts", _page20],
    ["src/pages/api/usuarios.ts", _page21],
    ["src/pages/asientos.astro", _page22],
    ["src/pages/backup.astro", _page23],
    ["src/pages/clientes.astro", _page24],
    ["src/pages/cuentas.astro", _page25],
    ["src/pages/empresa.astro", _page26],
    ["src/pages/facturas.astro", _page27],
    ["src/pages/login.astro", _page28],
    ["src/pages/manual-tecnico.astro", _page29],
    ["src/pages/manual-usuario.astro", _page30],
    ["src/pages/notas-credito.astro", _page31],
    ["src/pages/productos.astro", _page32],
    ["src/pages/recibos.astro", _page33],
    ["src/pages/reportes.astro", _page34],
    ["src/pages/usuarios.astro", _page35],
    ["src/pages/index.astro", _page36]
]);
const serverIslandMap = new Map();
const _manifest = Object.assign(manifest, {
    pageMap,
    serverIslandMap,
    renderers,
    middleware: () => import('./_astro-internal_middleware.mjs')
});
const _args = {
    "mode": "standalone",
    "client": "file:///C:/Users/Usuario/OneDrive/Escritorio/Anthony%20Aguilar/SC/dist/client/",
    "server": "file:///C:/Users/Usuario/OneDrive/Escritorio/Anthony%20Aguilar/SC/dist/server/",
    "host": false,
    "port": 4321,
    "assets": "_astro"
};
const _exports = createExports(_manifest, _args);
const handler = _exports['handler'];
const startServer = _exports['startServer'];
const options = _exports['options'];
const _start = 'start';
{
	serverEntrypointModule[_start](_manifest, _args);
}

export { handler, options, pageMap, startServer };
