import { describe, expect, it } from "vitest";

import { minutosDisponiblesRestantes, textoHorasRestantes } from "@/lib/usuarios/horas";

const bloques = [
  { dia: "2026-12-02", desde: "08:00", hasta: "14:00" },
];

describe("minutosDisponiblesRestantes", () => {
  it("cuenta el resto del bloque si ahora está dentro", () => {
    expect(
      minutosDisponiblesRestantes(bloques, new Date("2026-12-02T15:00:00.000Z")),
    ).toBe(240);
  });

  it("cuenta el bloque entero si todavía no empieza", () => {
    expect(
      minutosDisponiblesRestantes(bloques, new Date("2026-12-02T12:00:00.000Z")),
    ).toBe(360);
  });

  it("es cero si el bloque ya pasó", () => {
    expect(
      minutosDisponiblesRestantes(bloques, new Date("2026-12-02T20:00:00.000Z")),
    ).toBe(0);
  });
});

describe("textoHorasRestantes", () => {
  it("usa Le quedan y textoDuracion", () => {
    expect(
      textoHorasRestantes(bloques, new Date("2026-12-02T15:00:00.000Z")),
    ).toBe("Le quedan 4 h");
  });
});
