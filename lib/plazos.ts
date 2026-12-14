import { calcularEstado, calcularMarcas, type DatosEstado } from "@/lib/estados";
import { temporizador } from "@/lib/tiempo";
import type { TareaDetalle, TareaTarjeta } from "@/lib/tipos";

export type CamposPlazo = {
  venceEnIso: string;
  completadaEnIso?: string | null;
  editandoDesdeIso?: string | null;
};

export type TareaConPlazo = TareaTarjeta & CamposPlazo;
export type TareaDetalleConPlazo = TareaDetalle & CamposPlazo;

const MINUTO_MS = 60_000;

export function datosEstadoDeTarea(
  tarea: Pick<
    TareaConPlazo,
    | "responsables"
    | "pasosMarcados"
    | "paraTodos"
    | "venceEnIso"
    | "completadaEnIso"
    | "editandoDesdeIso"
  >,
  ahora: Date,
): DatosEstado {
  return {
    responsables: tarea.responsables.length,
    pasosMarcados: tarea.pasosMarcados,
    venceEn: new Date(tarea.venceEnIso),
    ahora,
    urgente: Boolean(tarea.paraTodos),
    editandoDesde: tarea.editandoDesdeIso
      ? new Date(tarea.editandoDesdeIso)
      : null,
    completadaEn: tarea.completadaEnIso
      ? new Date(tarea.completadaEnIso)
      : null,
  };
}

export function aplicarPlazo<T extends TareaConPlazo>(tarea: T, ahora: Date): T {
  const datos = datosEstadoDeTarea(tarea, ahora);
  return {
    ...tarea,
    estado: calcularEstado(datos),
    marcas: calcularMarcas(datos),
    temporizador: temporizador(datos, ahora),
  };
}

export type ClaveSeccionEstudiante = "vencida" | "por_vencer" | "pendiente";

export type SeccionEstudiante<T extends TareaConPlazo = TareaConPlazo> = {
  clave: ClaveSeccionEstudiante;
  titulo: string;
  tareas: T[];
};

const ORDEN_SECCIONES: {
  clave: ClaveSeccionEstudiante;
  titulo: string;
}[] = [
  { clave: "vencida", titulo: "Vencidas" },
  { clave: "por_vencer", titulo: "Por vencer" },
  { clave: "pendiente", titulo: "Pendientes" },
];

function esUrgente(tarea: TareaTarjeta): boolean {
  return tarea.marcas.includes("urgente") || Boolean(tarea.paraTodos);
}

function claveSeccionAbierta(tarea: TareaTarjeta): ClaveSeccionEstudiante {
  if (tarea.estado === "vencida") return "vencida";
  if (tarea.marcas.includes("por_vencer")) return "por_vencer";
  return "pendiente";
}

function compararDentroDeSeccion<T extends TareaConPlazo>(a: T, b: T): number {
  // La que ya está en ejecución siempre va primero dentro de su sección.
  const ejecucionA = a.estado === "en_ejecucion" ? 0 : 1;
  const ejecucionB = b.estado === "en_ejecucion" ? 0 : 1;
  if (ejecucionA !== ejecucionB) return ejecucionA - ejecucionB;
  const urgenteA = esUrgente(a) ? 0 : 1;
  const urgenteB = esUrgente(b) ? 0 : 1;
  if (urgenteA !== urgenteB) return urgenteA - urgenteB;
  return Date.parse(a.venceEnIso) - Date.parse(b.venceEnIso);
}

/**
 * Abiertas (no completadas) en Vencidas, Por vencer (≤ 60 min, misma
 * marca que el administrador) y Pendientes. En ejecución primero, luego urgentes; luego
 * por cercanía. En Vencidas, la más vencida primero.
 */
export function seccionarTareasAbiertas<T extends TareaConPlazo>(
  tareas: T[],
  ahora: Date,
): SeccionEstudiante<T>[] {
  const cubetas: Record<ClaveSeccionEstudiante, T[]> = {
    vencida: [],
    por_vencer: [],
    pendiente: [],
  };

  for (const tarea of tareas) {
    const viva = aplicarPlazo(tarea, ahora);
    if (viva.estado === "completada") continue;
    cubetas[claveSeccionAbierta(viva)].push(viva);
  }

  return ORDEN_SECCIONES.map(({ clave, titulo }) => ({
    clave,
    titulo,
    tareas: cubetas[clave].slice().sort(compararDentroDeSeccion),
  })).filter((seccion) => seccion.tareas.length > 0);
}

export function quitarSenalDeSecciones<T extends TareaConPlazo>(
  secciones: SeccionEstudiante<T>[],
  senalId?: string,
): SeccionEstudiante<T>[] {
  if (!senalId) return secciones;
  return secciones
    .map((seccion) => ({
      ...seccion,
      tareas: seccion.tareas.filter((tarea) => tarea.id !== senalId),
    }))
    .filter((seccion) => seccion.tareas.length > 0);
}

/**
 * Abiertas (no completadas): las secciones de «Mis tareas» aplanadas
 * (Vencidas, Por vencer, Pendientes).
 */
export function ordenarTareasAbiertas<T extends TareaConPlazo>(
  tareas: T[],
  ahora: Date,
): T[] {
  return seccionarTareasAbiertas(tareas, ahora).flatMap(
    (seccion) => seccion.tareas,
  );
}

export function elegirSenal<T extends TareaConPlazo>(abiertas: T[]): T | undefined {
  return abiertas[0];
}

export function msHastaSiguienteCambio(
  tareas: CamposPlazo[],
  ahora: Date,
): number {
  let espera = MINUTO_MS;
  for (const tarea of tareas) {
    if (tarea.completadaEnIso) continue;
    const vence = Date.parse(tarea.venceEnIso);
    if (Number.isNaN(vence)) continue;
    const delta = vence - ahora.getTime();
    if (delta > 0) {
      const resto = delta % MINUTO_MS;
      espera = Math.min(espera, resto === 0 ? MINUTO_MS : resto);
    } else {
      const vencidaHace = ahora.getTime() - vence;
      const resto = MINUTO_MS - (vencidaHace % MINUTO_MS);
      espera = Math.min(espera, resto === 0 ? MINUTO_MS : resto);
    }
  }
  return Math.max(250, espera);
}
