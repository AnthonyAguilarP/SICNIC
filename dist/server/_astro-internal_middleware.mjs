import { e as defineMiddleware, s as sequence } from './chunks/render-context_Dnud6E5Z.mjs';
import { u as usuarioPorToken } from './chunks/auth_BQdw0LtR.mjs';
import { m as moduloDeRuta, a as puede, A as ADMIN_ONLY, e as esAdmin } from './chunks/permisos_D7pfKjLo.mjs';
import 'es-module-lexer';
import './chunks/astro-designed-error-pages_BDrogFlY.mjs';
import '@astrojs/internal-helpers/path';
import 'cookie';

const protegidas = ["/", "/facturas", "/notas-credito", "/recibos", "/asientos", "/cuentas", "/productos", "/clientes", "/reportes", "/empresa", "/backup", "/usuarios", "/manual-usuario", "/manual-tecnico"];
const onRequest$1 = defineMiddleware(async (context, next) => {
  const url = new URL(context.request.url);
  const path = url.pathname;
  const user = usuarioPorToken(context.cookies.get("token")?.value);
  if (path.startsWith("/api") && !path.startsWith("/api/auth") && !path.startsWith("/api/logout")) {
    if (!user) {
      return new Response(JSON.stringify({ error: "No autorizado" }), { status: 401, headers: { "Content-Type": "application/json" } });
    }
    const mod = moduloDeRuta(path);
    if (mod && !puede(user, mod)) {
      return new Response(JSON.stringify({ error: "No tiene permiso para este módulo" }), { status: 403, headers: { "Content-Type": "application/json" } });
    }
    return next();
  }
  const esLogin = path.startsWith("/login");
  if (protegidas.some((p) => path === p) && !user) {
    return Response.redirect(new URL("/login", url), 302);
  }
  if (esLogin && user) {
    return Response.redirect(new URL("/", url), 302);
  }
  if (user && path !== "/" && path !== "/login") {
    const mod = moduloDeRuta(path);
    if (mod && (!puede(user, mod) || ADMIN_ONLY.includes(mod) && !esAdmin(user))) {
      return Response.redirect(new URL("/", url), 302);
    }
  }
  return next();
});

const onRequest = sequence(
	
	onRequest$1
	
);

export { onRequest };
