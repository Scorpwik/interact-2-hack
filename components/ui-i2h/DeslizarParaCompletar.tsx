"use client";

import { useId, useRef, useState, type PointerEvent as PointerReact } from "react";

import { DialogoConfirmar } from "./DialogoConfirmar";

export function DeslizarParaCompletar({
  bloqueado,
  motivo,
  sinConexion,
  completada,
  onCompletar,
}: {
  bloqueado: boolean;
  motivo?: string;
  sinConexion?: boolean;
  completada?: boolean;
  onCompletar: () => void;
}) {
  const pistaRef = useRef<HTMLDivElement>(null);
  const [progreso, setProgreso] = useState(completada ? 1 : 0);
  const [confirmar, setConfirmar] = useState(false);
  const etiquetaId = useId();
  const inerte = bloqueado || sinConexion || completada;

  function completar() {
    setProgreso(1);
    onCompletar();
  }

  function enPointer(evento: PointerReact<HTMLButtonElement>) {
    if (inerte) return;
    const pistaEl = pistaRef.current;
    if (!pistaEl) return;
    evento.currentTarget.setPointerCapture(evento.pointerId);
    const ancho = pistaEl.clientWidth;
    const pulgar = evento.currentTarget.offsetWidth;

    const mover = (ev: globalThis.PointerEvent) => {
      const rec = pistaEl.getBoundingClientRect();
      const x = ev.clientX - rec.left - pulgar / 2;
      const max = Math.max(1, ancho - pulgar);
      const ratio = Math.min(1, Math.max(0, x / max));
      setProgreso(ratio);
      if (ratio >= 0.85) {
        window.removeEventListener("pointermove", mover);
        completar();
      }
    };

    const soltar = () => {
      window.removeEventListener("pointermove", mover);
      window.removeEventListener("pointerup", soltar);
      setProgreso((actual) => (actual >= 0.85 ? 1 : 0));
    };

    window.addEventListener("pointermove", mover);
    window.addEventListener("pointerup", soltar);
  }

  const texto = completada
    ? "Completada"
    : sinConexion
      ? "Sin conexión"
      : bloqueado
        ? (motivo ?? "Faltan pasos y la observación")
        : "Desliza para completar →";

  return (
    <div className="flex flex-col gap-esp-2">
      <p id={etiquetaId} className="sr-only">
        Completar tarea
      </p>
      <div
        ref={pistaRef}
        className="relative h-[length:var(--alto-paso)] overflow-hidden border-2 border-borde-control"
        onPointerDown={(evento) => {
          if (inerte) return;
          if ((evento.target as HTMLElement).closest("button")) return;
          setConfirmar(true);
        }}
      >
        <div
          className="absolute inset-y-0 left-0 bg-accion"
          style={{ width: `${progreso * 100}%` }}
        />
        <p className="pointer-events-none absolute inset-0 flex items-center justify-center px-esp-7 text-center font-texto text-boton font-semibold">
          {completada ? "Completada" : texto}
        </p>
        <button
          type="button"
          aria-labelledby={etiquetaId}
          disabled={Boolean(inerte)}
          onPointerDown={enPointer}
          onKeyDown={(evento) => {
            if (inerte) return;
            if (evento.key === "Enter" || evento.key === " ") {
              evento.preventDefault();
              setConfirmar(true);
            }
          }}
          className={`absolute top-1/2 size-esp-7 -translate-y-1/2 ${inerte ? "bg-borde" : "bg-accion"} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco`}
          style={{
            left: `calc((100% - var(--tactil-min)) * ${progreso})`,
          }}
        />
      </div>
      <DialogoConfirmar
        abierto={confirmar}
        titulo="Completar tarea"
        mensaje="Vas a completar esta tarea. Confirma para seguir."
        textoConfirmar="Completar"
        variante="primario"
        onConfirmar={() => {
          setConfirmar(false);
          completar();
        }}
        onCancelar={() => setConfirmar(false)}
      />
    </div>
  );
}
