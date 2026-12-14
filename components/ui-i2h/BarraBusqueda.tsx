"use client";

import { Search, X } from "lucide-react";

import { Icono } from "./Icono";

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

export function BarraBusqueda({
  valor,
  onCambiar,
  etiqueta = "Buscar tareas",
  placeholder = "Busca por nombre, lugar o responsable",
}: {
  valor: string;
  onCambiar: (valor: string) => void;
  etiqueta?: string;
  placeholder?: string;
}) {
  return (
    <div role="search" className="relative w-full">
      <label htmlFor="buscar-tareas" className="sr-only">
        {etiqueta}
      </label>
      <span className="pointer-events-none absolute inset-y-0 left-0 flex min-w-esp-7 items-center justify-center text-texto-suave">
        <Icono icono={Search} />
      </span>
      <input
        id="buscar-tareas"
        type="search"
        value={valor}
        onChange={(evento) => onCambiar(evento.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        className={`min-h-esp-7 w-full border-2 border-borde-control bg-superficie pl-esp-7 pr-esp-7 font-texto text-cuerpo text-texto placeholder:text-texto-suave [&::-webkit-search-cancel-button]:hidden ${FOCO}`}
      />
      {valor ? (
        <button
          type="button"
          onClick={() => onCambiar("")}
          aria-label="Borrar búsqueda"
          className={`absolute inset-y-0 right-0 flex min-w-esp-7 items-center justify-center text-texto-suave hover:text-texto ${FOCO}`}
        >
          <Icono icono={X} />
        </button>
      ) : null}
    </div>
  );
}
