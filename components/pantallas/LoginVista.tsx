"use client";

import { type FormEvent } from "react";
import Link from "next/link";
import { CircleAlert } from "lucide-react";

import { LogoMarca } from "@/components/layout/LogoMarca";
import { Boton } from "@/components/ui-i2h/Boton";
import { CampoTexto } from "@/components/ui-i2h/Campo";
import { Icono } from "@/components/ui-i2h/Icono";
import type { AccionFormulario } from "@/lib/tipos";

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

export function LoginVista({
  accion,
  error,
  cargando,
}: {
  accion: AccionFormulario;
  error?: string;
  cargando?: boolean;
}) {
  return (
    <main className="flex min-h-dvh flex-col justify-center bg-fondo px-esp-4 py-esp-6">
      <div className="mx-auto flex w-full max-w-[32rem] flex-col gap-esp-5">
        <LogoMarca className="text-h1" />
        <h1 className="font-display text-h1 font-black uppercase">Entrar</h1>
        <p className="font-texto text-cuerpo text-texto-suave">
          Entras con la cuenta que te dio un administrador.
        </p>
        <form
          onSubmit={(evento: FormEvent<HTMLFormElement>) => {
            evento.preventDefault();
            void accion(new FormData(evento.currentTarget));
          }}
          className="flex flex-col gap-esp-4"
          noValidate
        >
          <CampoTexto
            etiqueta="Correo"
            name="correo"
            type="email"
            autoComplete="username"
            obligatorio
          />
          <CampoTexto
            etiqueta="Contraseña"
            name="contrasena"
            type="password"
            autoComplete="current-password"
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
          <Boton
            variante="primario"
            type="submit"
            cargando={cargando}
            className="min-h-[length:var(--alto-paso)] md:min-h-esp-7"
          >
            Entrar
          </Boton>
        </form>
        <Link href="/recuperar" className={`font-texto text-cuerpo text-accion ${FOCO}`}>
          Recuperar contraseña
        </Link>
      </div>
    </main>
  );
}
