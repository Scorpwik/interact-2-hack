import { estaDisponible } from "@/lib/asignacion/disponibilidad";
import { crearClienteServidor } from "@/lib/supabase/servidor";
import type { BloqueDisponibilidad } from "@/lib/tipos";

type Cliente = Awaited<ReturnType<typeof crearClienteServidor>>;

export async function cargarBloques(
  supabase: Cliente,
  ids: string[],
): Promise<Map<string, BloqueDisponibilidad[]>> {
  const mapa = new Map<string, BloqueDisponibilidad[]>();
  if (ids.length === 0) return mapa;
  const { data } = await supabase
    .from("disponibilidades")
    .select("perfil, dia, desde, hasta")
    .in("perfil", ids);
  for (const fila of data ?? []) {
    const lista = mapa.get(fila.perfil) ?? [];
    lista.push({
      dia: fila.dia,
      desde: fila.desde.slice(0, 5),
      hasta: fila.hasta.slice(0, 5),
    });
    mapa.set(fila.perfil, lista);
  }
  return mapa;
}

export async function asegurarDisponibles(
  supabase: Cliente,
  ids: string[],
  venceEn: Date,
  urgente: boolean,
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (urgente || ids.length === 0) return { ok: true };
  const bloques = await cargarBloques(supabase, ids);
  for (const id of ids) {
    if (!estaDisponible(bloques.get(id) ?? [], venceEn)) {
      return {
        ok: false,
        error: "No se puede asignar a quien no está disponible.",
      };
    }
  }
  return { ok: true };
}

type RpcError = { message: string };

type ClienteRpc = {
  rpc(
    fn: string,
    args?: Record<string, unknown>,
  ): PromiseLike<{ error: RpcError | null }>;
};

function mensajeRpc(error: RpcError | null, respaldo: string): string {
  if (!error?.message) return respaldo;
  return error.message.split("\n")[0]?.trim() || respaldo;
}

export async function asignarTodosLosEstudiantes(
  supabase: Cliente,
  tareaId: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const { error } = await (supabase as unknown as ClienteRpc).rpc(
    "asignar_todos_estudiantes",
    { p_tarea: tareaId },
  );
  if (error) {
    return {
      ok: false,
      error: mensajeRpc(error, "No se pudo marcar la tarea como urgente."),
    };
  }
  return { ok: true };
}

export async function ejecutarReasignacion(
  supabase: Cliente,
  tareaId: string,
  venceEn: Date,
  responsables: string[],
): Promise<{ ok: true } | { ok: false; error: string }> {
  const { error } = await (supabase as unknown as ClienteRpc).rpc(
    "reasignar_tarea",
    {
      p_tarea: tareaId,
      p_vence: venceEn.toISOString(),
      p_responsables: responsables,
    },
  );
  if (error) {
    return {
      ok: false,
      error: mensajeRpc(error, "No se pudo reasignar la tarea."),
    };
  }
  return { ok: true };
}

