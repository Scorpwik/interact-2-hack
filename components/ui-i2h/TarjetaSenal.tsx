import Link from "next/link";

import "./barrido-senal.css";

import type { TareaTarjeta } from "@/lib/tipos";

import { BarraProgreso } from "./BarraProgreso";

export function TarjetaSenal({
  tarea,
  href,
}: {
  tarea: TareaTarjeta;
  href?: string;
}) {
  const inner = (
    <>
      <p className="font-texto text-kicker font-semibold uppercase text-texto-sobre-accion">
        Vence primero · Faltan
      </p>
      <p className="mt-esp-2 font-display text-cifra font-black uppercase leading-none text-texto-sobre-accion">
        {tarea.temporizador.valor}
      </p>
      <h3 className="mt-esp-2 break-words font-texto text-titulo-tarea font-semibold text-texto-sobre-accion md:mt-esp-3">
        {tarea.nombre}
      </h3>
      <p className="mt-esp-1 break-words font-texto text-meta text-texto-sobre-accion">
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

  const clases =
    "barrido-senal block min-w-0 bg-accion p-esp-4 text-texto-sobre-accion focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco md:p-esp-5";

  if (href) {
    return (
      <Link href={href} className={clases}>
        {inner}
      </Link>
    );
  }

  return <article className={clases}>{inner}</article>;
}
