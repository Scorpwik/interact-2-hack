import type { EventoEjecucion } from "@/lib/tipos";

import { EstadoVacio } from "./EstadoVacio";

const ETIQUETA: Record<EventoEjecucion["tipo"], string> = {
  inicio: "Inició la tarea",
  paso: "Marcó un paso",
  completada: "Completó la tarea",
};

export function HistorialEjecucion({
  eventos,
}: {
  eventos: EventoEjecucion[];
}) {
  if (eventos.length === 0) {
    return <EstadoVacio mensaje="Todavía no hay actividad en esta tarea." />;
  }

  return (
    <ol className="flex flex-col gap-esp-3">
      {eventos.map((evento, indice) => (
        <li key={`${evento.tipo}-${evento.horaTexto}-${indice}`} className="border-b border-borde pb-esp-3">
          <p className="font-texto text-cuerpo">
            {evento.persona.nombre} · {ETIQUETA[evento.tipo]}
          </p>
          {evento.detalle ? (
            <p className="font-texto text-meta text-texto-suave">{evento.detalle}</p>
          ) : null}
          <p className="font-texto text-meta text-texto-suave">{evento.horaTexto}</p>
        </li>
      ))}
    </ol>
  );
}
