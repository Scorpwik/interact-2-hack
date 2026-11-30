import { connection } from "next/server";
import Link from "next/link";

import { TiempoRealMisTareas } from "@/app/(estudiante)/mis-tareas/tiempo-real";
import { Insignia } from "@/components/ui-i2h/Insignia";
import { requiereSesion } from "@/lib/auth/sesion";
import { listarMisTareas } from "@/lib/ejecucion/consultas";
import type { TareaTarjeta } from "@/lib/tipos";

export const instant = false;

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

function FilaTarea({
  tarea,
  senal,
}: {
  tarea: TareaTarjeta;
  senal: boolean;
}) {
  return (
    <li>
      <Link
        href={`/tarea/${tarea.id}`}
        className={`flex flex-col gap-esp-2 border-2 p-esp-4 ${senal ? "border-accion bg-superficie" : "border-borde bg-superficie"} ${FOCO}`}
      >
        <p className="font-texto text-cuerpo font-semibold">{tarea.nombre}</p>
        <p className="font-texto text-meta text-texto-suave">
          {tarea.lugar} · {tarea.temporizador.palabra} {tarea.temporizador.valor}
        </p>
        <div className="flex flex-wrap gap-esp-2">
          <Insignia tipo={tarea.estado} />
          {tarea.marcas.map((marca) => (
            <Insignia key={marca} tipo={marca} />
          ))}
        </div>
      </Link>
    </li>
  );
}

export default async function PaginaMisTareas() {
  await connection();
  const perfil = await requiereSesion();
  const { senal, tareas, completadas } = await listarMisTareas(perfil.id);

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-esp-5">
      <TiempoRealMisTareas rol={perfil.rol} perfilId={perfil.id} />
      <h1 className="font-display text-h1 font-black uppercase">Mis tareas</h1>
      {tareas.length === 0 && completadas.length === 0 ? (
        <p className="font-texto text-cuerpo text-texto-suave">
          Todavía no tienes tareas.
        </p>
      ) : null}
      {tareas.length > 0 ? (
        <ul className="flex flex-col gap-esp-3">
          {tareas.map((tarea) => (
            <FilaTarea
              key={tarea.id}
              tarea={tarea}
              senal={senal?.id === tarea.id}
            />
          ))}
        </ul>
      ) : null}
      {completadas.length > 0 ? (
        <section className="flex flex-col gap-esp-3">
          <h2 className="font-display text-h2 font-bold uppercase">
            Completadas
          </h2>
          <ul className="flex flex-col gap-esp-3">
            {completadas.map((tarea) => (
              <FilaTarea key={tarea.id} tarea={tarea} senal={false} />
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
