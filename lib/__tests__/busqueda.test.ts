import { describe, expect, it } from "vitest";

import { coincideBusqueda, filtrarPorBusqueda, normalizarTexto } from "@/lib/busqueda/tareas";

const tareas = [
  { id: "1", nombre: "Colocar mantel en mesa", lugar: "Salón azul", responsables: [{ nombre: "Joshua" }] },
  { id: "2", nombre: "Colocar Monitores", lugar: "hayek", responsables: [] },
];

describe("búsqueda de tareas", () => {
  it("ignora mayúsculas y tildes", () => {
    expect(normalizarTexto("  SALÓN ")).toBe("salon");
    expect(coincideBusqueda(tareas[0], "salon")).toBe(true);
  });

  it("busca por nombre, lugar y responsable", () => {
    expect(filtrarPorBusqueda(tareas, "monitores").map((t) => t.id)).toEqual(["2"]);
    expect(filtrarPorBusqueda(tareas, "hayek").map((t) => t.id)).toEqual(["2"]);
    expect(filtrarPorBusqueda(tareas, "joshua").map((t) => t.id)).toEqual(["1"]);
  });

  it("exige todas las palabras y devuelve todo si está vacío", () => {
    expect(filtrarPorBusqueda(tareas, "colocar mesa").map((t) => t.id)).toEqual(["1"]);
    expect(filtrarPorBusqueda(tareas, "   ")).toHaveLength(2);
  });
});
