import { BarraBusqueda } from "@/components/ui-i2h/BarraBusqueda";
import { EstadoVacio } from "@/components/ui-i2h/EstadoVacio";
import { TarjetaSenal } from "@/components/ui-i2h/TarjetaSenal";
import { TarjetaTarea } from "@/components/ui-i2h/TarjetaTarea";
import type { TareaTarjeta } from "@/lib/tipos";

export function MisTareasVista({
  senal,
  secciones,
  completadas,
  busqueda = "",
  onBuscar,
  hayTareas,
}: {
  senal?: TareaTarjeta;
  secciones: { clave: string; titulo: string; tareas: TareaTarjeta[] }[];
  completadas: TareaTarjeta[];
  busqueda?: string;
  onBuscar?: (valor: string) => void;
  hayTareas?: boolean;
}) {
  const visibles = secciones.filter((seccion) => seccion.tareas.length > 0);
  const vacia =
    !senal && visibles.length === 0 && completadas.length === 0;

  return (
    <div className="flex w-full min-w-0 flex-col gap-esp-4 md:gap-esp-6">
      <h1 className="font-display text-h1 font-black uppercase">Mis tareas</h1>
      {onBuscar && (hayTareas ?? !vacia) ? (
        <BarraBusqueda valor={busqueda} onCambiar={onBuscar} />
      ) : null}
      {vacia ? (
        <EstadoVacio
          mensaje={
            busqueda.trim()
              ? `No hay tareas que coincidan con «${busqueda.trim()}».`
              : "Todavía no tienes tareas."
          }
        />
      ) : null}
      {senal ? (
        <TarjetaSenal tarea={senal} href={`/tarea/${senal.id}`} />
      ) : null}
      {visibles.map((seccion) => (
        <section
          key={seccion.clave}
          className="flex flex-col gap-esp-4 border-t-4 border-t-accion pt-esp-4"
        >
          <h2 className="font-display text-h2 font-black uppercase">
            {seccion.titulo} · {seccion.tareas.length}
          </h2>
          <ul className="flex flex-col gap-esp-5">
            {seccion.tareas.map((tarea) => (
              <li key={tarea.id} className="min-w-0">
                <TarjetaTarea tarea={tarea} href={`/tarea/${tarea.id}`} />
              </li>
            ))}
          </ul>
        </section>
      ))}
      {completadas.length > 0 ? (
        <section className="flex flex-col gap-esp-4 border-t-4 border-t-accion pt-esp-4">
          <h2 className="font-display text-h2 font-black uppercase">
            Completadas · {completadas.length}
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
