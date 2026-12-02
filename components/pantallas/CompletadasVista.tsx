import { EstadoVacio } from "@/components/ui-i2h/EstadoVacio";
import { TarjetaTarea } from "@/components/ui-i2h/TarjetaTarea";
import type { TareaTarjeta } from "@/lib/tipos";

export function CompletadasVista({ tareas }: { tareas: TareaTarjeta[] }) {
  return (
    <div className="flex flex-col gap-esp-4">
      <h1 className="font-display text-h1 font-black uppercase">Completadas</h1>
      {tareas.length === 0 ? (
        <EstadoVacio mensaje="Todavía no hay tareas completadas." />
      ) : (
        <ul className="flex flex-col gap-esp-3 md:gap-esp-4">
          {tareas.map((tarea) => (
            <li key={tarea.id} className="min-w-0">
              <TarjetaTarea tarea={tarea} href={`/tarea/${tarea.id}`} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
