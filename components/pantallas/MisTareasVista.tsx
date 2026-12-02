import { EstadoVacio } from "@/components/ui-i2h/EstadoVacio";
import { TarjetaSenal } from "@/components/ui-i2h/TarjetaSenal";
import { TarjetaTarea } from "@/components/ui-i2h/TarjetaTarea";
import type { TareaTarjeta } from "@/lib/tipos";

export function MisTareasVista({
  senal,
  tareas,
  completadas,
}: {
  senal?: TareaTarjeta;
  tareas: TareaTarjeta[];
  completadas: TareaTarjeta[];
}) {
  const vacia = !senal && tareas.length === 0 && completadas.length === 0;

  return (
    <div className="flex w-full min-w-0 flex-col gap-esp-4 md:gap-esp-6">
      <h1 className="font-display text-h1 font-black uppercase">Mis tareas</h1>
      {vacia ? (
        <EstadoVacio mensaje="Todavía no tienes tareas." />
      ) : null}
      {senal ? (
        <TarjetaSenal tarea={senal} href={`/tarea/${senal.id}`} />
      ) : null}
      <ul className="flex flex-col gap-esp-5">
        {tareas.map((tarea) => (
          <li key={tarea.id} className="min-w-0">
            <TarjetaTarea tarea={tarea} href={`/tarea/${tarea.id}`} />
          </li>
        ))}
      </ul>
      {completadas.length > 0 ? (
        <section className="flex flex-col gap-esp-4 border-t-4 border-t-accion pt-esp-4">
          <p className="kicker">Completadas</p>
          <h2 className="font-display text-h2 font-black uppercase">
            Completadas
          </h2>
          <ul className="flex flex-col gap-esp-5">
            {completadas.map((tarea) => (
              <li key={tarea.id} className="min-w-0">
                <TarjetaTarea tarea={tarea} href={`/tarea/${tarea.id}`} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
