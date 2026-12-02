"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { avisar, ContenedorAvisos } from "@/components/ui-i2h/Avisos";
import { Boton } from "@/components/ui-i2h/Boton";
import { CampoTexto } from "@/components/ui-i2h/Campo";
import { definirContrasenaRecuperada } from "@/lib/usuarios/correo";

export function FormularioNuevaContrasena({
  sesionLista,
}: {
  sesionLista: boolean;
}) {
  const router = useRouter();
  const [error, setError] = useState<string | undefined>();
  const [cargando, setCargando] = useState(false);

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const datos = new FormData(evento.currentTarget);
    void (async () => {
      setCargando(true);
      const resultado = await definirContrasenaRecuperada(datos);
      setCargando(false);
      if (!resultado.ok) {
        setError(resultado.error);
        avisar({ variante: "error", mensaje: resultado.error });
        return;
      }
      avisar({ variante: "confirmacion", mensaje: "Contraseña actualizada." });
      router.push("/");
    })();
  }

  return (
    <main className="flex min-h-dvh flex-col justify-center bg-fondo px-esp-4 py-esp-6">
      <ContenedorAvisos />
      <div className="mx-auto flex w-full max-w-[32rem] flex-col gap-esp-5">
        <h1 className="font-display text-h1 font-black uppercase">
          Contraseña nueva
        </h1>
        {sesionLista ? (
          <form onSubmit={enviar} className="flex flex-col gap-esp-4" noValidate>
            <p className="font-texto text-cuerpo text-texto-suave">
              Elige una contraseña de al menos 8 caracteres.
            </p>
            <CampoTexto
              etiqueta="Contraseña nueva"
              name="nueva"
              type="password"
              autoComplete="new-password"
              obligatorio
              error={error}
            />
            <CampoTexto
              etiqueta="Repite la contraseña"
              name="repetir"
              type="password"
              autoComplete="new-password"
              obligatorio
            />
            <Boton variante="primario" type="submit" cargando={cargando}>
              Guardar contraseña
            </Boton>
          </form>
        ) : (
          <>
            <p className="font-texto text-cuerpo">
              El enlace venció. Pide otro desde recuperar contraseña.
            </p>
            <Link
              href="/recuperar"
              className="inline-flex min-h-esp-7 items-center font-texto text-boton font-semibold text-accion focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
            >
              Pedir otro enlace
            </Link>
          </>
        )}
      </div>
    </main>
  );
}
