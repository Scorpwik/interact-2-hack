"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { confirmarCodigo, confirmarToken } from "@/lib/usuarios/correo";
import { crearClienteNavegador } from "@/lib/supabase/cliente";

export default function PaginaConfirmar() {
  const router = useRouter();
  const [mensaje, setMensaje] = useState("Abriendo el enlace.");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const code = params.get("code");
    const tokenHash = params.get("token_hash") ?? hash.get("token_hash");
    const type = params.get("type") ?? hash.get("type") ?? "recovery";
    const access = hash.get("access_token");
    const refresh = hash.get("refresh_token");

    void (async () => {
      if (code) {
        const resultado = await confirmarCodigo(code);
        if (!resultado.ok) {
          setMensaje(resultado.error);
          return;
        }
      } else if (tokenHash) {
        const resultado = await confirmarToken(tokenHash, type);
        if (!resultado.ok) {
          setMensaje(resultado.error);
          return;
        }
      } else if (access && refresh) {
        const supabase = crearClienteNavegador();
        const { error } = await supabase.auth.setSession({
          access_token: access,
          refresh_token: refresh,
        });
        if (error) {
          setMensaje("Ese enlace no sirve o ya venció.");
          return;
        }
      } else {
        setMensaje("Ese enlace no trae datos para entrar.");
        return;
      }
      router.replace("/recuperar/nueva");
    })();
  }, [router]);

  return (
    <main className="flex min-h-dvh flex-col justify-center bg-fondo px-esp-4 py-esp-6">
      <div className="mx-auto flex w-full max-w-[32rem] flex-col gap-esp-5">
        <h1 className="font-display text-h1 font-black uppercase">Enlace</h1>
        <p role="status" className="font-texto text-cuerpo">
          {mensaje}
        </p>
        <Link
          href="/recuperar"
          className="inline-flex min-h-esp-7 items-center font-texto text-boton font-semibold text-accion focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
        >
          Pedir otro enlace
        </Link>
      </div>
    </main>
  );
}
