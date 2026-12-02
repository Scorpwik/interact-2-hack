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
    <div className="mx-auto flex w-full max-w-[length:var(--ancho-contenido,1200px)] flex-col gap-esp-6">
      <h1 className="font-display text-h1 font-black uppercase">Mis tareas</h1>
      {vacia ? (
        <EstadoVacio mensaje="Todavía no tienes tareas." />
      ) : null}
      {senal ? (
        <TarjetaSenal tarea={senal} href={`/tarea/${senal.id}`} />
      ) : null}
      <ul className="flex flex-col gap-esp-4">
        {tareas.map((tarea) => (
          <li key={tarea.id} className="min-w-0">
            <TarjetaTarea tarea={tarea} href={`/tarea/${tarea.id}`} />
          </li>
        ))}
      </ul>
      {completadas.length > 0 ? (
        <section className="flex flex-col gap-esp-4">
          <h2 className="font-display text-h2 font-black uppercase">
            Completadas
          </h2>
          <ul className="flex flex-col gap-esp-4">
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
