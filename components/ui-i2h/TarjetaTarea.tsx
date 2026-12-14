import Link from "next/link";

import type { TareaTarjeta } from "@/lib/tipos";

import { BarraProgreso } from "./BarraProgreso";
import { Insignia } from "./Insignia";
import { Temporizador } from "./Temporizador";

const ORDEN_MARCAS = ["urgente", "por_vencer", "en_edicion", "fuera_de_hora"] as const;

function acentoDePlazo(tarea: TareaTarjeta): string {
  if (tarea.estado === "vencida") {
    return "border-error border-l-esp-1 bg-tinte-vencida";
  }
  if (tarea.marcas.includes("por_vencer")) {
    return "border-aviso border-l-esp-1 bg-tinte-por-vencer";
  }
  if (tarea.marcas.includes("urgente")) {
    return "border-marca-urgente-fondo border-l-esp-1 bg-tinte-urgente";
  }
  if (tarea.estado === "en_ejecucion") {
    return "border-borde border-l-esp-1 border-l-exito bg-superficie";
  }
  return "border-borde bg-superficie";
}

export function TarjetaTarea({
  tarea,
  href,
}: {
  tarea: TareaTarjeta;
  href?: string;
}) {
  const enEdicion = tarea.marcas.includes("en_edicion");
  const contenido = (
    <>
      <div className="flex flex-wrap items-start justify-between gap-esp-3">
        <div className="flex min-w-0 flex-wrap gap-esp-2">
          <Insignia tipo={tarea.estado} />
          {ORDEN_MARCAS.filter((marca) => tarea.marcas.includes(marca)).map(
            (marca) => (
              <Insignia
                key={marca}
                tipo={marca}
                detalle={
                  marca === "en_edicion"
                    ? tarea.editandoPor
                    : marca === "por_vencer"
                      ? tarea.temporizador.valor
                      : undefined
                }
              />
            ),
          )}
        </div>
        <div className="ml-auto shrink-0 text-right">
          <Temporizador t={tarea.temporizador} />
        </div>
      </div>
      <h3
        className={`mt-esp-2 break-words font-texto text-titulo-tarea font-semibold md:mt-esp-3 ${tarea.estado === "completada" || enEdicion ? "text-texto-suave" : "text-texto"}`}
      >
        {tarea.nombre}
      </h3>
      <p className="mt-esp-1 break-words font-texto text-meta text-texto-suave">
        {tarea.lugar}
      </p>
      <div className="mt-esp-2 md:mt-esp-3">
        <BarraProgreso
          marcados={tarea.pasosMarcados}
          total={tarea.pasosTotal}
        />
      </div>
      <p className="mt-esp-2 font-texto text-meta text-texto-suave md:mt-esp-3">
        {tarea.estado === "completada" && tarea.completadaPor
          ? `${tarea.completadaPor}${tarea.completadaEn ? ` · ${tarea.completadaEn}` : ""}`
          : nombres(tarea)}
      </p>
    </>
  );

  const acento = acentoDePlazo(tarea);
  const hoverNeutro =
    tarea.estado === "vencida" ||
    tarea.marcas.includes("por_vencer") ||
    tarea.marcas.includes("urgente")
      ? ""
      : "hover:border-borde-control";
  const clases = `presionable block min-h-esp-7 min-w-0 border-2 p-esp-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco ${acento} ${enEdicion ? "text-texto-suave" : hoverNeutro}`;

  if (enEdicion || !href) {
    return <article className={clases}>{contenido}</article>;
  }

  return (
    <Link href={href} className={clases}>
      {contenido}
    </Link>
  );
}

function nombres(tarea: TareaTarjeta) {
  if (tarea.paraTodos) return "Todos";
  const personas = tarea.responsables;
  if (personas.length === 0) return "Sin responsables";
  const visibles = personas.slice(0, 3).map((persona) => persona.nombre);
  const resto = personas.length - 3;
  return resto > 0 ? `${visibles.join(" · ")} · +${resto}` : visibles.join(" · ");
}
