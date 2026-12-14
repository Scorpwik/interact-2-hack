"use client";

import { TiempoRealMisTareas } from "@/app/(estudiante)/mis-tareas/tiempo-real";
import { MisTareasVista } from "@/components/pantallas/MisTareasVista";
import {
  aplicarPlazo,
  elegirSenal,
  quitarSenalDeSecciones,
  seccionarTareasAbiertas,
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
  const secciones = seccionarTareasAbiertas(abiertas, ahora);
  const senal = elegirSenal(secciones.flatMap((seccion) => seccion.tareas));
  const resto = quitarSenalDeSecciones(secciones, senal?.id);
  const terminadas = completadas.map((tarea) => aplicarPlazo(tarea, ahora));

  return (
    <>
      <TiempoRealMisTareas rol={rol} perfilId={perfilId} />
      <MisTareasVista senal={senal} secciones={resto} completadas={terminadas} />
    </>
  );
}
