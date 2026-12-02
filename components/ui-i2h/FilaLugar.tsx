import type { LugarFila } from "@/lib/tipos";

import { Boton } from "./Boton";

export function FilaLugar({
  lugar,
  onEditar,
  onEliminar,
}: {
  lugar: LugarFila;
  onEditar?: (id: string) => void;
  onEliminar?: (id: string) => void;
}) {
  return (
    <article className="flex min-w-0 flex-col gap-esp-2 border-b border-borde py-esp-4 md:flex-row md:items-center md:justify-between">
      <p className="min-w-0 break-words font-texto text-titulo-tarea font-semibold">
        {lugar.nombre}
      </p>
      <div className="flex flex-wrap gap-esp-2">
        {onEditar ? (
          <Boton variante="secundario" onClick={() => onEditar(lugar.id)}>
            Editar
          </Boton>
        ) : null}
        {onEliminar ? (
          <Boton variante="peligro" onClick={() => onEliminar(lugar.id)}>
            Eliminar
          </Boton>
        ) : null}
      </div>
    </article>
  );
}
