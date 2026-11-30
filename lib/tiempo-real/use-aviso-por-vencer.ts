"use client";

import { useCallback, useEffect, useRef } from "react";

import { avisar } from "@/components/ui-i2h/Avisos";
import { crearClienteNavegador } from "@/lib/supabase/cliente";
import type { Rol } from "@/lib/tipos";

const MINUTO_MS = 60_000;
const CLAVE = "i2h-aviso-por-vencer:";
const TABLAS = ["tareas", "pasos", "responsables"] as const;

type FilaVista = {
  id: string | null;
  nombre: string | null;
  vence_en: string | null;
  estado: string | null;
  responsables_total: number | null;
  urgente: boolean | null;
};

export function useAvisoPorVencer({
  rol,
  perfilId,
}: {
  rol: Rol;
  perfilId: string;
}) {
  const minutosPrevios = useRef(new Map<string, number>());

  const revisar = useCallback(async () => {
    const supabase = crearClienteNavegador();
    const { data: filas } = await supabase
      .from("tareas_vista")
      .select("id, nombre, vence_en, estado, responsables_total, urgente");

    let visibles: FilaVista[] = filas ?? [];
    if (rol !== "admin") {
      const { data: asignados } = await supabase
        .from("responsables")
        .select("tarea")
        .eq("perfil", perfilId);
      const ids = new Set((asignados ?? []).map((fila) => fila.tarea));
      visibles = visibles.filter(
        (fila) => Boolean(fila.urgente) || (fila.id != null && ids.has(fila.id)),
      );
    }

    const ahora = Date.now();
    for (const fila of visibles) {
      if (!fila.id || !fila.nombre || !fila.vence_en) continue;
      if (fila.estado === "completada" || fila.estado === "vencida") {
        minutosPrevios.current.set(fila.id, 0);
        continue;
      }
      if (rol !== "admin" && (fila.responsables_total ?? 0) === 0) continue;

      const minutos =
        (new Date(fila.vence_en).getTime() - ahora) / MINUTO_MS;
      const anterior = minutosPrevios.current.get(fila.id);
      minutosPrevios.current.set(fila.id, minutos);
      if (anterior === undefined) continue;
      if (!(anterior > 60 && minutos <= 60 && minutos > 0)) continue;

      const clave = `${CLAVE}${fila.id}`;
      if (sessionStorage.getItem(clave)) continue;
      sessionStorage.setItem(clave, "1");
      avisar({
        variante: "por_vencer",
        mensaje: `⧗ "${fila.nombre}" vence en 60 min`,
        accion: { texto: "Ver tarea", href: `/tarea/${fila.id}` },
      });
    }
  }, [perfilId, rol]);

  useEffect(() => {
    void revisar();
    const intervalo = window.setInterval(() => {
      void revisar();
    }, MINUTO_MS);

    const supabase = crearClienteNavegador();
    const canal = supabase.channel("i2h-aviso-por-vencer");
    for (const tabla of TABLAS) {
      canal.on(
        "postgres_changes",
        { event: "*", schema: "public", table: tabla },
        () => {
          void revisar();
        },
      );
    }
    canal.subscribe();

    return () => {
      window.clearInterval(intervalo);
      void supabase.removeChannel(canal);
    };
  }, [revisar]);
}
