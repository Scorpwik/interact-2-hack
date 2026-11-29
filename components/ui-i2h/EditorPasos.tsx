"use client";

import { CircleAlert, Plus, X } from "lucide-react";

import { Icono } from "./Icono";

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

export function EditorPasos({
  pasos,
  onChange,
  error,
}: {
  pasos: string[];
  onChange: (pasos: string[]) => void;
  error?: string;
}) {
  const unico = pasos.length <= 1;

  return (
    <fieldset className="flex flex-col gap-esp-2">
      <legend className="font-texto text-insignia font-semibold">
        Pasos <span className="font-normal text-texto-suave">(obligatorio)</span>
      </legend>
      <ol className="flex flex-col gap-esp-2">
        {pasos.map((paso, indice) => (
          <li key={indice} className="flex items-center gap-esp-2">
            <label className="sr-only" htmlFor={`paso-${indice}`}>
              Paso {indice + 1}
            </label>
            <input
              id={`paso-${indice}`}
              name="pasos"
              value={paso}
              onChange={(evento) => {
                const siguiente = [...pasos];
                siguiente[indice] = evento.target.value;
                onChange(siguiente);
              }}
              className={`min-h-esp-7 min-w-0 flex-1 border-2 bg-superficie px-esp-3 font-texto text-cuerpo text-texto ${error ? "border-error" : "border-borde-control"} ${FOCO}`}
            />
            <button
              type="button"
              disabled={unico}
              aria-label={
                unico
                  ? "No se puede quitar el último paso"
                  : `Quitar paso ${indice + 1}`
              }
              onClick={() => {
                if (unico) return;
                onChange(pasos.filter((_, i) => i !== indice));
              }}
              className={`inline-flex size-esp-7 shrink-0 items-center justify-center border-2 border-error text-error disabled:border-texto-deshabilitado disabled:text-texto-deshabilitado ${FOCO}`}
            >
              <Icono icono={X} tamanio={24} />
            </button>
          </li>
        ))}
      </ol>
      {unico ? (
        <p className="font-texto text-meta text-texto-suave">
          Deja al menos un paso.
        </p>
      ) : null}
      {error ? (
        <p
          role="alert"
          className="flex items-center gap-esp-1 font-texto text-meta text-error"
        >
          <Icono icono={CircleAlert} tamanio={16} />
          {error}
        </p>
      ) : null}
      <button
        type="button"
        onClick={() => onChange([...pasos, ""])}
        className={`inline-flex min-h-esp-7 items-center gap-esp-2 self-start px-esp-3 font-texto text-boton font-semibold text-accion ${FOCO}`}
      >
        <Icono icono={Plus} tamanio={16} />
        Agregar paso
      </button>
    </fieldset>
  );
}
