import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { CircleAlert } from "lucide-react";

import { EntradaContrasena } from "./EntradaContrasena";
import { Icono } from "./Icono";

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

export function Campo({
  etiqueta,
  name,
  id,
  obligatorio,
  ayuda,
  error,
  idAyuda: idAyudaProp,
  idError: idErrorProp,
  children,
}: {
  etiqueta: string;
  name: string;
  id?: string;
  obligatorio?: boolean;
  ayuda?: string;
  error?: string;
  idAyuda?: string;
  idError?: string;
  children: ReactNode;
}) {
  const controlId = id ?? name;
  const idAyuda = ayuda ? (idAyudaProp ?? `${name}-ayuda`) : undefined;
  const idError = error ? (idErrorProp ?? `${name}-error`) : undefined;

  return (
    <div className="flex flex-col gap-esp-1">
      <label htmlFor={controlId} className="font-texto text-meta font-semibold">
        {etiqueta}
        {obligatorio ? (
          <span className="font-normal text-texto-suave"> (obligatorio)</span>
        ) : null}
      </label>
      {children}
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

export function CampoTexto({
  etiqueta,
  name,
  obligatorio,
  ayuda,
  error,
  className,
  ...rest
}: Omit<InputHTMLAttributes<HTMLInputElement>, "name"> & {
  etiqueta: string;
  name: string;
  obligatorio?: boolean;
  ayuda?: string;
  error?: string;
}) {
  const describedBy = [error ? `${name}-error` : null, ayuda && !error ? `${name}-ayuda` : null]
    .filter(Boolean)
    .join(" ") || undefined;

  return (
    <Campo
      etiqueta={etiqueta}
      name={name}
      obligatorio={obligatorio}
      ayuda={ayuda}
      error={error}
    >
      {rest.type === "password" ? (
        <EntradaContrasena
          id={name}
          name={name}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={`min-h-esp-7 w-full border-2 bg-superficie px-esp-3 font-texto text-cuerpo text-texto placeholder:text-texto-suave ${error ? "border-error" : "border-borde-control"} ${FOCO} ${className ?? ""}`}
          {...rest}
        />
      ) : (
        <input
          id={name}
          name={name}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={`min-h-esp-7 w-full border-2 bg-superficie px-esp-3 font-texto text-cuerpo text-texto placeholder:text-texto-suave ${error ? "border-error" : "border-borde-control"} ${FOCO} ${className ?? ""}`}
          {...rest}
        />
      )}
    </Campo>
  );
}

export function AreaTexto({
  etiqueta,
  name,
  obligatorio,
  ayuda,
  error,
  className,
  rows = 3,
  ...rest
}: Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "name"> & {
  etiqueta: string;
  name: string;
  obligatorio?: boolean;
  ayuda?: string;
  error?: string;
}) {
  const describedBy = [error ? `${name}-error` : null, ayuda && !error ? `${name}-ayuda` : null]
    .filter(Boolean)
    .join(" ") || undefined;

  return (
    <Campo
      etiqueta={etiqueta}
      name={name}
      obligatorio={obligatorio}
      ayuda={ayuda}
      error={error}
    >
      <textarea
        id={name}
        name={name}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`min-h-esp-7 w-full border-2 bg-superficie px-esp-3 py-esp-3 font-texto text-cuerpo text-texto placeholder:text-texto-suave ${error ? "border-error" : "border-borde-control"} ${FOCO} ${className ?? ""}`}
        {...rest}
      />
    </Campo>
  );
}

export function CampoSelect({
  etiqueta,
  name,
  obligatorio,
  ayuda,
  error,
  className,
  placeholder = "Elige una opción",
  opciones,
  ...rest
}: Omit<SelectHTMLAttributes<HTMLSelectElement>, "name"> & {
  etiqueta: string;
  name: string;
  obligatorio?: boolean;
  ayuda?: string;
  error?: string;
  placeholder?: string;
  opciones: { valor: string; texto: string }[];
}) {
  const describedBy = [error ? `${name}-error` : null, ayuda && !error ? `${name}-ayuda` : null]
    .filter(Boolean)
    .join(" ") || undefined;

  return (
    <Campo
      etiqueta={etiqueta}
      name={name}
      obligatorio={obligatorio}
      ayuda={ayuda}
      error={error}
    >
      <select
        id={name}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`min-h-esp-7 w-full border-2 bg-superficie px-esp-3 font-texto text-cuerpo text-texto ${error ? "border-error" : "border-borde-control"} ${FOCO} ${className ?? ""}`}
        {...rest}
      >
        <option value="">{placeholder}</option>
        {opciones.map((opcion) => (
          <option key={opcion.valor} value={opcion.valor}>
            {opcion.texto}
          </option>
        ))}
      </select>
    </Campo>
  );
}
