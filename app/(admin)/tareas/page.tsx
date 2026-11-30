import Link from "next/link";
import { connection } from "next/server";

import { Insignia } from "@/components/ui-i2h/Insignia";
import { listarTareasTarjeta } from "@/lib/tareas/consultas";

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

export const instant = false;

export default async function PaginaTareas() {
  await connection();
  const tareas = await listarTareasTarjeta();

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-esp-5">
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
        <p className="font-texto text-cuerpo text-texto-suave">
          Todavía no hay tareas.{" "}
          <Link href="/tareas/nueva" className={`text-accion ${FOCO}`}>
            Crear la primera
          </Link>
        </p>
      ) : (
        <ul className="flex flex-col">
          {tareas.map((tarea) => (
            <li
              key={tarea.id}
              className="flex flex-col gap-esp-2 border-b border-borde py-esp-4"
            >
              <p className="font-texto text-cuerpo font-semibold">{tarea.nombre}</p>
              <p className="font-texto text-meta text-texto-suave">
                {tarea.lugar} · {tarea.venceEnTexto}
              </p>
              <div className="flex flex-wrap gap-esp-2">
                <Insignia tipo={tarea.estado} />
                {tarea.marcas.map((marca) => (
                  <Insignia key={marca} tipo={marca} />
                ))}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
