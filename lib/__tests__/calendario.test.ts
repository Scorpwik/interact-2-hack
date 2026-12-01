import { describe, expect, it } from "vitest";

import {
  armarLocal,
  diasEnMes,
  etiquetaLocal,
  indiceLunes,
  mesSiguiente,
  partirLocal,
  rejillaMes,
} from "@/lib/calendario";

describe("calendario", () => {
  it("sabe que el 2 de diciembre de 2026 es miércoles", () => {
    expect(indiceLunes(2026, 12, 2)).toBe(2);
    expect(etiquetaLocal("2026-12-02T10:00")).toBe("miércoles 2 dic 2026, 10:00");
  });

  it("arma y lee el mismo valor que espera el servidor", () => {
    expect(armarLocal(2026, 12, 2, 10, 0)).toBe("2026-12-02T10:00");
    expect(partirLocal("2026-12-02T10:00")).toEqual({
      anio: 2026,
      mes: 12,
      dia: 2,
      hora: 10,
      minuto: 0,
    });
    expect(partirLocal("2026-02-31T10:00")).toBeNull();
  });

  it("cuenta febrero bisiesto y deja el 1 de diciembre en martes", () => {
    expect(diasEnMes(2024, 2)).toBe(29);
    expect(diasEnMes(2026, 2)).toBe(28);
    expect(rejillaMes(2026, 12)[0]).toBe(0);
    expect(rejillaMes(2026, 12)[1]).toBe(1);
  });

  it("cambia de año al pasar de diciembre", () => {
    expect(mesSiguiente(2026, 12, 1)).toEqual({ anio: 2027, mes: 1 });
    expect(mesSiguiente(2026, 1, -1)).toEqual({ anio: 2025, mes: 12 });
  });
});
