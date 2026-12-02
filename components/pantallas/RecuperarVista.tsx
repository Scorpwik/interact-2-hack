"use client";

import Link from "next/link";
import { ArrowLeft, CircleAlert } from "lucide-react";

import { LogoMarca } from "@/components/layout/LogoMarca";
import { Boton } from "@/components/ui-i2h/Boton";
import { CampoTexto } from "@/components/ui-i2h/Campo";
import { Icono } from "@/components/ui-i2h/Icono";

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

export function RecuperarVista({
  correo,
  estado,
  error,
  cargando,
  onCambiar,
  onEnviar,
}: {
  correo: string;
  estado: "formulario" | "enviado";
  error?: string;
  cargando: boolean;
  onCambiar: (correo: string) => void;
  onEnviar: () => void;
}) {
  return (
    <main className="flex min-h-dvh flex-col justify-center bg-fondo px-esp-4 py-esp-6">
      <div className="mx-auto flex w-full max-w-[32rem] flex-col gap-esp-5">
        <Link
          href="/login"
          className={`presionable inline-flex min-h-esp-7 items-center gap-esp-2 self-start font-texto text-boton font-semibold text-accion ${FOCO}`}
        >
          <Icono icono={ArrowLeft} />
          Regresar
        </Link>
        <LogoMarca className="text-h1" />
        <h1 className="font-display text-h1 font-black uppercase">
          Recuperar contraseña
        </h1>
        {estado === "enviado" ? (
          <p role="status" className="font-texto text-cuerpo text-texto">
            Si ese correo está en la herramienta, te llega un enlace para elegir
            una contraseña nueva.
          </p>
        ) : (
          <>
            <p className="font-texto text-cuerpo text-texto-suave">
              Escribe el correo con el que te registraron. Te enviaremos un
              enlace.
            </p>
            <form
              onSubmit={(evento) => {
                evento.preventDefault();
                onEnviar();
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
                value={correo}
                onChange={(evento) => onCambiar(evento.target.value)}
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
                Enviar enlace
              </Boton>
            </form>
          </>
        )}
      </div>
    </main>
  );
}
