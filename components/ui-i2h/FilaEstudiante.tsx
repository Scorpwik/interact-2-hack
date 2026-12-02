import Link from "next/link";

import type { EstudianteFila } from "@/lib/tipos";

export function FilaEstudiante({
  estudiante,
  href,
}: {
  estudiante: EstudianteFila;
  href?: string;
}) {
  const tareas =
    estudiante.numTareas === 0
      ? "Sin tareas"
      : estudiante.numTareas === 1
        ? "1 tarea"
        : `${estudiante.numTareas} tareas`;
  const contenido = (
    <>
      <p className="break-words font-texto text-titulo-tarea font-semibold">
        {estudiante.nombre}
      </p>
      <p className="font-texto text-meta text-texto-suave">{tareas}</p>
      <p className="font-texto text-meta text-texto-suave">
        {estudiante.disponibilidadTexto}
      </p>
      {estudiante.horasRestantesTexto ? (
        <p className="font-texto text-meta text-texto-suave">
          {estudiante.horasRestantesTexto}
        </p>
      ) : null}
    </>
  );

  const clases =
    "block min-h-esp-7 min-w-0 border-b border-borde py-esp-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

  if (href) {
    return (
      <Link href={href} className={clases}>
        {contenido}
      </Link>
    );
  }
  return <article className={clases}>{contenido}</article>;
}
