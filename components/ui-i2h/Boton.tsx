import type { ButtonHTMLAttributes, ReactNode } from "react";

type VarianteBoton = "primario" | "secundario" | "peligro";

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

const VARIANTES: Record<VarianteBoton, string> = {
  primario:
    "bg-accion text-texto-sobre-accion hover:bg-accion-hover hover:text-texto-sobre-accion active:translate-y-px disabled:bg-borde disabled:text-texto-deshabilitado",
  secundario:
    "border-2 border-accion bg-transparent text-accion hover:bg-accion hover:text-texto-sobre-accion active:translate-y-px disabled:border-texto-deshabilitado disabled:text-texto-deshabilitado",
  peligro:
    "border-2 border-error bg-transparent text-error hover:bg-error hover:text-texto-sobre-accion active:translate-y-px disabled:border-texto-deshabilitado disabled:text-texto-deshabilitado",
};

export function Boton({
  variante,
  cargando,
  motivoDeshabilitado,
  children,
  disabled,
  className,
  type = "button",
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variante: VarianteBoton;
  cargando?: boolean;
  motivoDeshabilitado?: string;
  children: ReactNode;
}) {
  const deshabilitado = Boolean(disabled || cargando || motivoDeshabilitado);

  return (
    <span className="inline-flex flex-col items-stretch gap-esp-1">
      <button
        type={type}
        disabled={deshabilitado}
        className={`inline-flex min-h-esp-7 items-center justify-center px-esp-4 font-texto text-boton font-semibold transition-colors duration-(--mov-ui) ease-(--curva) motion-reduce:transition-none ${FOCO} ${VARIANTES[variante]} ${className ?? ""}`}
        {...rest}
      >
        {cargando ? "Guardando…" : children}
      </button>
      {motivoDeshabilitado ? (
        <span className="font-texto text-meta text-texto-suave">
          {motivoDeshabilitado}
        </span>
      ) : null}
    </span>
  );
}
