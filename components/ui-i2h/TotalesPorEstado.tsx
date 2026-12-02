import type { EstadoTarea, MarcaTarea, TotalesTablero } from "@/lib/tipos";

import { Insignia } from "./Insignia";

const FILAS: { clave: keyof TotalesTablero; tipo: EstadoTarea | MarcaTarea }[] = [
  { clave: "sin_asignar", tipo: "sin_asignar" },
  { clave: "pendiente", tipo: "pendiente" },
  { clave: "en_ejecucion", tipo: "en_ejecucion" },
  { clave: "vencida", tipo: "vencida" },
  { clave: "completada", tipo: "completada" },
  { clave: "por_vencer", tipo: "por_vencer" },
];

export function TotalesPorEstado({ totales }: { totales: TotalesTablero }) {
  return (
    <ul className="flex w-full min-w-0 flex-col">
      {FILAS.map((fila) => (
        <li
          key={fila.clave}
          className="flex items-center justify-between gap-esp-2 border-b border-borde py-esp-1"
        >
          <Insignia tipo={fila.tipo} />
          <p className="shrink-0 font-texto text-meta font-semibold leading-none text-texto">
            {totales[fila.clave]}
          </p>
        </li>
      ))}
    </ul>
  );
}
