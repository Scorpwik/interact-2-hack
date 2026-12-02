"use client";

import { type FormEvent } from "react";
import { useRouter } from "next/navigation";

import { avisar } from "@/components/ui-i2h/Avisos";
import { Boton } from "@/components/ui-i2h/Boton";
import { CampoTexto } from "@/components/ui-i2h/Campo";
import { cambiarContrasenaDe } from "@/lib/usuarios/acciones";

export function FormularioContrasenaAjena({
  usuarioId,
  nombre,
}: {
  usuarioId: string;
  nombre: string;
}) {
  const router = useRouter();

  return (
    <form
      className="flex max-w-3xl flex-col gap-esp-4"
      onSubmit={(evento: FormEvent<HTMLFormElement>) => {
        evento.preventDefault();
        const datos = new FormData(evento.currentTarget);
        void (async () => {
          const resultado = await cambiarContrasenaDe(usuarioId, datos);
          if (!resultado.ok) {
            avisar({ variante: "error", mensaje: resultado.error });
            return;
          }
          avisar({ variante: "confirmacion", mensaje: "Contraseña actualizada." });
          router.push("/usuarios");
        })();
      }}
    >
      <h1 className="font-display text-h1 font-black uppercase">
        Contraseña de {nombre}
      </h1>
      <CampoTexto
        etiqueta="Contraseña nueva"
        name="nueva"
        type="password"
        obligatorio
      />
      <Boton variante="primario" type="submit">
        Guardar contraseña
      </Boton>
    </form>
  );
}
