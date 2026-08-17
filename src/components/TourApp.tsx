import { useEffect } from 'react';

type Lado = 'top' | 'right' | 'bottom' | 'left';
type Alineacion = 'start' | 'center' | 'end';

interface PasoNuevo {
  element?: string | (() => Element | null);
  popover: {
    title: string;
    description: string;
    side?: Lado;
    align?: Alineacion;
  };
}

const TITULOS: Record<string, string> = {
  '/': 'Panel de Inicio',
  '/facturas': 'Facturación Computarizada',
  '/notas-credito': 'Notas de Crédito',
  '/recibos': 'Recibos de Caja',
  '/asientos': 'Comprobantes de Diario',
  '/cuentas': 'Catálogo de Cuentas',
  '/productos': 'Inventario',
  '/clientes': 'Clientes',
  '/reportes': 'Reportes',
  '/empresa': 'Datos de la Empresa',
  '/backup': 'Respaldos',
  '/manual-usuario': 'Manual de Usuario',
  '/manual-tecnico': 'Manual Técnico',
};

function construirPasos(ruta: string): PasoNuevo[] {
  const titulo = TITULOS[ruta] || 'Sistema Contable';
  const pasos: PasoNuevo[] = [
    {
      element: '.navbar',
      popover: {
        title: 'Barra de navegación',
        description:
          'Accede a todos los módulos del sistema desde aquí: facturación, inventario, contabilidad, reportes y más.',
        side: 'bottom',
        align: 'start',
      },
    },
    {
      element: '#tour-btn',
      popover: {
        title: 'Guía interactiva',
        description:
          'Este botón inicia o cierra la guía que estás viendo. Puedes detenerla en cualquier momento con "Finalizar" o la tecla Esc.',
        side: 'bottom',
        align: 'end',
      },
    },
  ];

  if (ruta !== '/login') {
    pasos.push({
      element: '.section-title',
      popover: {
        title: `Módulo: ${titulo}`,
        description: 'Título y acciones principales del módulo actual.',
        side: 'bottom',
        align: 'start',
      },
    });
  }

  const cta: Record<string, string> = {
    '/facturas': '+ Nueva Factura',
    '/notas-credito': '+ Nueva Nota de Crédito',
    '/recibos': '+ Nuevo Recibo',
    '/asientos': '+ Nuevo Comprobante',
    '/backup': 'Crear respaldo diario',
  };

  if (cta[ruta]) {
    pasos.push({
      element: '.btn-accent',
      popover: {
        title: 'Acción principal',
        description: `Usa "${cta[ruta]}" para registrar un nuevo documento en este módulo.`,
        side: 'bottom',
        align: 'start',
      },
    });
  }

  if (ruta === '/') {
    pasos.push({
      element: '.grid-4 .card.kpi',
      popover: {
        title: 'Indicadores',
        description: 'Resumen del sistema: facturas emitidas, ventas totales, IVA generado y asientos contables.',
        side: 'bottom',
      },
    });
    pasos.push({
      element: 'main .card table',
      popover: {
        title: 'Últimas facturas',
        description: 'Las últimas facturas emitidas en el sistema, con su estado.',
        side: 'top',
      },
    });
  }

  const lista: Record<string, string> = {
    '/facturas': 'Listado de facturas fiscales emitidas; puedes verlas o anularlas.',
    '/notas-credito': 'Notas de crédito emitidas contra facturas.',
    '/recibos': 'Recibos de caja recibidos de clientes.',
    '/asientos': 'Comprobantes de diario o asientos contables.',
    '/productos': 'Inventario de productos y servicios.',
    '/clientes': 'Registro de clientes.',
  };

  if (lista[ruta]) {
    pasos.push({
      element: '.card table',
      popover: {
        title: 'Información',
        description: lista[ruta],
        side: 'top',
      },
    });
  }

  if (ruta === '/cuentas' || ruta === '/productos' || ruta === '/clientes') {
    pasos.push({
      element: () => document.querySelectorAll('.card')[1] ?? null,
      popover: {
        title: 'Formulario de registro',
        description:
          ruta === '/cuentas'
            ? 'Aquí creas o editas cuentas del catálogo (código, nombre y naturaleza).'
            : ruta === '/productos'
              ? 'Aquí creas o editas productos del inventario.'
              : 'Aquí agregas o editas clientes.',
        side: 'top',
      },
    });
  }

  if (ruta === '/cuentas') {
    pasos.push({
      element: '.card table',
      popover: {
        title: 'Plan de cuentas',
        description: 'Catálogo de cuentas con código, nombre, naturaleza y saldos. Los códigos se usan en los asientos.',
        side: 'top',
      },
    });
  }

  if (ruta === '/reportes') {
    const titulos = ['Balanza de comprobación', 'Libro Diario', 'Libro Mayor', 'Balance General', 'Estado de Resultados'];
    titulos.forEach((t, i) => {
      pasos.push({
        element: () => document.querySelectorAll('.card')[i] ?? null,
        popover: {
          title: t,
          description: `Genera ${t.toLowerCase()} seleccionando un período de fechas.`,
          side: 'top',
        },
      });
    });
  }

  if (ruta === '/empresa') {
    pasos.push({
      element: '.card',
      popover: {
        title: 'Datos de la empresa',
        description:
          'Razón social, RUC, número de autorización DGI y porcentaje de IVA. Estos datos aparecen en las facturas impresas.',
        side: 'top',
      },
    });
  }

  pasos.push({
    element: '#tour-btn',
    popover: {
      title: 'Fin de la guía',
      description:
        'Continúa explorando los módulos desde la barra de navegación. Consulta el Manual de Usuario para más detalles.',
      side: 'bottom',
      align: 'end',
    },
  });

  return pasos;
}

export default function TourApp() {
  useEffect(() => {
    let driverRef: any = null;

    async function toggle() {
      const { driver } = await import('driver.js');
      if (driverRef && driverRef.isActive()) {
        driverRef.destroy();
        driverRef = null;
        return;
      }
      driverRef = driver({
        showProgress: true,
        progressText: 'Paso {{current}} de {{total}}',
        nextBtnText: 'Siguiente',
        prevBtnText: 'Anterior',
        doneBtnText: 'Finalizar',
        showButtons: ['next', 'previous', 'close'],
        overlayColor: 'rgba(15, 35, 60, 0.75)',
        overlayOpacity: 0.9,
        allowClose: true,
        allowKeyboardControl: true,
        skipMissingElement: true,
        smoothScroll: true,
        steps: construirPasos(window.location.pathname) as any,
      });
      driverRef.drive();
    }

    const btn = document.getElementById('tour-btn');
    btn?.addEventListener('click', toggle);
    return () => {
      btn?.removeEventListener('click', toggle);
      driverRef?.destroy();
    };
  }, []);

  return null;
}
