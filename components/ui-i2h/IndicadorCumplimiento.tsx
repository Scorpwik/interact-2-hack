"use client";

import { useEffect, useState } from "react";

export function IndicadorCumplimiento({
  completadas,
  total,
}: {
  completadas: number;
  total: number;
}) {
  const pct = total === 0 ? 0 : Math.round((completadas / total) * 100);
  const [cifra, setCifra] = useState(0);

  useEffect(() => {
    const reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducir) {
      setCifra(pct);
      return;
    }

    const raw = getComputedStyle(document.documentElement)
      .getPropertyValue("--mov-barrido")
      .trim();
    const duracion = Number.parseFloat(raw) || 0;
    if (duracion <= 0) {
      setCifra(pct);
      return;
    }

    setCifra(0);
    let marco = 0;
    const inicio = performance.now();
    const tick = (ahora: number) => {
      const t = Math.min(1, (ahora - inicio) / duracion);
      const eased = 1 - (1 - t) ** 3;
      setCifra(Math.round(pct * eased));
      if (t < 1) {
        marco = requestAnimationFrame(tick);
      }
    };
    marco = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(marco);
  }, [pct]);

  return (
    <div className="flex items-center gap-esp-4">
      <div
        className="progreso-circular relative size-esp-10 shrink-0 md:size-[calc(var(--esp-10)+var(--esp-7))]"
        style={{
          borderRadius: "var(--radio-circulo)",
          ["--cumplimiento" as string]: `${pct}%`,
        }}
        aria-hidden
      >
        <span
          className="absolute inset-esp-2 flex items-center justify-center whitespace-nowrap bg-superficie font-display text-temporizador font-black leading-none text-exito md:text-h1"
          style={{ borderRadius: "var(--radio-circulo)" }}
        >
          {cifra} %
        </span>
      </div>
      <p className="font-texto text-cuerpo">
        {completadas} de {total} tareas completadas
      </p>
    </div>
  );
}
