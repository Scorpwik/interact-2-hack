import type { ReactNode } from "react";

import { EstadoVacio } from "@/components/ui-i2h/EstadoVacio";
import { FilaLugar } from "@/components/ui-i2h/FilaLugar";
import type { LugarFila } from "@/lib/tipos";

export function LugaresVista({
  lugares,
  formulario,
  onEditar,
  onEliminar,
}: {
  lugares: LugarFila[];
  formulario: ReactNode;
  onEditar?: (id: string) => void;
  onEliminar?: (id: string) => void;
}) {
  return (
    <div className="flex flex-col gap-esp-4">
      <h1 className="font-display text-h1 font-black uppercase">Lugares</h1>
      <p className="font-texto text-cuerpo text-texto-suave">
        Estos nombres salen en la lista al crear o editar una tarea.
      </p>
      {formulario}
      <h2 className="font-display text-h2 font-black uppercase">Lista</h2>
      {lugares.length === 0 ? (
        <EstadoVacio mensaje="Todavía no hay lugares." />
      ) : (
        lugares.map((lugar) => (
          <FilaLugar
            key={lugar.id}
            lugar={lugar}
            onEditar={onEditar}
            onEliminar={onEliminar}
          />
        ))
      )}
    </div>
  );
}
