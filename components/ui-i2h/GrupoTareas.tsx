"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

import { Icono } from "./Icono";

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

export function GrupoTareas({
  titulo,
  cantidad,
  tono,
  children,
}: {
  titulo: string;
  cantidad: number;
  tono?: "aviso" | "error" | "exito" | "normal";
  children: ReactNode;
}) {
  const [abierto, setAbierto] = useState(true);
  const color =
    tono === "aviso"
      ? "text-aviso"
      : tono === "error"
        ? "text-error"
        : tono === "exito"
          ? "text-exito"
          : "text-texto";

  return (
    <section className="flex flex-col gap-esp-4 border-t-4 border-t-accion pt-esp-4">
      <h2 className={color}>
        <button
          type="button"
          aria-expanded={abierto}
          onClick={() => setAbierto((actual) => !actual)}
          className={`flex w-full min-h-esp-7 items-center gap-esp-2 text-left ${FOCO}`}
        >
          <span className="min-w-0 flex-1 font-display text-h2 font-black uppercase">
            {titulo} · {cantidad}
          </span>
          <span
            className={`inline-flex shrink-0 transition-transform duration-(--mov-ui) ease-(--curva) motion-reduce:transition-none ${abierto ? "rotate-180" : ""}`}
          >
            <Icono icono={ChevronDown} />
          </span>
        </button>
      </h2>
      {abierto ? (
        <div className="grid grid-cols-1 gap-esp-5 md:grid-cols-2 lg:grid-cols-3">
          {children}
        </div>
      ) : null}
    </section>
  );
}
