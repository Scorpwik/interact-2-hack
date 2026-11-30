import { describe, expect, it } from "vitest";

import {
  debeAvisarHerramientaCerrada,
  textoAvisoCerrada,
} from "@/lib/notificaciones/ventana";

const ahora = new Date("2026-12-02T13:00:00.000Z");

describe("debeAvisarHerramientaCerrada", () => {
  it("avisa si vence dentro de las próximas 24 h", () => {
    expect(
      debeAvisarHerramientaCerrada(
        new Date("2026-12-03T12:00:00.000Z"),
        ahora,
        null,
      ),
    ).toBe(true);
  });

  it("no avisa si vence después de 24 h", () => {
    expect(
      debeAvisarHerramientaCerrada(
        new Date("2026-12-03T14:00:00.000Z"),
        ahora,
        null,
      ),
    ).toBe(false);
  });

  it("no avisa si ya venció", () => {
    expect(
      debeAvisarHerramientaCerrada(
        new Date("2026-12-02T12:00:00.000Z"),
        ahora,
        null,
      ),
    ).toBe(false);
  });

  it("no avisa si está completada", () => {
    expect(
      debeAvisarHerramientaCerrada(
        new Date("2026-12-02T18:00:00.000Z"),
        ahora,
        new Date("2026-12-02T12:00:00.000Z"),
      ),
    ).toBe(false);
  });
});

describe("textoAvisoCerrada", () => {
  it("nombra la tarea y la ventana de 24 h", () => {
    expect(textoAvisoCerrada("Preparar Sala 3")).toBe(
      '⧗ "Preparar Sala 3" vence en las próximas 24 h',
    );
  });
});
