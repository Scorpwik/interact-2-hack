import Image from "next/image";
import Link from "next/link";

import { capturas } from "./capturas";

export default function PaginaRevision() {
  return (
    <main className="mx-auto flex w-full max-w-[length:var(--ancho-contenido,1200px)] flex-col gap-esp-6 px-esp-4 py-esp-5 text-texto">
      <p className="font-texto text-kicker font-semibold uppercase tracking-[0.2em] text-accion">
        Revisión
      </p>
      <h1 className="font-display text-h1 font-black uppercase">Apartados</h1>
      <p className="max-w-[40rem] font-texto text-cuerpo text-texto-suave">
        Capturas de cada parte de la herramienta. Las pantallas de adentro usan
        datos de ejemplo del catálogo.
      </p>
      <Link
        href="/catalogo"
        className="font-texto text-cuerpo text-accion focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
      >
        Volver al catálogo
      </Link>
      {capturas.map((item, indice) => (
        <section
          key={item.archivo}
          className="flex flex-col gap-esp-3 border-b border-borde pb-esp-6"
        >
          <h2 className="font-display text-h2 font-black uppercase">{item.titulo}</h2>
          <Image
            src={`/revision/${item.archivo}`}
            alt={item.titulo}
            width={item.ancho}
            height={item.alto}
            priority={indice < 2}
            className="h-auto w-full border-2 border-borde"
          />
        </section>
      ))}
    </main>
  );
}
