import { describe, expect, it } from "vitest";

import {
  aplicarPlazo,
  elegirSenal,
  msHastaSiguienteCambio,
  ordenarTareasAbiertas,
  quitarSenalDeSecciones,
  seccionarTareasAbiertas,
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

describe("seccionarTareasAbiertas", () => {
  it("parte en Vencidas, Por vencer y Pendientes y oculta las vacías", () => {
    const vencida = tarjeta("vencida", "2026-12-02T14:00:00.000Z");
    const porVencer = tarjeta(
      "por-vencer",
      new Date(AHORA.getTime() + 30 * 60_000).toISOString(),
    );
    const pendiente = tarjeta("pendiente", "2026-12-02T18:00:00.000Z");
    const secciones = seccionarTareasAbiertas(
      [pendiente, porVencer, vencida],
      AHORA,
    );
    expect(secciones.map((seccion) => seccion.clave)).toEqual([
      "vencida",
      "por_vencer",
      "pendiente",
    ]);
    expect(secciones.map((seccion) => seccion.titulo)).toEqual([
      "Vencidas",
      "Por vencer",
      "Pendientes",
    ]);
    expect(secciones.map((seccion) => seccion.tareas.map((tarea) => tarea.id))).toEqual(
      [["vencida"], ["por-vencer"], ["pendiente"]],
    );
  });

  it("usa la misma regla de 60 min que la marca Por vencer", () => {
    const justo = tarjeta(
      "justo",
      new Date(AHORA.getTime() + 60 * 60_000).toISOString(),
    );
    const despues = tarjeta(
      "despues",
      new Date(AHORA.getTime() + 60 * 60_000 + 1).toISOString(),
    );
    const secciones = seccionarTareasAbiertas([justo, despues], AHORA);
    expect(secciones.map((seccion) => seccion.clave)).toEqual([
      "por_vencer",
      "pendiente",
    ]);
    expect(secciones[0]?.tareas[0]?.marcas).toContain("por_vencer");
    expect(secciones[1]?.tareas[0]?.marcas).not.toContain("por_vencer");
  });

  it("deja En ejecución a tiempo en Pendientes y Por vencer si faltan ≤ 60 min", () => {
    const enCurso = tarjeta(
      "en-curso",
      "2026-12-02T18:00:00.000Z",
      { pasosMarcados: 1 },
    );
    const enCursoPorVencer = tarjeta(
      "en-curso-por-vencer",
      new Date(AHORA.getTime() + 10 * 60_000).toISOString(),
      { pasosMarcados: 1 },
    );
    const secciones = seccionarTareasAbiertas(
      [enCurso, enCursoPorVencer],
      AHORA,
    );
    expect(secciones.map((seccion) => seccion.clave)).toEqual([
      "por_vencer",
      "pendiente",
    ]);
    expect(secciones[0]?.tareas[0]?.estado).toBe("en_ejecucion");
    expect(secciones[1]?.tareas[0]?.estado).toBe("en_ejecucion");
  });

  it("pone urgentes primero y, en Vencidas, la más vencida primero", () => {
    const vencidaReciente = tarjeta("reciente", "2026-12-02T14:50:00.000Z");
    const vencidaAntigua = tarjeta("antigua", "2026-12-02T14:00:00.000Z");
    const vencidaUrgente = tarjeta("urgente-vencida", "2026-12-02T14:40:00.000Z", {
      paraTodos: true,
    });
    const pendienteTarde = tarjeta("tarde", "2026-12-02T19:00:00.000Z");
    const pendienteUrgente = tarjeta("urgente-pendiente", "2026-12-02T20:00:00.000Z", {
      paraTodos: true,
    });
    const secciones = seccionarTareasAbiertas(
      [
        pendienteTarde,
        vencidaReciente,
        pendienteUrgente,
        vencidaAntigua,
        vencidaUrgente,
      ],
      AHORA,
    );
    expect(secciones.find((seccion) => seccion.clave === "vencida")?.tareas.map((tarea) => tarea.id)).toEqual(
      ["urgente-vencida", "antigua", "reciente"],
    );
    expect(secciones.find((seccion) => seccion.clave === "pendiente")?.tareas.map((tarea) => tarea.id)).toEqual(
      ["urgente-pendiente", "tarde"],
    );
  });

  it("recalcula la sección al pasar el minuto de Por vencer", () => {
    const tarea = tarjeta(
      "mueve",
      new Date(AHORA.getTime() + 60 * 60_000 + 1).toISOString(),
    );
    expect(seccionarTareasAbiertas([tarea], AHORA)[0]?.clave).toBe("pendiente");
    const unSegundoDespues = new Date(AHORA.getTime() + 1000);
    expect(seccionarTareasAbiertas([tarea], unSegundoDespues)[0]?.clave).toBe(
      "por_vencer",
    );
    const alVencer = new Date(Date.parse(tarea.venceEnIso));
    expect(seccionarTareasAbiertas([tarea], alVencer)[0]?.clave).toBe("vencida");
  });

  it("no deja la tarea de la señal en las secciones de abajo", () => {
    const vencida = tarjeta("destacada", "2026-12-02T14:00:00.000Z");
    const pendiente = tarjeta("otra", "2026-12-02T18:00:00.000Z");
    const secciones = seccionarTareasAbiertas([vencida, pendiente], AHORA);
    const senal = elegirSenal(secciones.flatMap((seccion) => seccion.tareas));
    const resto = quitarSenalDeSecciones(secciones, senal?.id);
    expect(senal?.id).toBe("destacada");
    expect(resto.map((seccion) => seccion.clave)).toEqual(["pendiente"]);
    expect(resto[0]?.tareas.map((tarea) => tarea.id)).toEqual(["otra"]);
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

describe("orden dentro de Pendientes", () => {
  it("pone primero la tarea en ejecución aunque haya urgentes o venza después", () => {
    const tareas = [
      tarjeta("urg", "2026-12-02T18:00:00.000Z", { paraTodos: true }),
      tarjeta("pen", "2026-12-02T18:30:00.000Z"),
      tarjeta("ej", "2026-12-02T19:00:00.000Z", { estado: "en_ejecucion", pasosMarcados: 1 }),
    ];
    const pendientes = seccionarTareasAbiertas(tareas, AHORA).find((s) => s.clave === "pendiente");
    expect(pendientes?.tareas.map((t) => t.id)).toEqual(["ej", "urg", "pen"]);
  });
});
