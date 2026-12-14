import { BarraBusqueda } from "@/components/ui-i2h/BarraBusqueda";
import { GrupoTareas } from "@/components/ui-i2h/GrupoTareas";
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
        <GrupoTareas
          key={seccion.clave}
          titulo={seccion.titulo}
          cantidad={seccion.tareas.length}
          tono={
            seccion.clave === "vencida"
              ? "error"
              : seccion.clave === "por_vencer"
                ? "aviso"
                : "normal"
          }
        >
          {seccion.tareas.map((tarea) => (
            <TarjetaTarea key={tarea.id} tarea={tarea} href={`/tarea/${tarea.id}`} />
          ))}
        </GrupoTareas>
      ))}
      {completadas.length > 0 ? (
        <GrupoTareas titulo="Completadas" cantidad={completadas.length}>
          {completadas.map((tarea) => (
            <TarjetaTarea key={tarea.id} tarea={tarea} href={`/tarea/${tarea.id}`} />
          ))}
        </GrupoTareas>
      ) : null}
    </div>
  );
}
