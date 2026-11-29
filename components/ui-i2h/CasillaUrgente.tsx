"use client";

import { Casilla } from "./Casilla";

export function CasillaUrgente({
  marcada,
  onChange,
}: {
  marcada: boolean;
  onChange: (marcada: boolean) => void;
}) {
  return (
    <Casilla
      etiqueta="Marcar como urgente"
      name="urgente"
      checked={marcada}
      onChange={(evento) => onChange(evento.target.checked)}
      ayuda="Urgente: se asigna a todos los estudiantes, estén o no disponibles"
    />
  );
}
