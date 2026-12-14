"use client";

import { useEffect, useId, useRef, useState, type PointerEvent as PointerReact } from "react";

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
  const arrastre = useRef(false);
  const bloqueadoPrevio = useRef(bloqueado);
  const [progreso, setProgreso] = useState(completada ? 1 : 0);
  const [confirmar, setConfirmar] = useState(false);
  const etiquetaId = useId();
  const inerte = bloqueado || sinConexion || completada;

  useEffect(() => {
    if (bloqueadoPrevio.current && !bloqueado && !completada) {
      setProgreso(0);
    }
    bloqueadoPrevio.current = bloqueado;
  }, [bloqueado, completada]);

  function completar() {
    setProgreso(1);
    onCompletar();
  }

  function pedirConfirmacion() {
    if (inerte || arrastre.current) return;
    setConfirmar(true);
  }

  function enPointer(evento: PointerReact<HTMLButtonElement>) {
    if (inerte) return;
    const pistaEl = pistaRef.current;
    if (!pistaEl) return;
    // En celular, evita que el navegador tome el gesto como scroll y cancele el arrastre.
    evento.preventDefault();
    arrastre.current = false;
    const inicioX = evento.clientX;
    const boton = evento.currentTarget;
    boton.setPointerCapture(evento.pointerId);
    const ancho = pistaEl.clientWidth;
    const pulgar = boton.offsetWidth;
    const umbral = Math.max(pulgar * 0.25, 1);
    let completo = false;

    const mover = (ev: globalThis.PointerEvent) => {
      if (!arrastre.current && Math.abs(ev.clientX - inicioX) < umbral) return;
      arrastre.current = true;
      const rec = pistaEl.getBoundingClientRect();
      const x = ev.clientX - rec.left - pulgar / 2;
      const max = Math.max(1, ancho - pulgar);
      const ratio = Math.min(1, Math.max(0, x / max));
      setProgreso(ratio);
      if (ratio >= 0.85) {
        completo = true;
        window.removeEventListener("pointermove", mover);
        window.removeEventListener("pointerup", soltar);
        window.removeEventListener("pointercancel", soltar);
        completar();
      }
    };

    const soltar = (ev: globalThis.PointerEvent) => {
      window.removeEventListener("pointermove", mover);
      window.removeEventListener("pointerup", soltar);
      window.removeEventListener("pointercancel", soltar);
      if (completo || ev.type === "pointercancel") {
        if (!completo) setProgreso(0);
        return;
      }
      if (!arrastre.current) {
        setProgreso(0);
        window.setTimeout(pedirConfirmacion, 0);
        return;
      }
      setProgreso(0);
    };

    window.addEventListener("pointermove", mover);
    window.addEventListener("pointerup", soltar);
    window.addEventListener("pointercancel", soltar);
  }

  const texto = completada
    ? "Completada"
    : sinConexion
      ? "Sin conexión"
      : bloqueado
        ? (motivo ?? "Faltan pasos")
        : "Desliza para completar →";

  return (
    <div className="flex flex-col gap-esp-2">
      <p id={etiquetaId} className="sr-only">
        Completar tarea
      </p>
      <div
        ref={pistaRef}
        className="relative h-[length:var(--alto-paso)] touch-none select-none overflow-hidden border-2 border-borde-control"
        onClick={(evento) => {
          if ((evento.target as HTMLElement).closest("button")) return;
          window.setTimeout(pedirConfirmacion, 0);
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
          onClick={(evento) => {
            evento.stopPropagation();
            arrastre.current = false;
          }}
          onKeyDown={(evento) => {
            if (inerte) return;
            if (evento.key === "Enter" || evento.key === " ") {
              evento.preventDefault();
              window.setTimeout(() => setConfirmar(true), 0);
            }
          }}
          className={`absolute top-1/2 size-esp-7 -translate-y-1/2 touch-none select-none ${inerte ? "bg-borde" : "bg-accion"} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco`}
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
