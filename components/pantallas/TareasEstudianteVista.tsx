import Link from "next/link";

import { EstadoVacio } from "@/components/ui-i2h/EstadoVacio";
import { GrupoTareas } from "@/components/ui-i2h/GrupoTareas";
import { TarjetaTarea } from "@/components/ui-i2h/TarjetaTarea";
import { TotalesPorEstado } from "@/components/ui-i2h/TotalesPorEstado";
import { agrupar, contarTotales, type TareaTablero } from "@/lib/tablero/agrupar";

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

export function TareasEstudianteVista({
  nombre,
  tareas,
}: {
  nombre: string;
  tareas: TareaTablero[];
}) {
  const grupos = agrupar(tareas);
  const totales = contarTotales(tareas);

  return (
    <div className="flex flex-col gap-esp-6">
      <div className="flex flex-col gap-esp-2">
        <Link href="/usuarios" className={`w-fit font-texto text-meta text-accion ${FOCO}`}>
          ← Personas
        </Link>
        <h1 className="font-display text-h1 font-black uppercase">{nombre}</h1>
        <p className="font-texto text-cuerpo text-texto-suave">
          Todas sus tareas: lo que está haciendo, lo asignado y lo completado.
        </p>
      </div>
      {tareas.length === 0 ? (
        <EstadoVacio mensaje="Este estudiante todavía no tiene tareas." />
      ) : (
        <>
          <div className="max-w-sm">
            <TotalesPorEstado totales={totales} />
          </div>
          {grupos.map((grupo) => (
            <GrupoTareas
              key={grupo.clave}
              titulo={grupo.titulo}
              cantidad={grupo.tareas.length}
              tono={
                grupo.clave === "por_vencer"
                  ? "aviso"
                  : grupo.clave === "vencida"
                    ? "error"
                    : grupo.clave === "en_ejecucion"
                      ? "exito"
                      : "normal"
              }
            >
              {grupo.tareas.map((tarea) => (
                <TarjetaTarea key={tarea.id} tarea={tarea} href={`/tablero/${tarea.id}`} />
              ))}
            </GrupoTareas>
          ))}
        </>
      )}
    </div>
  );
}
