import { NextResponse } from "next/server";

import { obtenerPerfilActual } from "@/lib/auth/sesion";
import { crearClienteAdmin } from "@/lib/supabase/admin";

export async function POST(peticion: Request) {
  const perfil = await obtenerPerfilActual();
  if (!perfil) {
    return NextResponse.json({ ok: false, error: "Inicia sesión." }, { status: 401 });
  }
  const cuerpo = (await peticion.json()) as {
    endpoint?: string;
    keys?: { p256dh?: string; auth?: string };
  };
  if (!cuerpo.endpoint || !cuerpo.keys?.p256dh || !cuerpo.keys.auth) {
    return NextResponse.json({ ok: false, error: "Suscripción incompleta." }, { status: 400 });
  }
  const supabase = crearClienteAdmin();
  const { error } = await supabase.from("suscripciones_push").upsert(
    {
      perfil: perfil.id,
      endpoint: cuerpo.endpoint,
      p256dh: cuerpo.keys.p256dh,
      auth: cuerpo.keys.auth,
    },
    { onConflict: "endpoint" },
  );
  if (error) {
    return NextResponse.json({ ok: false, error: "No se pudo guardar la suscripción." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
