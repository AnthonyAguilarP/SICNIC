import { usuarioPorToken } from '../../lib/auth';
import { db } from '../../lib/db';
import { crearAsiento, anularAsiento } from '../../lib/contabilidad';

export const prerender = false;

function reqUser(cookies: any) {
  return usuarioPorToken(cookies.get('token')?.value) || null;
}

export async function GET({ cookies }: any) {
  if (!reqUser(cookies)) return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });
  const list = db.prepare(`SELECT * FROM asientos ORDER BY fecha DESC, numero DESC LIMIT 300`).all();
  return new Response(JSON.stringify(list), { status: 200 });
}

export async function POST({ request, cookies }: any) {
  if (!reqUser(cookies)) return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });
  try {
    const b = await request.json();
    const lineas = (b.lineas || []).map((l: any) => ({
      cuenta: l.cuenta,
      descripcion: l.descripcion,
      debe: Number(l.debe) || 0,
      haber: Number(l.haber) || 0,
    }));
    const debe = lineas.reduce((s: number, l: any) => s + l.debe, 0);
    const haber = lineas.reduce((s: number, l: any) => s + l.haber, 0);
    if (Math.abs(debe - haber) > 0.009) throw new Error(`Asiento desbalanceado: debe ${debe} vs haber ${haber}`);
    if (lineas.length === 0) throw new Error('El asiento no tiene partidas');

    const asientoId = crearAsiento(b.fecha, b.concepto, lineas, 'manual');
    return new Response(JSON.stringify({ id: asientoId }), { status: 201 });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}

export async function DELETE({ request, cookies }: any) {
  if (!reqUser(cookies)) return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });
  try {
    const { id } = await request.json();
    db.transaction(() => {
      const a = db.prepare(`SELECT * FROM asientos WHERE id = ?`).get(id) as any;
      if (!a) throw new Error('Asiento no encontrado');
      if (a.origen !== 'manual') throw new Error('Solo se pueden anular asientos manuales; los de facturación se anulan desde el documento');
      anularAsiento(id);
    })();
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}
