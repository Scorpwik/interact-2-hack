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
    <ul className="grid grid-cols-2 gap-esp-3 md:grid-cols-3 lg:grid-cols-6">
      {FILAS.map((fila) => (
        <li key={fila.clave} className="flex flex-col gap-esp-2 border border-borde p-esp-3">
          <p className="font-display text-temporizador font-black text-texto">
            {totales[fila.clave]}
          </p>
          <Insignia tipo={fila.tipo} />
        </li>
      ))}
    </ul>
  );
}
