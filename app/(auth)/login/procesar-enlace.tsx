"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { confirmarCodigo, confirmarToken } from "@/lib/usuarios/correo";
import { crearClienteNavegador } from "@/lib/supabase/cliente";

export function ProcesarEnlace() {
  const router = useRouter();
  const [mensaje, setMensaje] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const code = params.get("code");
    const tokenHash = params.get("token_hash") ?? hash.get("token_hash");
    const type = params.get("type") ?? hash.get("type") ?? "recovery";
    const access = hash.get("access_token");
    const refresh = hash.get("refresh_token");
    if (!code && !tokenHash && !(access && refresh)) return;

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
      }
      router.replace("/recuperar/nueva");
    })();
  }, [router]);

  if (!mensaje) return null;
  return (
    <p role="status" className="font-texto text-cuerpo text-texto-suave">
      {mensaje}
    </p>
  );
}
