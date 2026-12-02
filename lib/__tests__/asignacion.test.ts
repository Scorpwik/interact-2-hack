import { describe, expect, it } from "vitest";

import {
  estaDisponible,
  opcionesSegunVence,
} from "@/lib/asignacion/disponibilidad";
import type { BloqueDisponibilidad, OpcionResponsable } from "@/lib/tipos";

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

  it("rechaza otro día de la semana aunque la hora coincida", () => {
    expect(
      estaDisponible([bloque], new Date("2026-12-03T15:00:00.000Z")),
    ).toBe(false);
  });

  it("acepta el mismo día de la semana la semana siguiente", () => {
    expect(
      estaDisponible([bloque], new Date("2026-12-09T15:00:00.000Z")),
    ).toBe(true);
  });

  it("rechaza una lista vacía", () => {
    expect(estaDisponible([], new Date("2026-12-02T15:00:00.000Z"))).toBe(
      false,
    );
  });
});

describe("opcionesSegunVence", () => {
  const luis: OpcionResponsable = {
    id: "luis",
    nombre: "Luis Mena",
    disponibilidadTexto: "08:00–14:00",
    disponible: true,
    seleccionado: false,
    bloques: [bloque],
  };

  it("deshabilita a quien no cubre las 18:30 (R28)", () => {
    const [resultado] = opcionesSegunVence([luis], "2026-12-02T18:30", false);
    expect(resultado?.disponible).toBe(false);
    expect(resultado?.disponibilidadTexto).toBe("No cubre 18:30");
  });

  it("deja a todos si la tarea es urgente", () => {
    const [resultado] = opcionesSegunVence([luis], "2026-12-02T18:30", true);
    expect(resultado?.disponible).toBe(true);
  });

  it("dice Sin horario ese día si no hay bloque ese día de la semana", () => {
    const [resultado] = opcionesSegunVence([luis], "2026-12-03T10:00", false);
    expect(resultado?.disponible).toBe(false);
    expect(resultado?.disponibilidadTexto).toBe("Sin horario ese día");
  });
});
