import { describe, expect, it } from "vitest";

import { agrupar, type TareaTablero } from "@/lib/tablero/agrupar";
import type { TemporizadorVista } from "@/lib/tipos";

const temporizador: TemporizadorVista = {
  palabra: "Faltan",
  valor: "30 min",
  tono: "aviso",
};

function tarea(
  parcial: Partial<TareaTablero> &
    Pick<TareaTablero, "id" | "estado" | "marcas" | "venceEnIso">,
): TareaTablero {
  return {
    nombre: parcial.id,
    lugar: "Aula",
    venceEnTexto: "vence 10:00",
    temporizador,
    pasosMarcados: 0,
    pasosTotal: 1,
    responsables: [],
    ...parcial,
  };
}

describe("órdenes del tablero", () => {
  const pendientes: TareaTablero[] = [
    tarea({
      id: "tarde",
      estado: "pendiente",
      marcas: [],
      venceEnIso: "2026-12-02T20:00:00.000Z",
    }),
    tarea({
      id: "temprano",
      estado: "pendiente",
      marcas: [],
      venceEnIso: "2026-12-02T15:00:00.000Z",
    }),
  ];

  it("ordena por cercanía al vencimiento", () => {
    const grupos = agrupar(pendientes, { orden: "vencimiento" });
    expect(grupos[0]?.tareas.map((t) => t.id)).toEqual(["temprano", "tarde"]);
  });

  it("ordena de más reciente a más antigua", () => {
    const grupos = agrupar(pendientes, { orden: "reciente" });
    expect(grupos[0]?.tareas.map((t) => t.id)).toEqual(["tarde", "temprano"]);
  });

  it("por estado agrupa y usa cercanía dentro del grupo", () => {
    const grupos = agrupar(pendientes, { orden: "estado" });
    expect(grupos.map((g) => g.clave)).toEqual(["pendiente"]);
    expect(grupos[0]?.tareas.map((t) => t.id)).toEqual(["temprano", "tarde"]);
  });
});
