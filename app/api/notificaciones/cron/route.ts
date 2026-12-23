import { NextResponse } from "next/server";

import { enviarPush } from "@/lib/notificaciones/enviar";
import {
  debeAvisarHerramientaCerrada,
  textoAvisoCerrada,
} from "@/lib/notificaciones/ventana";
import { crearClienteAdmin } from "@/lib/supabase/admin";

export async function GET(peticion: Request) {
  const secreto = process.env.CRON_SECRET;
  const auth = peticion.headers.get("authorization");
  const cronVercel = peticion.headers.get("x-vercel-cron") === "1";
  if (!cronVercel && (!secreto || auth !== `Bearer ${secreto}`)) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const admin = crearClienteAdmin();
  const ahora = new Date();
  const { data: filas } = await admin
    .from("tareas_vista")
    .select("id, nombre, vence_en, completada_en, responsables_total, urgente");

  const { data: suscripciones } = await admin
    .from("suscripciones_push")
    .select("id, perfil, endpoint");

  const { data: perfiles } = await admin
    .from("perfiles")
    .select("id, rol, es_demo");
  const rolDe = new Map((perfiles ?? []).map((p) => [p.id, p.rol]));
  const demoDe = new Map(
    (perfiles ?? []).map((p) => [p.id, Boolean((p as { es_demo?: boolean }).es_demo)]),
  );

  const { data: responsables } = await admin
    .from("responsables")
    .select("tarea, perfil");

  // Ámbito de cada tarea: los avisos no cruzan entre datos reales y de prueba.
  const { data: ambitos } = await admin.from("tareas").select("id, es_demo");
  const tareaDemo = new Map(
    (ambitos ?? []).map((t) => [t.id, Boolean((t as { es_demo?: boolean }).es_demo)]),
  );
  const porTarea = new Map<string, Set<string>>();
  for (const fila of responsables ?? []) {
    const set = porTarea.get(fila.tarea) ?? new Set();
    set.add(fila.perfil);
    porTarea.set(fila.tarea, set);
  }

  let enviados = 0;
  for (const tarea of filas ?? []) {
    if (!tarea.id || !tarea.nombre || !tarea.vence_en) continue;
    if (
      !debeAvisarHerramientaCerrada(
        new Date(tarea.vence_en),
        ahora,
        tarea.completada_en ? new Date(tarea.completada_en) : null,
      )
    ) {
      continue;
    }
    const asignados = porTarea.get(tarea.id) ?? new Set();
    const esDemo = tareaDemo.get(tarea.id) ?? false;
    for (const sub of suscripciones ?? []) {
      if ((demoDe.get(sub.perfil) ?? false) !== esDemo) continue;
      const rol = rolDe.get(sub.perfil);
      const esAdmin = rol === "admin";
      const esResponsable = asignados.has(sub.perfil) || Boolean(tarea.urgente);
      if (!esAdmin && !esResponsable) continue;
      if (!esAdmin && (tarea.responsables_total ?? 0) === 0) continue;

      const { error } = await admin.from("avisos_por_vencer_enviados").insert({
        tarea: tarea.id,
        suscripcion: sub.id,
      });
      if (error) continue;

      const cuerpo = textoAvisoCerrada(tarea.nombre);
      const ok = await enviarPush({
        endpoint: sub.endpoint,
        cuerpo,
      });
      if (ok) enviados += 1;
    }
  }

  return NextResponse.json({ ok: true, enviados });
}
