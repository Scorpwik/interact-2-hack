import type { TareaConPlazo } from "@/lib/plazos";
import type { EstadoTarea, TareaTarjeta, TotalesTablero } from "@/lib/tipos";

export type OrdenTablero = "vencimiento" | "reciente" | "estado" | "lugar";

export type ClaveGrupo =
  | "pendiente"
  | "vencida"
  | "por_vencer"
  | "en_ejecucion"
  | "sin_asignar"
  | "completada";

export type TareaTablero = TareaConPlazo;

export const ORDEN_GRUPOS: ClaveGrupo[] = [
  "pendiente",
  "vencida",
  "por_vencer",
  "en_ejecucion",
  "sin_asignar",
  "completada",
];

export const TITULOS_GRUPO: Record<ClaveGrupo, string> = {
  pendiente: "Pendientes",
  vencida: "Vencidas",
  por_vencer: "Por vencer",
  en_ejecucion: "En ejecución",
  sin_asignar: "Sin asignar",
  completada: "Terminadas",
};

export function grupoDe(tarea: TareaTarjeta): ClaveGrupo {
  if (tarea.estado === "completada") return "completada";
  if (tarea.marcas.includes("por_vencer")) return "por_vencer";
  return tarea.estado;
}

export function contarTotales(tareas: TareaTarjeta[]): TotalesTablero {
  const totales: TotalesTablero = {
    sin_asignar: 0,
    pendiente: 0,
    en_ejecucion: 0,
    vencida: 0,
    completada: 0,
    por_vencer: 0,
    total: tareas.length,
  };
  for (const tarea of tareas) {
    const estado = tarea.estado as EstadoTarea;
    totales[estado] += 1;
    if (tarea.marcas.includes("por_vencer")) totales.por_vencer += 1;
  }
  return totales;
}

function comparar(a: TareaTablero, b: TareaTablero, orden: OrdenTablero): number {
  // La que ya está en ejecución siempre va primero dentro de su grupo.
  if (a.estado === "en_ejecucion" && b.estado !== "en_ejecucion") return -1;
  if (a.estado !== "en_ejecucion" && b.estado === "en_ejecucion") return 1;
  if (a.paraTodos && !b.paraTodos) return -1;
  if (!a.paraTodos && b.paraTodos) return 1;
  const va = Date.parse(a.venceEnIso);
  const vb = Date.parse(b.venceEnIso);
  if (orden === "reciente") return vb - va;
  return va - vb;
}

export function agrupar(
  tareas: TareaTablero[],
  opciones: { porVencer?: boolean; orden?: OrdenTablero } = {},
): { clave: string; titulo: string; tareas: TareaTablero[] }[] {
  const orden = opciones.orden ?? "vencimiento";
  const filtradas = opciones.porVencer
    ? tareas.filter((tarea) => tarea.marcas.includes("por_vencer"))
    : tareas;

  if (orden === "lugar") {
    const cubetas = new Map<string, TareaTablero[]>();
    for (const tarea of filtradas) {
      const clave = tarea.lugar.trim() || "Sin lugar";
      const lista = cubetas.get(clave) ?? [];
      lista.push(tarea);
      cubetas.set(clave, lista);
    }
    return [...cubetas.entries()]
      .sort((a, b) => a[0].localeCompare(b[0], "es"))
      .map(([lugar, lista]) => ({
        clave: `lugar:${lugar}`,
        titulo: lugar,
        tareas: lista.slice().sort((a, b) => comparar(a, b, "vencimiento")),
      }));
  }

  const cubetas = new Map<ClaveGrupo, TareaTablero[]>();
  for (const clave of ORDEN_GRUPOS) cubetas.set(clave, []);
  for (const tarea of filtradas) {
    // En el Tablero, las que están en ejecución se muestran dentro de Pendientes (primero).
    const grupo = grupoDe(tarea);
    cubetas.get(grupo === "en_ejecucion" ? "pendiente" : grupo)?.push(tarea);
  }

  return ORDEN_GRUPOS.map((clave) => ({
    clave,
    titulo: TITULOS_GRUPO[clave],
    tareas: (cubetas.get(clave) ?? []).slice().sort((a, b) => comparar(a, b, orden)),
  })).filter((grupo) => grupo.tareas.length > 0);
}
