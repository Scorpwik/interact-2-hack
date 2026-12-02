"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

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
      editandoDesde: tarea.editandoDesdeIso
        ? new Date(tarea.editandoDesdeIso)
        : null,
      completadaEn: tarea.completadaEnIso
        ? new Date(tarea.completadaEnIso)
        : null,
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
  return "vencimiento";
}

function escribirFiltros(
  pathname: string,
  porVencer: boolean,
  orden: OrdenTablero,
) {
  const query = new URLSearchParams();
  if (porVencer) query.set("porVencer", "1");
  if (orden !== "vencimiento") query.set("orden", orden);
  const texto = query.toString();
  const url = texto ? `${pathname}?${texto}` : pathname;
  window.history.replaceState(window.history.state, "", url);
}

export function TableroCliente({
  inicial,
  perfilId,
}: {
  inicial: TareaTablero[];
  perfilId: string;
}) {
  const pathname = usePathname();
  const params = useSearchParams();
  const [ahora, setAhora] = useState(() => new Date());
  const [porVencer, setPorVencer] = useState(
    () => params.get("porVencer") === "1",
  );
  const [orden, setOrden] = useState(() => leerOrden(params.get("orden")));

  useEffect(() => {
    const id = window.setInterval(() => setAhora(new Date()), 60 * 1000);
    return () => window.clearInterval(id);
  }, []);

  const tareas = useMemo(() => recalcular(inicial, ahora), [inicial, ahora]);
  const totales = useMemo(() => contarTotales(tareas), [tareas]);
  const grupos = useMemo(
    () => agrupar(tareas, { porVencer, orden }),
    [tareas, porVencer, orden],
  );

  function onCambiar(cambio: { porVencer?: boolean; orden?: string }) {
    const cambiaOrden = cambio.orden !== undefined;
    const siguientePorVencer = cambiaOrden
      ? false
      : (cambio.porVencer ?? porVencer);
    const siguienteOrden = leerOrden(cambio.orden ?? orden);
    setPorVencer(siguientePorVencer);
    setOrden(siguienteOrden);
    escribirFiltros(pathname, siguientePorVencer, siguienteOrden);
  }

  return (
    <div className="w-full min-w-0">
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
