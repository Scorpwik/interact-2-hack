"use client";

import { useMemo, useState } from "react";

import { TiempoRealMisTareas } from "@/app/(estudiante)/mis-tareas/tiempo-real";
import { BarraBusqueda } from "@/components/ui-i2h/BarraBusqueda";
import { EstadoVacio } from "@/components/ui-i2h/EstadoVacio";
import { GrupoTareas } from "@/components/ui-i2h/GrupoTareas";
import { TarjetaTarea } from "@/components/ui-i2h/TarjetaTarea";
import { filtrarPorBusqueda } from "@/lib/busqueda/tareas";
import { aplicarPlazo, type TareaConPlazo } from "@/lib/plazos";
import { agrupar } from "@/lib/tablero/agrupar";
import { useAhoraPlazos } from "@/lib/tiempo-real/use-ahora-plazos";
import type { Rol } from "@/lib/tipos";

/** Tareas abiertas del estudiante agrupadas por lugar, igual que en el Tablero del admin. */
export function PorLugarCliente({
  abiertas,
  rol,
  perfilId,
}: {
  abiertas: TareaConPlazo[];
  rol: Rol;
  perfilId: string;
}) {
  const ahora = useAhoraPlazos(abiertas);
  const [busqueda, setBusqueda] = useState("");

  const grupos = useMemo(() => {
    const vivas = abiertas
      .map((tarea) => aplicarPlazo(tarea, ahora))
      .filter((tarea) => tarea.estado !== "completada");
    return agrupar(filtrarPorBusqueda(vivas, busqueda), { orden: "lugar" });
  }, [abiertas, ahora, busqueda]);

  return (
    <div className="flex w-full min-w-0 flex-col gap-esp-4 md:gap-esp-6">
      <TiempoRealMisTareas rol={rol} perfilId={perfilId} />
      <h1 className="font-display text-h1 font-black uppercase">Por lugar</h1>
      {abiertas.length === 0 ? (
        <EstadoVacio mensaje="No tienes tareas abiertas." />
      ) : (
        <>
          <BarraBusqueda valor={busqueda} onCambiar={setBusqueda} />
          {grupos.length === 0 ? (
            <EstadoVacio mensaje={`No hay tareas que coincidan con «${busqueda.trim()}».`} />
          ) : null}
          {grupos.map((grupo) => (
            <GrupoTareas key={grupo.clave} titulo={grupo.titulo} cantidad={grupo.tareas.length}>
              {grupo.tareas.map((tarea) => (
                <TarjetaTarea key={tarea.id} tarea={tarea} href={`/tarea/${tarea.id}`} />
              ))}
            </GrupoTareas>
          ))}
        </>
      )}
    </div>
  );
}
