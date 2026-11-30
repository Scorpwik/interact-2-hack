import { describe, expect, it } from "vitest";

import { estaDisponible } from "@/lib/asignacion/disponibilidad";
import type { BloqueDisponibilidad } from "@/lib/tipos";

const bloque: BloqueDisponibilidad = {
  dia: "2026-12-02",
  desde: "08:00",
  hasta: "14:00",
};

describe("estaDisponible", () => {
  it("acepta una hora dentro del bloque del mismo día en Ecuador", () => {
    expect(
      estaDisponible([bloque], new Date("2026-12-02T15:00:00.000Z")),
    ).toBe(true);
  });

  it("rechaza una hora fuera del bloque", () => {
    expect(
      estaDisponible([bloque], new Date("2026-12-02T20:00:00.000Z")),
    ).toBe(false);
  });

  it("acepta los bordes inclusive", () => {
    expect(
      estaDisponible([bloque], new Date("2026-12-02T13:00:00.000Z")),
    ).toBe(true);
    expect(
      estaDisponible([bloque], new Date("2026-12-02T19:00:00.000Z")),
    ).toBe(true);
  });

  it("rechaza otro día aunque la hora coincida", () => {
    expect(
      estaDisponible([bloque], new Date("2026-12-03T15:00:00.000Z")),
    ).toBe(false);
  });

  it("rechaza una lista vacía", () => {
    expect(estaDisponible([], new Date("2026-12-02T15:00:00.000Z"))).toBe(
      false,
    );
  });
});
