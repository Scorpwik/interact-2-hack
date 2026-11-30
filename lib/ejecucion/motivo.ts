import type { PasoVista } from "@/lib/tipos";

export function motivoCompletar(
  pasos: PasoVista[],
  observacion: string,
): string | undefined {
  const faltan = pasos.filter((paso) => !paso.marcado).length;
  const sinObservacion = observacion.trim().length === 0;
  if (faltan === 0 && !sinObservacion) return undefined;
  if (faltan > 0 && sinObservacion) {
    const unidad = faltan === 1 ? "paso" : "pasos";
    return `Faltan ${faltan} ${unidad} y la observación`;
  }
  if (faltan > 0) {
    const unidad = faltan === 1 ? "paso" : "pasos";
    return `Faltan ${faltan} ${unidad}`;
  }
  return "Falta la observación";
}
