import { defineMiddleware } from 'astro:middleware';
import { usuarioPorToken } from './lib/auth';
import { puede, moduloDeRuta, ADMIN_ONLY, esAdmin } from './lib/permisos';

const protegidas = ['/', '/facturas', '/notas-credito', '/recibos', '/asientos', '/cuentas', '/productos', '/clientes', '/reportes', '/empresa', '/backup', '/usuarios', '/manual-usuario', '/manual-tecnico'];

export const onRequest = defineMiddleware(async (context, next) => {
  const url = new URL(context.request.url);
  const path = url.pathname;
  const user = usuarioPorToken(context.cookies.get('token')?.value);

  if (path.startsWith('/api') && !path.startsWith('/api/auth') && !path.startsWith('/api/logout')) {
    if (!user) {
      return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
    }
    const mod = moduloDeRuta(path);
    if (mod && !puede(user, mod)) {
      return new Response(JSON.stringify({ error: 'No tiene permiso para este módulo' }), { status: 403, headers: { 'Content-Type': 'application/json' } });
    }
    return next();
  }

  const esLogin = path.startsWith('/login');
  if (protegidas.some(p => path === p) && !user) {
    return Response.redirect(new URL('/login', url), 302);
  }

  if (esLogin && user) {
    return Response.redirect(new URL('/', url), 302);
  }

  if (user && path !== '/' && path !== '/login') {
    const mod = moduloDeRuta(path);
    if (mod && (!puede(user, mod) || (ADMIN_ONLY.includes(mod) && !esAdmin(user)))) {
      return Response.redirect(new URL('/', url), 302);
    }
  }

  return next();
});