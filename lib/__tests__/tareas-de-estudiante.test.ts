import { describe, expect, it } from "vitest";

import type { TareaTablero } from "@/lib/tablero/agrupar";
import { filtrarTareasDe } from "@/lib/usuarios/filtrarTareasDe";

const ana = { id: "ana", nombre: "Ana", iniciales: "A" };
const luis = { id: "luis", nombre: "Luis", iniciales: "L" };

function t(id: string, parcial: Partial<TareaTablero>): TareaTablero {
  return {
    id,
    nombre: id,
    lugar: "Aula",
    venceEnIso: "2026-12-02T15:00:00.000Z",
    venceEnTexto: "",
    temporizador: { palabra: "Faltan", valor: "1 h", tono: "normal" },
    pasosMarcados: 0,
    pasosTotal: 1,
    estado: "pendiente",
    marcas: [],
    responsables: [],
    ...parcial,
  } as TareaTablero;
}

describe("filtrarTareasDe", () => {
  it("incluye en ejecución, pendientes, vencidas y completadas del estudiante", () => {
    const tareas = [
      t("eje", { estado: "en_ejecucion", responsables: [ana] }),
      t("pen", { estado: "pendiente", responsables: [ana, luis] }),
      t("ven", { estado: "vencida", responsables: [ana] }),
      t("com", { estado: "completada", responsables: [ana] }),
      t("otra", { estado: "pendiente", responsables: [luis] }),
    ];
    expect(filtrarTareasDe(tareas, "ana").map((x) => x.id)).toEqual([
      "eje",
      "pen",
      "ven",
      "com",
    ]);
  });

  it("suma las urgentes abiertas para todos, pero no las completadas ajenas", () => {
    const tareas = [
      t("urg", { estado: "pendiente", paraTodos: true }),
      t("urgHecha", { estado: "completada", paraTodos: true, responsables: [luis] }),
    ];
    expect(filtrarTareasDe(tareas, "ana").map((x) => x.id)).toEqual(["urg"]);
  });
});
