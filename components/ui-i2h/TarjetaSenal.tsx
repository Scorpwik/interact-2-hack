import Link from "next/link";

import "./barrido-senal.css";

import type { TareaTarjeta } from "@/lib/tipos";

import { BarraProgreso } from "./BarraProgreso";
import { Insignia } from "./Insignia";

export function TarjetaSenal({
  tarea,
  href,
}: {
  tarea: TareaTarjeta;
  href?: string;
}) {
  const vencida = tarea.estado === "vencida";
  const sobreMorado = !vencida;
  const texto = sobreMorado ? "text-texto-sobre-accion" : "text-texto";
  const meta = sobreMorado ? "text-texto-sobre-accion" : "text-texto-suave";
  const kicker = sobreMorado ? "text-texto-sobre-accion" : "text-error";
  const inner = (
    <>
      <div className="flex flex-wrap items-center gap-esp-2">
        <Insignia tipo={tarea.estado} />
        {tarea.marcas.includes("urgente") ? <Insignia tipo="urgente" /> : null}
      </div>
      <p className={`mt-esp-2 font-texto text-kicker font-semibold uppercase ${kicker}`}>
        {vencida
          ? tarea.temporizador.palabra
          : `Vence primero · ${tarea.temporizador.palabra}`}
      </p>
      <p className={`mt-esp-2 font-display text-cifra font-black uppercase leading-none ${kicker}`}>
        {tarea.temporizador.valor}
      </p>
      <h3 className={`mt-esp-2 break-words font-texto text-titulo-tarea font-semibold md:mt-esp-3 ${texto}`}>
        {tarea.nombre}
      </h3>
      <p className={`mt-esp-1 break-words font-texto text-meta ${meta}`}>
        {tarea.lugar}
      </p>
      <div className="mt-esp-2 md:mt-esp-3">
        <BarraProgreso
          marcados={tarea.pasosMarcados}
          total={tarea.pasosTotal}
        />
      </div>
    </>
  );

  const clases = vencida
    ? "barrido-senal block min-w-0 border-2 border-error border-l-esp-1 bg-tinte-vencida p-esp-4 text-texto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco md:p-esp-5"
    : "barrido-senal block min-w-0 bg-accion p-esp-4 text-texto-sobre-accion focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco md:p-esp-5";

  if (href) {
    return (
      <Link href={href} className={clases}>
        {inner}
      </Link>
    );
  }

  return <article className={clases}>{inner}</article>;
}
