import { aTareaTarjeta } from "@/lib/tareas/consultas";
import { elegirSenal, ordenarTareasAbiertas, type TareaConPlazo, type TareaDetalleConPlazo } from "@/lib/plazos";
import { crearClienteServidor } from "@/lib/supabase/servidor";
import { formatearHora } from "@/lib/tiempo";
import type {
  ObservacionVista,
  PasoVista,
  PersonaResumen,
} from "@/lib/tipos";

function inicialesDe(nombre: string): string {
  const partes = nombre.trim().split(/\s+/).filter(Boolean);
  const letras = `${partes[0]?.[0] ?? ""}${partes[1]?.[0] ?? ""}`;
  return letras.toUpperCase() || "?";
}

function aPersona(id: string, nombre: string, telefono?: string): PersonaResumen {
  return {
    id,
    nombre,
    iniciales: inicialesDe(nombre),
    telefono: telefono || undefined,
  };
}

export async function listarMisTareas(perfilId: string): Promise<{
  senal?: TareaConPlazo;
  tareas: TareaConPlazo[];
  completadas: TareaConPlazo[];
}> {
  const supabase = await crearClienteServidor();
  const ahora = new Date();
  const { data: filas } = await supabase
    .from("tareas_vista")
    .select(
      "id, nombre, lugar, vence_en, urgente, editando_desde, completada_en, pasos_marcados, pasos_total, responsables_total, iniciada_por_nombre, completada_por_nombre",
    )
    .order("vence_en", { ascending: true });

  const ids = (filas ?? [])
    .map((fila) => fila.id)
    .filter((id): id is string => Boolean(id));

  const porTarea = new Map<string, PersonaResumen[]>();
  if (ids.length > 0) {
    const { data: asignados } = await supabase
      .from("responsables")
      .select("tarea, perfil")
      .in("tarea", ids);
    const perfilesIds = [
      ...new Set((asignados ?? []).map((fila) => fila.perfil)),
    ];
    const { data: perfiles } =
      perfilesIds.length > 0
        ? await supabase
            .from("perfiles")
            .select("id, nombre, telefono")
            .in("id", perfilesIds)
        : { data: [] as { id: string; nombre: string; telefono: string }[] };
    const porId = new Map(
      (perfiles ?? []).map((perfil) => [
        perfil.id,
        aPersona(perfil.id, perfil.nombre, perfil.telefono),
      ]),
    );
    for (const fila of asignados ?? []) {
      const persona = porId.get(fila.perfil);
      if (!persona) continue;
      const lista = porTarea.get(fila.tarea) ?? [];
      lista.push(persona);
      porTarea.set(fila.tarea, lista);
    }
  }

  const tarjetas: { tarea: TareaConPlazo; completadaIso: string }[] = [];
  for (const fila of filas ?? []) {
    const tarjeta = aTareaTarjeta(
      fila,
      fila.id ? (porTarea.get(fila.id) ?? []) : [],
      ahora,
    );
    if (!tarjeta) continue;
    tarjetas.push({ tarea: tarjeta, completadaIso: fila.completada_en ?? "" });
  }

  const propias = tarjetas.filter(
    (item) =>
      item.tarea.paraTodos ||
      item.tarea.responsables.some((persona) => persona.id === perfilId),
  );
  const abiertas = ordenarTareasAbiertas(
    propias.map((item) => item.tarea),
    ahora,
  );
  const completadas = propias
    .filter((item) => item.tarea.estado === "completada")
    .sort((a, b) => a.completadaIso.localeCompare(b.completadaIso))
    .reverse()
    .map((item) => item.tarea);

  const senal = elegirSenal(abiertas);

  return { senal, tareas: abiertas, completadas };
}

export async function obtenerDetalleTarea(
  id: string,
): Promise<TareaDetalleConPlazo | null> {
  const supabase = await crearClienteServidor();
  const ahora = new Date();
  const { data: fila } = await supabase
    .from("tareas_vista")
    .select(
      "id, nombre, lugar, vence_en, urgente, editando_desde, completada_en, pasos_marcados, pasos_total, responsables_total, iniciada_por_nombre, completada_por_nombre, descripcion",
    )
    .eq("id", id)
    .maybeSingle();

  if (!fila?.id) return null;

  const { data: asignados } = await supabase
    .from("responsables")
    .select("perfil")
    .eq("tarea", id);
  const perfilesIds = (asignados ?? []).map((filaAsignado) => filaAsignado.perfil);
  const { data: perfiles } =
    perfilesIds.length > 0
      ? await supabase
          .from("perfiles")
          .select("id, nombre, telefono")
          .in("id", perfilesIds)
      : { data: [] as { id: string; nombre: string; telefono: string }[] };
  const responsables = (perfiles ?? []).map((perfil) =>
    aPersona(perfil.id, perfil.nombre, perfil.telefono),
  );

  const tarjeta = aTareaTarjeta(fila, responsables, ahora);
  if (!tarjeta) return null;

  const { data: pasosFila } = await supabase
    .from("pasos")
    .select("id, texto, marcado_en, marcado_por_nombre, orden")
    .eq("tarea", id)
    .order("orden");

  const pasos: PasoVista[] = (pasosFila ?? []).map((paso) => ({
    id: paso.id,
    texto: paso.texto,
    marcado: Boolean(paso.marcado_en),
    marcadoPor: paso.marcado_por_nombre ?? undefined,
    marcadoEn: paso.marcado_en
      ? formatearHora(new Date(paso.marcado_en))
      : undefined,
  }));

  const { data: observacionesFila } = await supabase
    .from("observaciones")
    .select("id, autor_nombre, texto, creada_en")
    .eq("tarea", id)
    .order("creada_en");

  const observaciones: ObservacionVista[] = (observacionesFila ?? []).map(
    (filaObservacion) => ({
      id: filaObservacion.id,
      autor: filaObservacion.autor_nombre,
      texto: filaObservacion.texto,
      hora: formatearHora(new Date(filaObservacion.creada_en)),
    }),
  );

  return {
    ...tarjeta,
    descripcion: fila.descripcion ?? undefined,
    pasos,
    companeros: responsables,
    observaciones,
  };
}
