import type { ReactNode } from "react";

export function EstadoVacio({
  mensaje,
  accion,
}: {
  mensaje: string;
  accion?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-start gap-esp-4 py-esp-6">
      <p className="font-texto text-cuerpo">{mensaje}</p>
      {accion}
    </div>
  );
}
