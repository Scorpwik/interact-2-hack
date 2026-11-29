import type { InputHTMLAttributes } from "react";
import { CircleAlert } from "lucide-react";

import { Icono } from "./Icono";

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

export function Casilla({
  etiqueta,
  name,
  obligatorio,
  ayuda,
  error,
  className,
  ...rest
}: Omit<InputHTMLAttributes<HTMLInputElement>, "name" | "type"> & {
  etiqueta: string;
  name: string;
  obligatorio?: boolean;
  ayuda?: string;
  error?: string;
}) {
  const idError = error ? `${name}-error` : undefined;
  const idAyuda = ayuda && !error ? `${name}-ayuda` : undefined;

  return (
    <div className="flex flex-col gap-esp-1">
      <label
        htmlFor={name}
        className={`inline-flex min-h-esp-7 cursor-pointer items-center gap-esp-3 font-texto text-cuerpo ${FOCO}`}
      >
        <input
          id={name}
          name={name}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={[idError, idAyuda].filter(Boolean).join(" ") || undefined}
          className={`size-esp-5 shrink-0 border-2 border-borde-control bg-superficie accent-exito ${FOCO} ${className ?? ""}`}
          {...rest}
        />
        <span>
          {etiqueta}
          {obligatorio ? (
            <span className="text-texto-suave"> (obligatorio)</span>
          ) : null}
        </span>
      </label>
      {ayuda && !error ? (
        <p id={idAyuda} className="font-texto text-meta text-texto-suave">
          {ayuda}
        </p>
      ) : null}
      {error ? (
        <p
          id={idError}
          role="alert"
          className="flex items-center gap-esp-1 font-texto text-meta text-error"
        >
          <Icono icono={CircleAlert} tamanio={16} />
          {error}
        </p>
      ) : null}
    </div>
  );
}
