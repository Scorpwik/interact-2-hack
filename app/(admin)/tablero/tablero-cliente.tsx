"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { TiempoRealTablero } from "@/app/(admin)/tablero/tiempo-real";
import { TableroVista } from "@/components/pantallas/TableroVista";
import { calcularEstado, calcularMarcas } from "@/lib/estados";
import { temporizador } from "@/lib/tiempo";
import {
  agrupar,
  contarTotales,
  type OrdenTablero,
  type TareaTablero,
} from "@/lib/tablero/agrupar";

function recalcular(tareas: TareaTablero[], ahora: Date): TareaTablero[] {
  return tareas.map((tarea) => {
    const venceEn = new Date(tarea.venceEnIso);
    const datos = {
      responsables: tarea.responsables.length,
      pasosMarcados: tarea.pasosMarcados,
      venceEn,
      ahora,
      urgente: Boolean(tarea.paraTodos),
      editandoDesde: null,
      completadaEn: tarea.completadaEn ? new Date(tarea.completadaEn) : null,
    };
    return {
      ...tarea,
      estado: calcularEstado(datos),
      marcas: calcularMarcas(datos),
      temporizador: temporizador(datos, ahora),
    };
  });
}

function leerOrden(valor: string | null): OrdenTablero {
  if (
    valor === "reciente" ||
    valor === "vencimiento" ||
    valor === "estado" ||
    valor === "lugar"
  ) {
    return valor;
  }
  return "estado";
}

export function TableroCliente({
  inicial,
  perfilId,
}: {
  inicial: TareaTablero[];
  perfilId: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [ahora, setAhora] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setAhora(new Date()), 60 * 1000);
    return () => window.clearInterval(id);
  }, []);

  const porVencer = params.get("porVencer") === "1";
  const orden = leerOrden(params.get("orden"));

  const tareas = useMemo(() => recalcular(inicial, ahora), [inicial, ahora]);
  const totales = useMemo(() => contarTotales(tareas), [tareas]);
  const grupos = useMemo(
    () => agrupar(tareas, { porVencer, orden }),
    [tareas, porVencer, orden],
  );

  function onCambiar(cambio: { porVencer?: boolean; orden?: string }) {
    const siguientePorVencer = cambio.porVencer ?? porVencer;
    const siguienteOrden = leerOrden(cambio.orden ?? orden);
    const query = new URLSearchParams();
    if (siguientePorVencer) query.set("porVencer", "1");
    if (siguienteOrden !== "estado") query.set("orden", siguienteOrden);
    const texto = query.toString();
    router.replace(texto ? `${pathname}?${texto}` : pathname);
  }

  return (
    <div className="mx-auto w-full max-w-5xl">
      <TiempoRealTablero perfilId={perfilId} />
      <TableroVista
        totales={totales}
        grupos={grupos}
        porVencer={porVencer}
        orden={orden}
        onCambiar={onCambiar}
      />
    </div>
  );
}
