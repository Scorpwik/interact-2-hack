"use client";

import { TiempoRealMisTareas } from "@/app/(estudiante)/mis-tareas/tiempo-real";
import { MisTareasVista } from "@/components/pantallas/MisTareasVista";
import {
  aplicarPlazo,
  elegirSenal,
  ordenarTareasAbiertas,
  type TareaConPlazo,
} from "@/lib/plazos";
import { useAhoraPlazos } from "@/lib/tiempo-real/use-ahora-plazos";
import type { Rol } from "@/lib/tipos";

export function ListaMisTareasCliente({
  abiertas,
  completadas,
  rol,
  perfilId,
}: {
  abiertas: TareaConPlazo[];
  completadas: TareaConPlazo[];
  rol: Rol;
  perfilId: string;
}) {
  const ahora = useAhoraPlazos(abiertas);
  const vivas = ordenarTareasAbiertas(abiertas, ahora);
  const senal = elegirSenal(vivas);
  const resto = vivas.filter((tarea) => tarea.id !== senal?.id);
  const terminadas = completadas.map((tarea) => aplicarPlazo(tarea, ahora));

  return (
    <>
      <TiempoRealMisTareas rol={rol} perfilId={perfilId} />
      <MisTareasVista senal={senal} tareas={resto} completadas={terminadas} />
    </>
  );
}
