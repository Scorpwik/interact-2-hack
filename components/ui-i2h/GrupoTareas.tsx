import type { ReactNode } from "react";

export function GrupoTareas({
  titulo,
  cantidad,
  tono,
  children,
}: {
  titulo: string;
  cantidad: number;
  tono?: "aviso" | "error" | "normal";
  children: ReactNode;
}) {
  const color =
    tono === "aviso"
      ? "text-aviso"
      : tono === "error"
        ? "text-error"
        : "text-texto";

  return (
    <section className="flex flex-col gap-esp-4">
      <h2 className={`font-display text-h2 font-black uppercase ${color}`}>
        {titulo} · {cantidad}
      </h2>
      <div className="grid grid-cols-1 gap-esp-4 md:grid-cols-2 lg:grid-cols-3">
        {children}
      </div>
    </section>
  );
}
