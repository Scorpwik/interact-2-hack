"use client";

import { useEffect, useState } from "react";

import {
  msHastaSiguienteCambio,
  type CamposPlazo,
} from "@/lib/plazos";

export function useAhoraPlazos(tareas: CamposPlazo[]): Date {
  const [ahora, setAhora] = useState(() => new Date());
  const firma = JSON.stringify(
    tareas.map((tarea) => [
      tarea.venceEnIso,
      tarea.completadaEnIso ?? "",
    ]),
  );

  useEffect(() => {
    const lista: CamposPlazo[] = (
      JSON.parse(firma) as [string, string][]
    ).map(([venceEnIso, completadaEnIso]) => ({
      venceEnIso,
      completadaEnIso: completadaEnIso || null,
    }));
    let id = 0;
    let cancelado = false;
    const programar = (desde: Date) => {
      if (cancelado) return;
      id = window.setTimeout(() => {
        const siguiente = new Date();
        setAhora(siguiente);
        programar(siguiente);
      }, msHastaSiguienteCambio(lista, desde));
    };
    programar(new Date());
    return () => {
      cancelado = true;
      window.clearTimeout(id);
    };
  }, [firma]);

  return ahora;
}
