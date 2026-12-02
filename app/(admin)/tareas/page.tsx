import Link from "next/link";
import { connection } from "next/server";

import { EstadoVacio } from "@/components/ui-i2h/EstadoVacio";
import { TarjetaTarea } from "@/components/ui-i2h/TarjetaTarea";
import { listarTareasTarjeta } from "@/lib/tareas/consultas";

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

export const instant = false;

export default async function PaginaTareas() {
  await connection();
  const tareas = await listarTareasTarjeta();

  return (
    <div className="mx-auto flex w-full max-w-[length:var(--ancho-contenido,1200px)] flex-col gap-esp-5">
      <div className="flex flex-wrap items-end justify-between gap-esp-3">
        <h1 className="font-display text-h1 font-black uppercase">Tareas</h1>
        <Link
          href="/tareas/nueva"
          className={`inline-flex min-h-esp-7 items-center justify-center bg-accion px-esp-4 font-texto text-boton font-semibold text-texto-sobre-accion ${FOCO}`}
        >
          Nueva tarea
        </Link>
      </div>
      {tareas.length === 0 ? (
        <EstadoVacio
          mensaje="Todavía no hay tareas."
          accion={
            <Link href="/tareas/nueva" className={`text-accion ${FOCO}`}>
              Crear la primera
            </Link>
          }
        />
      ) : (
        <ul className="grid grid-cols-1 gap-esp-4 md:grid-cols-2 lg:grid-cols-3">
          {tareas.map((tarea) => (
            <li key={tarea.id} className="min-w-0">
              <TarjetaTarea
                tarea={tarea}
                href={`/tablero/${tarea.id}?desde=tareas`}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
