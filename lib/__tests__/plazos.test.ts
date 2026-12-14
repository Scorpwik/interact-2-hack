import { describe, expect, it } from "vitest";

import {
  aplicarPlazo,
  elegirSenal,
  msHastaSiguienteCambio,
  ordenarTareasAbiertas,
  type TareaConPlazo,
} from "@/lib/plazos";
import type { TareaTarjeta } from "@/lib/tipos";

const AHORA = new Date("2026-12-02T15:00:00.000Z");

function tarjeta(
  id: string,
  venceEnIso: string,
  extras: Partial<TareaTarjeta> = {},
): TareaConPlazo {
  return {
    id,
    nombre: id,
    lugar: "Salón azul",
    venceEnTexto: "vence 10:00",
    estado: "pendiente",
    marcas: [],
    temporizador: { palabra: "Faltan", valor: "1 h", tono: "normal" },
    pasosMarcados: 0,
    pasosTotal: 2,
    responsables: [{ id: "ana", nombre: "Ana", iniciales: "AT" }],
    venceEnIso,
    ...extras,
  };
}

describe("aplicarPlazo", () => {
  it("un milisegundo antes del límite sigue a tiempo y no dice Venció", () => {
    const vence = new Date(AHORA.getTime() + 1).toISOString();
    const vista = aplicarPlazo(tarjeta("mantel", vence), AHORA);
    expect(vista.estado).toBe("pendiente");
    expect(vista.temporizador.palabra).toBe("Faltan");
    expect(vista.temporizador.valor).toBe("0 min");
  });

  it("en el instante del límite pasa a vencida y nunca dice Faltan", () => {
    const vence = AHORA.toISOString();
    const vista = aplicarPlazo(tarjeta("mantel", vence), AHORA);
    expect(vista.estado).toBe("vencida");
    expect(vista.temporizador).toEqual({
      palabra: "Venció hace",
      valor: "0 min",
      tono: "error",
    });
  });

  it("un minuto después muestra Venció hace 1 min", () => {
    const vence = new Date(AHORA.getTime() - 60_000).toISOString();
    const vista = aplicarPlazo(tarjeta("mantel", vence), AHORA);
    expect(vista.estado).toBe("vencida");
    expect(vista.temporizador).toEqual({
      palabra: "Venció hace",
      valor: "1 min",
      tono: "error",
    });
  });

  it("completada después del límite queda fuera de hora", () => {
    const vence = new Date(AHORA.getTime() - 60_000).toISOString();
    const viva = aplicarPlazo(
      {
        ...tarjeta("mantel", vence, {
          completadaEn: "10:00",
          pasosMarcados: 2,
        }),
        completadaEnIso: AHORA.toISOString(),
      },
      AHORA,
    );
    expect(viva.estado).toBe("completada");
    expect(viva.marcas).toContain("fuera_de_hora");
    expect(viva.temporizador.palabra).toBe("Completada");
  });
});

describe("ordenarTareasAbiertas", () => {
  it("pone las vencidas primero, la más vencida al frente", () => {
    const aTiempo = tarjeta("a-tiempo", "2026-12-02T16:00:00.000Z");
    const vencidaReciente = tarjeta("reciente", "2026-12-02T14:50:00.000Z");
    const vencidaAntigua = tarjeta("antigua", "2026-12-02T14:00:00.000Z");
    const masTarde = tarjeta("mas-tarde", "2026-12-02T18:00:00.000Z");
    const orden = ordenarTareasAbiertas(
      [aTiempo, vencidaReciente, masTarde, vencidaAntigua],
      AHORA,
    ).map((tarea) => tarea.id);
    expect(orden).toEqual(["antigua", "reciente", "a-tiempo", "mas-tarde"]);
    expect(elegirSenal(ordenarTareasAbiertas([aTiempo, vencidaAntigua], AHORA))?.id).toBe(
      "antigua",
    );
  });
});

describe("msHastaSiguienteCambio", () => {
  it("programa el instante exacto del vencimiento", () => {
    const espera = msHastaSiguienteCambio(
      [{ venceEnIso: new Date(AHORA.getTime() + 1500).toISOString() }],
      AHORA,
    );
    expect(espera).toBe(1500);
  });
});
