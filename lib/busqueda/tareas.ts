import type { TareaTarjeta } from "@/lib/tipos";

/** Pasa a minúsculas y quita tildes para comparar sin importar cómo se escriba. */
export function normalizarTexto(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

type TareaBuscable = Pick<TareaTarjeta, "nombre" | "lugar"> & {
  responsables?: { nombre: string }[];
};

/** Una tarea coincide si cada palabra buscada aparece en su nombre, lugar o responsables. */
export function coincideBusqueda(tarea: TareaBuscable, busqueda: string): boolean {
  const palabras = normalizarTexto(busqueda).split(/\s+/).filter(Boolean);
  if (palabras.length === 0) return true;
  const texto = normalizarTexto(
    [tarea.nombre, tarea.lugar, ...(tarea.responsables ?? []).map((p) => p.nombre)].join(" "),
  );
  return palabras.every((palabra) => texto.includes(palabra));
}

export function filtrarPorBusqueda<T extends TareaBuscable>(tareas: T[], busqueda: string): T[] {
  if (!normalizarTexto(busqueda)) return tareas;
  return tareas.filter((tarea) => coincideBusqueda(tarea, busqueda));
}
