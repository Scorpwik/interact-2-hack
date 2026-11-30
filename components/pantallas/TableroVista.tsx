"use client";

import { GrupoTareas } from "@/components/ui-i2h/GrupoTareas";
import { IndicadorCumplimiento } from "@/components/ui-i2h/IndicadorCumplimiento";
import { PanelFiltros } from "@/components/ui-i2h/PanelFiltros";
import { TarjetaTarea } from "@/components/ui-i2h/TarjetaTarea";
import { TotalesPorEstado } from "@/components/ui-i2h/TotalesPorEstado";
import type { TareaTarjeta, TotalesTablero } from "@/lib/tipos";

const ORDENES = [
  { clave: "vencimiento", texto: "Más cerca de vencer" },
  { clave: "reciente", texto: "Más reciente" },
  { clave: "estado", texto: "Por estado" },
  { clave: "lugar", texto: "Por lugar" },
];

export function TableroVista({
  totales,
  grupos,
  porVencer,
  orden,
  onCambiar,
  cargando,
}: {
  totales: TotalesTablero;
  grupos: { clave: string; titulo: string; tareas: TareaTarjeta[] }[];
  porVencer: boolean;
  orden: string;
  onCambiar: (cambio: { porVencer?: boolean; orden?: string }) => void;
  cargando?: boolean;
}) {
  if (cargando) {
    return (
      <div className="flex flex-col gap-esp-4" aria-busy="true">
        <div className="h-esp-9 border border-borde bg-superficie" />
        <div className="h-esp-9 border border-borde bg-superficie" />
        <p className="font-texto text-cuerpo text-texto-suave">Cargando tablero</p>
      </div>
    );
  }

  if (totales.total === 0) {
    return (
      <p className="font-texto text-cuerpo">
        Todavía no hay tareas. Crear la primera
      </p>
    );
  }

  const visibles = grupos.filter((grupo) => grupo.tareas.length > 0);
  const sinResultados = porVencer && visibles.length === 0;

  return (
    <div className="flex flex-col gap-esp-6">
      <h1 className="font-display text-h1 font-black uppercase">Tablero</h1>
      <IndicadorCumplimiento
        completadas={totales.completada}
        total={totales.total}
      />
      <TotalesPorEstado totales={totales} />
      <PanelFiltros
        porVencer={porVencer}
        orden={orden}
        ordenes={ORDENES}
        onCambiar={onCambiar}
      />
      {sinResultados ? (
        <p className="font-texto text-cuerpo">No hay tareas por vencer.</p>
      ) : (
        visibles.map((grupo) => (
          <GrupoTareas
            key={grupo.clave}
            titulo={grupo.titulo}
            cantidad={grupo.tareas.length}
            tono={
              grupo.clave === "por_vencer"
                ? "aviso"
                : grupo.clave === "vencida"
                  ? "error"
                  : "normal"
            }
          >
            {grupo.tareas.map((tarea) => (
              <TarjetaTarea
                key={tarea.id}
                tarea={tarea}
                href={`/tablero/${tarea.id}`}
              />
            ))}
          </GrupoTareas>
        ))
      )}
    </div>
  );
}
