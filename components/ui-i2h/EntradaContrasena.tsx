"use client";

import { useState, type InputHTMLAttributes } from "react";
import { Eye, EyeOff } from "lucide-react";

import { Icono } from "./Icono";

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

/** Campo de contraseña con un botón de ojo para mostrarla u ocultarla. */
export function EntradaContrasena({
  className,
  ...rest
}: InputHTMLAttributes<HTMLInputElement>) {
  // El tipo lo decide el botón del ojo, no quien usa el campo.
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative w-full">
      <input
        {...rest}
        type={visible ? "text" : "password"}
        className={`${className ?? ""} pr-esp-8`}
      />
      <button
        type="button"
        onClick={() => setVisible((actual) => !actual)}
        aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
        aria-pressed={visible}
        className={`absolute inset-y-0 right-0 flex min-h-esp-7 min-w-esp-7 items-center justify-center text-texto-suave hover:text-texto ${FOCO}`}
      >
        <Icono icono={visible ? EyeOff : Eye} />
      </button>
    </div>
  );
}
