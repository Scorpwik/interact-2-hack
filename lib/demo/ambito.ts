import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";

import { crearClienteAdmin } from "@/lib/supabase/admin";

// Las cuentas de prueba viven en el ámbito demo (perfiles.es_demo = true).
// La clave de servicio se salta la RLS, así que antes de usarla hay que
// comprobar que el usuario afectado es del mismo ámbito que quien llama.

export const CORREOS_DEMO_PUBLICOS = [
  "demo.estudiante@example.com",
  "demo.admin@example.com",
];

export function esCorreoDemoPublico(correo: string | null | undefined): boolean {
  return CORREOS_DEMO_PUBLICOS.includes((correo ?? "").trim().toLowerCase());
}

async function ambitoDe(admin: SupabaseClient, perfilId: string): Promise<boolean | null> {
  const { data, error } = await admin
    .from("perfiles")
    .select("es_demo")
    .eq("id", perfilId)
    .maybeSingle();
  if (error || !data) return null;
  return Boolean((data as { es_demo?: boolean }).es_demo);
}

/** true si el perfil objetivo está en el mismo ámbito (real o demo) que quien llama. */
export async function mismoAmbitoQueActual(
  actualId: string,
  objetivoId: string,
): Promise<boolean> {
  const admin = crearClienteAdmin();
  const [a, b] = await Promise.all([ambitoDe(admin, actualId), ambitoDe(admin, objetivoId)]);
  if (a === null || b === null) return false;
  return a === b;
}

/** true si quien llama es una cuenta de prueba. */
export async function actualEsDemo(actualId: string): Promise<boolean> {
  const admin = crearClienteAdmin();
  return (await ambitoDe(admin, actualId)) === true;
}
