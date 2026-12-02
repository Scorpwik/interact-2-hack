import { describe, expect, it } from "vitest";

import {
  claveDia,
  diasDeEstaSemana,
  etiquetaDeFecha,
  fechaDesdeDia,
} from "@/lib/usuarios/dias";

const lunes = new Date("2026-11-30T17:00:00.000Z");

describe("dias de la semana", () => {
  it("arma la semana en Ecuador a partir del lunes", () => {
    expect(diasDeEstaSemana(lunes)).toEqual([
      { valor: "2026-11-30", etiqueta: "Lunes" },
      { valor: "2026-12-01", etiqueta: "Martes" },
      { valor: "2026-12-02", etiqueta: "Miércoles" },
      { valor: "2026-12-03", etiqueta: "Jueves" },
      { valor: "2026-12-04", etiqueta: "Viernes" },
      { valor: "2026-12-05", etiqueta: "Sábado" },
      { valor: "2026-12-06", etiqueta: "Domingo" },
    ]);
  });

  it("traduce un nombre de día a la fecha de esta semana", () => {
    expect(fechaDesdeDia("miércoles", lunes)).toBe("2026-12-02");
    expect(fechaDesdeDia("2026-12-05", lunes)).toBe("2026-12-05");
    expect(fechaDesdeDia("hoy", lunes)).toBeNull();
  });

  it("etiqueta una fecha guardada", () => {
    expect(etiquetaDeFecha("2026-12-02")).toBe("Miércoles");
  });

  it("convierte una fecha guardada a la clave del día", () => {
    expect(claveDia("2026-12-02")).toBe("miercoles");
    expect(claveDia("Miércoles")).toBe("miercoles");
  });
});
