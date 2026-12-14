import { calcularEstado, calcularMarcas } from "@/lib/estados";
import { crearClienteServidor } from "@/lib/supabase/servidor";
import { formatearHora, temporizador } from "@/lib/tiempo";
import type { TareaConPlazo } from "@/lib/plazos";
import { fechaISOEnEcuador } from "@/lib/usuarios/dias";
import type {
  BloqueDisponibilidad,
  OpcionResponsable,
  PersonaResumen,
} from "@/lib/tipos";

const COLUMNAS_VISTA =
  "id, nombre, lugar, vence_en, urgente, editando_desde, completada_en, pasos_marcados, pasos_total, responsables_total, iniciada_por_nombre, completada_por_nombre" as const;

type FilaVista = {
  id: string | null;
  nombre: string | null;
  lugar: string | null;
  vence_en: string | null;
  urgente: boolean | null;
  editando_desde: string | null;
  completada_en: string | null;
  pasos_marcados: number | null;
  pasos_total: number | null;
  responsables_total: number | null;
  iniciada_por_nombre: string | null;
  completada_por_nombre: string | null;
};

function inicialesDe(nombre: string): string {
  const partes = nombre.trim().split(/\s+/).filter(Boolean);
  const letras = `${partes[0]?.[0] ?? ""}${partes[1]?.[0] ?? ""}`;
  return letras.toUpperCase() || "?";
}

function horaCorta(valor: string): string {
  return valor.slice(0, 5);
}

export function aTareaTarjeta(
  fila: FilaVista,
  responsables: PersonaResumen[],
  ahora: Date,
): TareaConPlazo | null {
  if (!fila.id || !fila.nombre || !fila.lugar || !fila.vence_en) return null;
  const venceEn = new Date(fila.vence_en);
  const completadaEn = fila.completada_en ? new Date(fila.completada_en) : null;
  const editandoDesde = fila.editando_desde
    ? new Date(fila.editando_desde)
    : null;
  const datos = {
    responsables: fila.responsables_total ?? 0,
    pasosMarcados: fila.pasos_marcados ?? 0,
    venceEn,
    ahora,
    urgente: Boolean(fila.urgente),
    editandoDesde,
    completadaEn,
  };
  return {
    id: fila.id,
    nombre: fila.nombre,
    lugar: fila.lugar,
    venceEnTexto: `vence ${formatearHora(venceEn)}`,
    estado: calcularEstado(datos),
    marcas: calcularMarcas(datos),
    temporizador: temporizador(datos, ahora),
    pasosMarcados: fila.pasos_marcados ?? 0,
    pasosTotal: fila.pasos_total ?? 0,
    responsables,
    paraTodos: Boolean(fila.urgente),
    iniciadaPor: fila.iniciada_por_nombre ?? undefined,
    completadaPor: fila.completada_por_nombre ?? undefined,
    completadaEn: completadaEn ? formatearHora(completadaEn) : undefined,
    venceEnIso: fila.vence_en,
    completadaEnIso: fila.completada_en,
    editandoDesdeIso: fila.editando_desde,
  };
}

export async function listarTareasTarjeta(
  ahora?: Date,
): Promise<TareaConPlazo[]> {
  const supabase = await crearClienteServidor();
  const instante = ahora ?? new Date();
  const { data: filas, error } = await supabase
    .from("tareas_vista")
    .select(COLUMNAS_VISTA)
    .order("vence_en", { ascending: true });

  if (error || !filas) return [];

  const ids = filas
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

  return filas
    .map((fila) =>
      aTareaTarjeta(
        fila,
        fila.id ? (porTarea.get(fila.id) ?? []) : [],
        instante,
      ),
    )
    .filter((tarea): tarea is TareaConPlazo => tarea !== null);
}

export async function obtenerTareaTarjeta(
  id: string,
  ahora?: Date,
): Promise<TareaConPlazo | null> {
  const supabase = await crearClienteServidor();
  const instante = ahora ?? new Date();
  const { data: fila } = await supabase
    .from("tareas_vista")
    .select(COLUMNAS_VISTA)
    .eq("id", id)
    .maybeSingle();
  if (!fila?.id) return null;

  const { data: asignados } = await supabase
    .from("responsables")
    .select("tarea, perfil")
    .eq("tarea", id);
  const perfilesIds = [...new Set((asignados ?? []).map((item) => item.perfil))];
  const { data: perfiles } =
    perfilesIds.length > 0
      ? await supabase
          .from("perfiles")
          .select("id, nombre, telefono")
          .in("id", perfilesIds)
      : { data: [] as { id: string; nombre: string; telefono: string }[] };
  const responsables = (perfiles ?? []).map((perfil) => ({
    id: perfil.id,
    nombre: perfil.nombre,
    iniciales: inicialesDe(perfil.nombre),
    telefono: perfil.telefono || undefined,
  }));
  return aTareaTarjeta(fila, responsables, instante);
}

export async function listarOpcionesResponsables(
  ahora?: Date,
): Promise<OpcionResponsable[]> {
  const supabase = await crearClienteServidor();
  const instante = ahora ?? new Date();
  const dia = fechaISOEnEcuador(instante);
  const { data: estudiantes, error } = await supabase
    .from("perfiles")
    .select("id, nombre")
    .eq("rol", "estudiante")
    .order("nombre");

  if (error || !estudiantes) return [];

  const ids = estudiantes.map((fila) => fila.id);
  const { data: bloques } =
    ids.length > 0
      ? await supabase
          .from("disponibilidades")
          .select("perfil, dia, desde, hasta")
          .in("perfil", ids)
      : {
          data: [] as {
            perfil: string;
            dia: string;
            desde: string;
            hasta: string;
          }[],
        };

  const porPerfil = new Map<string, BloqueDisponibilidad[]>();
  for (const bloque of bloques ?? []) {
    const lista = porPerfil.get(bloque.perfil) ?? [];
    lista.push({
      dia: bloque.dia,
      desde: horaCorta(bloque.desde),
      hasta: horaCorta(bloque.hasta),
    });
    porPerfil.set(bloque.perfil, lista);
  }

  return estudiantes.map((estudiante) => {
    const delPerfil = porPerfil.get(estudiante.id) ?? [];
    const deHoy = delPerfil.filter((bloque) => bloque.dia === dia);
    const horarios = deHoy.map(
      (bloque) => `${bloque.desde}–${bloque.hasta}`,
    );
    const disponible = deHoy.length > 0;
    return {
      id: estudiante.id,
      nombre: estudiante.nombre,
      disponibilidadTexto:
        horarios.length > 0 ? horarios.join(", ") : "Sin horario hoy",
      disponible,
      seleccionado: false,
      bloques: delPerfil,
    };
  });
}
