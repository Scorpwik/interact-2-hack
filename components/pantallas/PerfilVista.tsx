"use client";

import { type FormEvent } from "react";
import { CircleAlert } from "lucide-react";

import { Boton } from "@/components/ui-i2h/Boton";
import { CampoTexto } from "@/components/ui-i2h/Campo";
import { Icono } from "@/components/ui-i2h/Icono";
import type { AccionFormulario, UsuarioFila } from "@/lib/tipos";

export function PerfilVista({
  perfil,
  accionCambiarContrasena,
  error,
}: {
  perfil: UsuarioFila;
  accionCambiarContrasena: AccionFormulario;
  error?: string;
}) {
  return (
    <div className="flex flex-col gap-esp-5">
      <h1 className="font-display text-h1 font-black uppercase">Perfil</h1>
      <p className="font-texto text-cuerpo">{perfil.nombre}</p>
      <p className="font-texto text-meta text-texto-suave">{perfil.correo}</p>
      <p className="font-texto text-meta text-texto-suave">{perfil.telefono}</p>
      <form
        onSubmit={(evento: FormEvent<HTMLFormElement>) => {
          evento.preventDefault();
          void accionCambiarContrasena(new FormData(evento.currentTarget));
        }}
        className="flex flex-col gap-esp-4"
        noValidate
      >
        <h2 className="font-display text-h2 font-black uppercase">
          Cambiar contraseña
        </h2>
        <CampoTexto
          etiqueta="Contraseña actual"
          name="actual"
          type="password"
          autoComplete="current-password"
          obligatorio
        />
        <CampoTexto
          etiqueta="Contraseña nueva"
          name="nueva"
          type="password"
          autoComplete="new-password"
          obligatorio
        />
        {error ? (
          <p
            role="alert"
            className="flex items-center gap-esp-2 border-l-4 border-error bg-superficie p-esp-4 font-texto text-cuerpo"
          >
            <Icono icono={CircleAlert} className="text-error" />
            {error}
          </p>
        ) : null}
        <Boton variante="primario" type="submit">
          Guardar contraseña
        </Boton>
      </form>
    </div>
  );
}
