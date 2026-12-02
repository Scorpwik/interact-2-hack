import type { PasoVista } from "@/lib/tipos";

export function motivoCompletar(
  pasos: PasoVista[],
  _observacion?: string,
): string | undefined {
  const faltan = pasos.filter((paso) => !paso.marcado).length;
  if (faltan === 0) return undefined;
  const unidad = faltan === 1 ? "paso" : "pasos";
  return `Faltan ${faltan} ${unidad}`;
}
