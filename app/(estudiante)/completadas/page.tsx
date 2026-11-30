import { connection } from "next/server";
import Link from "next/link";

import { Insignia } from "@/components/ui-i2h/Insignia";
import { requiereSesion } from "@/lib/auth/sesion";
import { listarMisTareas } from "@/lib/ejecucion/consultas";

export const instant = false;

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

export default async function PaginaCompletadas() {
  await connection();
  const perfil = await requiereSesion();
  const { completadas } = await listarMisTareas(perfil.id);

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-esp-5">
      <h1 className="font-display text-h1 font-black uppercase">Completadas</h1>
      {completadas.length === 0 ? (
        <p className="font-texto text-cuerpo text-texto-suave">
          Todavía no hay tareas completadas.
        </p>
      ) : (
        <ul className="flex flex-col gap-esp-3">
          {completadas.map((tarea) => (
            <li key={tarea.id}>
              <Link
                href={`/tarea/${tarea.id}`}
                className={`flex flex-col gap-esp-2 border-2 border-borde bg-superficie p-esp-4 ${FOCO}`}
              >
                <p className="font-texto text-cuerpo font-semibold">
                  {tarea.nombre}
                </p>
                <Insignia tipo="completada" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
