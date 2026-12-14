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

/**
 * Abiertas (no completadas): primero las vencidas, la más vencida
 * (hora límite más antigua) primero; luego las que siguen a tiempo,
 * por hora límite más cercana.
 */
export function ordenarTareasAbiertas<T extends TareaConPlazo>(
  tareas: T[],
  ahora: Date,
): T[] {
  return tareas
    .map((tarea) => aplicarPlazo(tarea, ahora))
    .filter((tarea) => tarea.estado !== "completada")
    .sort((a, b) => {
      const rangoA = a.estado === "vencida" ? 0 : 1;
      const rangoB = b.estado === "vencida" ? 0 : 1;
      if (rangoA !== rangoB) return rangoA - rangoB;
      return Date.parse(a.venceEnIso) - Date.parse(b.venceEnIso);
    });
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
