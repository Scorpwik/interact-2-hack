"use client";

import type { OpcionResponsable } from "@/lib/tipos";

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

export function SelectorResponsables({
  opciones,
  urgente,
  onAlternar,
}: {
  opciones: OpcionResponsable[];
  urgente: boolean;
  onAlternar: (id: string) => void;
}) {
  return (
    <fieldset className="flex flex-col gap-esp-2">
      <legend className="font-texto text-insignia font-semibold">
        Responsables
      </legend>
      <ul className="flex flex-col gap-esp-1">
        {opciones.map((opcion) => {
          const bloqueada = !opcion.disponible && !urgente;
          return (
            <li key={opcion.id}>
              <button
                type="button"
                aria-pressed={opcion.seleccionado}
                disabled={bloqueada}
                title={bloqueada ? opcion.disponibilidadTexto : undefined}
                onClick={() => onAlternar(opcion.id)}
                className={`flex min-h-esp-7 w-full items-center gap-esp-3 border-2 px-esp-3 text-left font-texto text-cuerpo disabled:text-texto-deshabilitado ${opcion.seleccionado ? "border-accion bg-superficie" : "border-borde-control bg-superficie"} ${FOCO}`}
              >
                <span
                  aria-hidden
                  className={`flex size-esp-5 shrink-0 items-center justify-center border-2 ${opcion.seleccionado ? "border-exito bg-exito text-texto-sobre-accion" : "border-borde-control"}`}
                >
                  {opcion.seleccionado ? "✓" : ""}
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="font-semibold">{opcion.nombre}</span>
                  <span className="text-meta text-texto-suave">
                    {opcion.disponibilidadTexto}
                  </span>
                </span>
              </button>
              {bloqueada ? (
                <p className="px-esp-3 pt-esp-1 font-texto text-meta text-texto-suave">
                  {opcion.disponibilidadTexto}
                </p>
              ) : null}
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
}
