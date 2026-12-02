"use client";

import { Plus, X } from "lucide-react";

import type { BloqueDisponibilidad } from "@/lib/tipos";

import { Icono } from "./Icono";

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

export function EditorDisponibilidad({
  bloques,
  dias,
  onChange,
  error,
}: {
  bloques: BloqueDisponibilidad[];
  dias?: { valor: string; etiqueta: string }[];
  onChange: (bloques: BloqueDisponibilidad[]) => void;
  error?: string;
}) {
  return (
    <fieldset className="flex flex-col gap-esp-2">
      <legend className="font-texto text-insignia font-semibold">
        Disponibilidad
      </legend>
      {error ? (
        <p role="alert" className="font-texto text-meta text-error">
          {error}
        </p>
      ) : null}
      {bloques.map((bloque, indice) => (
        <div key={indice} className="flex flex-wrap items-end gap-esp-2">
          <label className="flex min-w-0 flex-1 flex-col gap-esp-1 font-texto text-meta">
            Día
            {dias && dias.length > 0 ? (
              <select
                value={bloque.dia}
                onChange={(evento) => {
                  const siguiente = [...bloques];
                  siguiente[indice] = { ...bloque, dia: evento.target.value };
                  onChange(siguiente);
                }}
                className={`min-h-esp-7 border-2 border-borde-control bg-superficie px-esp-2 text-cuerpo ${FOCO}`}
              >
                {dias.map((dia) => (
                  <option key={dia.valor} value={dia.valor}>
                    {dia.etiqueta}
                  </option>
                ))}
              </select>
            ) : (
              <input
                value={bloque.dia}
                onChange={(evento) => {
                  const siguiente = [...bloques];
                  siguiente[indice] = { ...bloque, dia: evento.target.value };
                  onChange(siguiente);
                }}
                className={`min-h-esp-7 border-2 border-borde-control bg-superficie px-esp-2 text-cuerpo ${FOCO}`}
              />
            )}
          </label>
          <label className="flex flex-col gap-esp-1 font-texto text-meta">
            Desde
            <input
              type="time"
              value={bloque.desde}
              onChange={(evento) => {
                const siguiente = [...bloques];
                siguiente[indice] = { ...bloque, desde: evento.target.value };
                onChange(siguiente);
              }}
              className={`min-h-esp-7 border-2 border-borde-control bg-superficie px-esp-2 text-cuerpo ${FOCO}`}
            />
          </label>
          <label className="flex flex-col gap-esp-1 font-texto text-meta">
            Hasta
            <input
              type="time"
              value={bloque.hasta}
              onChange={(evento) => {
                const siguiente = [...bloques];
                siguiente[indice] = { ...bloque, hasta: evento.target.value };
                onChange(siguiente);
              }}
              className={`min-h-esp-7 border-2 border-borde-control bg-superficie px-esp-2 text-cuerpo ${FOCO}`}
            />
          </label>
          <button
            type="button"
            aria-label={`Quitar bloque ${indice + 1}`}
            onClick={() => onChange(bloques.filter((_, i) => i !== indice))}
            className={`inline-flex size-esp-7 items-center justify-center border-2 border-error text-error ${FOCO}`}
          >
            <Icono icono={X} />
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() =>
          onChange([
            ...bloques,
            { dia: dias?.[0]?.valor ?? "", desde: "08:00", hasta: "18:00" },
          ])
        }
        className={`inline-flex min-h-esp-7 items-center gap-esp-2 self-start font-texto text-boton font-semibold text-accion ${FOCO}`}
      >
        <Icono icono={Plus} tamanio={16} />
        Agregar bloque
      </button>
    </fieldset>
  );
}
