import { crearClienteServidor } from "@/lib/supabase/servidor";
import { formatearHora } from "@/lib/tiempo";
import type { EventoEjecucion, PersonaResumen } from "@/lib/tipos";

function personaDe(id: string | null, nombre: string | null): PersonaResumen {
  const texto = nombre?.trim() || "Alguien";
  const partes = texto.split(/\s+/).filter(Boolean);
  const iniciales = `${partes[0]?.[0] ?? ""}${partes[1]?.[0] ?? ""}`.toUpperCase() || "?";
  return { id: id ?? texto, nombre: texto, iniciales };
}

export async function listarEventosEjecucion(
  tareaId: string,
): Promise<EventoEjecucion[]> {
  const supabase = await crearClienteServidor();
  const { data: fila } = await supabase
    .from("tareas_vista")
    .select(
      "iniciada_por, iniciada_en, iniciada_por_nombre, completada_por, completada_en, completada_por_nombre",
    )
    .eq("id", tareaId)
    .maybeSingle();

  const eventos: EventoEjecucion[] = [];
  if (fila?.iniciada_en) {
    eventos.push({
      tipo: "inicio",
      persona: personaDe(fila.iniciada_por, fila.iniciada_por_nombre),
      horaTexto: formatearHora(new Date(fila.iniciada_en)),
    });
  }

  const { data: pasos } = await supabase
    .from("pasos")
    .select("texto, marcado_en, marcado_por, marcado_por_nombre, orden")
    .eq("tarea", tareaId)
    .order("orden");

  for (const paso of pasos ?? []) {
    if (!paso.marcado_en) continue;
    eventos.push({
      tipo: "paso",
      persona: personaDe(paso.marcado_por, paso.marcado_por_nombre),
      horaTexto: formatearHora(new Date(paso.marcado_en)),
      detalle: paso.texto,
    });
  }

  if (fila?.completada_en) {
    eventos.push({
      tipo: "completada",
      persona: personaDe(fila.completada_por, fila.completada_por_nombre),
      horaTexto: formatearHora(new Date(fila.completada_en)),
    });
  }

  return eventos;
}
