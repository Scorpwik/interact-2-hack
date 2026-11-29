import type { LucideIcon } from "lucide-react";

type TamanioIcono = 16 | 24;

export function Icono({
  icono: Glyph,
  tamanio = 24,
  className,
}: {
  icono: LucideIcon;
  tamanio?: TamanioIcono;
  className?: string;
}) {
  return (
    <Glyph
      aria-hidden
      className={className}
      size={tamanio}
      strokeWidth={2.4}
    />
  );
}
