"use client";

import { useMemo, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

import { TiempoRealTablero } from "@/app/(admin)/tablero/tiempo-real";
import { TableroVista } from "@/components/pantallas/TableroVista";
import { filtrarPorBusqueda } from "@/lib/busqueda/tareas";
import { aplicarPlazo } from "@/lib/plazos";
import { useAhoraPlazos } from "@/lib/tiempo-real/use-ahora-plazos";
import {
  agrupar,
  contarTotales,
  type OrdenTablero,
  type TareaTablero,
} from "@/lib/tablero/agrupar";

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

function escribirOrden(pathname: string, orden: OrdenTablero) {
  const query = new URLSearchParams();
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
  const ahora = useAhoraPlazos(inicial);
  const [orden, setOrden] = useState(() => leerOrden(params.get("orden")));

  const tareas = useMemo(
    () => inicial.map((tarea) => aplicarPlazo(tarea, ahora)),
    [inicial, ahora],
  );
  const totales = useMemo(() => contarTotales(tareas), [tareas]);
  const [busqueda, setBusqueda] = useState("");
  const encontradas = useMemo(
    () => filtrarPorBusqueda(tareas, busqueda),
    [tareas, busqueda],
  );
  const grupos = useMemo(
    () => agrupar(encontradas, { orden }),
    [encontradas, orden],
  );

  function onCambiar(cambio: { orden: string }) {
    const siguienteOrden = leerOrden(cambio.orden);
    setOrden(siguienteOrden);
    escribirOrden(pathname, siguienteOrden);
  }

  return (
    <div className="w-full min-w-0">
      <TiempoRealTablero perfilId={perfilId} />
      <TableroVista
        totales={totales}
        grupos={grupos}
        orden={orden}
        onCambiar={onCambiar}
        busqueda={busqueda}
        onBuscar={setBusqueda}
      />
    </div>
  );
}
