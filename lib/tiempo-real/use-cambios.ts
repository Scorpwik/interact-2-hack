"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { crearClienteNavegador } from "@/lib/supabase/cliente";

const TABLAS = ["tareas", "pasos", "responsables", "observaciones"] as const;
const RETRASO_MS = 250;

export function useCambiosTiempoReal() {
  const router = useRouter();

  useEffect(() => {
    const supabase = crearClienteNavegador();
    let temporizador: number | undefined;

    const refrescar = () => {
      window.clearTimeout(temporizador);
      temporizador = window.setTimeout(() => {
        router.refresh();
      }, RETRASO_MS);
    };

    const canal = supabase.channel("i2h-cambios");
    for (const tabla of TABLAS) {
      canal.on(
        "postgres_changes",
        { event: "*", schema: "public", table: tabla },
        refrescar,
      );
    }
    canal.subscribe();

    return () => {
      window.clearTimeout(temporizador);
      void supabase.removeChannel(canal);
    };
  }, [router]);
}
