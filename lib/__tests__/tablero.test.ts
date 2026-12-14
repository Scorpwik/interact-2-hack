import { describe, expect, it } from "vitest";

import {
  agrupar,
  contarTotales,
  grupoDe,
  type TareaTablero,
} from "@/lib/tablero/agrupar";
import type { EstadoTarea, MarcaTarea, TemporizadorVista } from "@/lib/tipos";

const temporizador: TemporizadorVista = {
  palabra: "Faltan",
  valor: "30 min",
  tono: "aviso",
};

function tarea(
  parcial: Partial<TareaTablero> & Pick<TareaTablero, "id" | "estado" | "marcas" | "venceEnIso">,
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

describe("grupoDe", () => {
  it("manda por vencer a su grupo aunque el estado sea pendiente", () => {
    const t = tarea({
      id: "1",
      estado: "pendiente",
      marcas: ["por_vencer"],
      venceEnIso: "2026-12-02T15:00:00.000Z",
    });
    expect(grupoDe(t)).toBe("por_vencer");
  });

  it("deja completada en terminadas aunque tenga marcas", () => {
    const t = tarea({
      id: "2",
      estado: "completada",
      marcas: ["fuera_de_hora"],
      venceEnIso: "2026-12-02T15:00:00.000Z",
    });
    expect(grupoDe(t)).toBe("completada");
  });

  it("usa el estado cuando no es por vencer", () => {
    const t = tarea({
      id: "3",
      estado: "en_ejecucion",
      marcas: ["urgente"],
      venceEnIso: "2026-12-02T15:00:00.000Z",
    });
    expect(grupoDe(t)).toBe("en_ejecucion");
  });
});

describe("agrupar", () => {
  const muestra: TareaTablero[] = [
    tarea({
      id: "pend",
      estado: "pendiente",
      marcas: [],
      venceEnIso: "2026-12-02T18:00:00.000Z",
    }),
    tarea({
      id: "pv",
      estado: "pendiente",
      marcas: ["por_vencer"],
      venceEnIso: "2026-12-02T15:30:00.000Z",
    }),
    tarea({
      id: "ven",
      estado: "vencida",
      marcas: [],
      venceEnIso: "2026-12-02T12:00:00.000Z",
    }),
    tarea({
      id: "ej",
      estado: "en_ejecucion",
      marcas: [],
      venceEnIso: "2026-12-02T19:00:00.000Z",
    }),
    tarea({
      id: "sa",
      estado: "sin_asignar",
      marcas: [],
      venceEnIso: "2026-12-02T20:00:00.000Z",
    }),
    tarea({
      id: "ok",
      estado: "completada",
      marcas: [],
      venceEnIso: "2026-12-02T10:00:00.000Z",
    }),
    tarea({
      id: "urg",
      estado: "pendiente",
      marcas: [],
      paraTodos: true,
      venceEnIso: "2026-12-02T21:00:00.000Z",
    }),
  ];

  it("respeta el orden de R31 y no duplica por vencer", () => {
    const grupos = agrupar(muestra);
    expect(grupos.map((g) => g.clave)).toEqual([
      "en_ejecucion",
      "pendiente",
      "vencida",
      "por_vencer",
      "sin_asignar",
      "completada",
    ]);
    const ids = grupos.flatMap((g) => g.tareas.map((t) => t.id));
    expect(ids).toHaveLength(7);
    expect(grupos.find((g) => g.clave === "por_vencer")?.tareas.map((t) => t.id)).toEqual([
      "pv",
    ]);
  });

  it("muestra En ejecución como la primera sección del tablero", () => {
    const grupos = agrupar(muestra);
    expect(grupos[0]?.clave).toBe("en_ejecucion");
    expect(grupos[0]?.tareas.map((t) => t.id)).toEqual(["ej"]);
  });

  it("pone urgentes primero dentro del grupo", () => {
    const grupos = agrupar(muestra);
    const pendientes = grupos.find((g) => g.clave === "pendiente")?.tareas ?? [];
    expect(pendientes.map((t) => t.id)).toEqual(["urg", "pend"]);
  });

  it("filtra por vencer", () => {
    const grupos = agrupar(muestra, { porVencer: true });
    expect(grupos).toHaveLength(1);
    expect(grupos[0]?.tareas.map((t) => t.id)).toEqual(["pv"]);
  });
});

describe("contarTotales", () => {
  it("cuenta por estado y aparte las por vencer (R33)", () => {
    const tareas = [
      tarea({
        id: "a",
        estado: "pendiente" as EstadoTarea,
        marcas: ["por_vencer"] as MarcaTarea[],
        venceEnIso: "2026-12-02T15:00:00.000Z",
      }),
      tarea({
        id: "b",
        estado: "completada",
        marcas: [],
        venceEnIso: "2026-12-02T10:00:00.000Z",
      }),
    ];
    expect(contarTotales(tareas)).toEqual({
      sin_asignar: 0,
      pendiente: 1,
      en_ejecucion: 0,
      vencida: 0,
      completada: 1,
      por_vencer: 1,
      total: 2,
    });
  });
});
