import { aTareaTarjeta } from "@/lib/tareas/consultas";
import { crearClienteServidor } from "@/lib/supabase/servidor";
import type { TareaTablero } from "@/lib/tablero/agrupar";
import type { PersonaResumen } from "@/lib/tipos";

function inicialesDe(nombre: string): string {
  const partes = nombre.trim().split(/\s+/).filter(Boolean);
  const letras = `${partes[0]?.[0] ?? ""}${partes[1]?.[0] ?? ""}`;
  return letras.toUpperCase() || "?";
}

export async function listarTareasTablero(
  ahora?: Date,
): Promise<TareaTablero[]> {
  const supabase = await crearClienteServidor();
  const instante = ahora ?? new Date();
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
        {
          id: perfil.id,
          nombre: perfil.nombre,
          iniciales: inicialesDe(perfil.nombre),
          telefono: perfil.telefono || undefined,
        } satisfies PersonaResumen,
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

  const resultado: TareaTablero[] = [];
  for (const fila of filas ?? []) {
    const tarjeta = aTareaTarjeta(
      fila,
      fila.id ? (porTarea.get(fila.id) ?? []) : [],
      instante,
    );
    if (!tarjeta || !fila.vence_en) continue;
    resultado.push({
      ...tarjeta,
      venceEnIso: fila.vence_en,
      completadaEnIso: fila.completada_en,
      editandoDesdeIso: fila.editando_desde,
    });
  }
  return resultado;
}
