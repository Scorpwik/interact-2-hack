"use client";

import { Check, Circle, Lock } from "lucide-react";

import type { PasoVista } from "@/lib/tipos";

import { Icono } from "./Icono";

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

export function ItemChecklist({
  paso,
  sinConexion,
  soloLectura,
  onAlternar,
}: {
  paso: PasoVista;
  sinConexion?: boolean;
  soloLectura?: boolean;
  onAlternar: (id: string, marcado: boolean) => void;
}) {
  const bloqueado = Boolean(sinConexion || soloLectura);

  return (
    <div
      role="checkbox"
      aria-checked={paso.marcado}
      aria-disabled={bloqueado || undefined}
      tabIndex={bloqueado ? -1 : 0}
      onClick={() => {
        if (bloqueado) return;
        onAlternar(paso.id, !paso.marcado);
      }}
      onKeyDown={(evento) => {
        if (bloqueado) return;
        if (evento.key === " " || evento.key === "Enter") {
          evento.preventDefault();
          onAlternar(paso.id, !paso.marcado);
        }
      }}
      className={`marca-paso flex min-h-[length:var(--alto-paso)] items-center gap-esp-3 border-b border-borde px-esp-2 ${FOCO} ${sinConexion ? "text-texto-suave" : "active:bg-borde"}`}
    >
      <span
        aria-hidden
        className={`marca-paso flex size-esp-6 shrink-0 items-center justify-center border-2 ${paso.marcado && !sinConexion ? "border-exito bg-exito text-texto-sobre-accion" : "border-borde-control"}`}
      >
        {sinConexion ? (
          <Icono icono={Lock} tamanio={16} />
        ) : paso.marcado ? (
          <Icono icono={Check} tamanio={16} className="aparece-marca" />
        ) : soloLectura ? (
          <Icono icono={Circle} tamanio={16} />
        ) : null}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block break-words font-texto text-cuerpo">
          {paso.texto}
        </span>
        {paso.marcado && paso.marcadoPor ? (
          <span className="aparece-marca block font-texto text-meta text-texto-suave">
            {paso.marcadoPor}
            {paso.marcadoEn ? ` · ${paso.marcadoEn}` : ""}
          </span>
        ) : null}
        {sinConexion ? (
          <span className="block font-texto text-meta text-texto-suave">
            Sin conexión
          </span>
        ) : null}
      </span>
    </div>
  );
}
