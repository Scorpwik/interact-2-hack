import { fechaISOEnEcuador } from "@/lib/usuarios/dias";
import { crearClienteServidor } from "@/lib/supabase/servidor";
import { textoHorasRestantes } from "@/lib/usuarios/horas";
import type {
  BloqueDisponibilidad,
  EstudianteFila,
  UsuarioFila,
} from "@/lib/tipos";

function horaCorta(valor: string): string {
  return valor.slice(0, 5);
}

export async function listarUsuarios(): Promise<UsuarioFila[]> {
  const supabase = await crearClienteServidor();
  const { data } = await supabase
    .from("perfiles")
    .select("id, nombre, correo, telefono, rol, es_super_admin")
    .order("nombre");
  return (data ?? []).map((fila) => ({
    id: fila.id,
    nombre: fila.nombre,
    correo: fila.correo,
    telefono: fila.telefono,
    rol: fila.rol === "admin" ? "admin" : "estudiante",
    esSuperAdmin: fila.es_super_admin,
  }));
}

export async function obtenerUsuario(
  id: string,
): Promise<(UsuarioFila & { bloques: BloqueDisponibilidad[] }) | null> {
  const supabase = await crearClienteServidor();
  const { data: fila } = await supabase
    .from("perfiles")
    .select("id, nombre, correo, telefono, rol, es_super_admin")
    .eq("id", id)
    .maybeSingle();
  if (!fila) return null;
  const { data: bloques } = await supabase
    .from("disponibilidades")
    .select("dia, desde, hasta")
    .eq("perfil", id)
    .order("dia");
  return {
    id: fila.id,
    nombre: fila.nombre,
    correo: fila.correo,
    telefono: fila.telefono,
    rol: fila.rol === "admin" ? "admin" : "estudiante",
    esSuperAdmin: fila.es_super_admin,
    bloques: (bloques ?? []).map((bloque) => ({
      dia: bloque.dia,
      desde: horaCorta(bloque.desde),
      hasta: horaCorta(bloque.hasta),
    })),
  };
}

export async function listarEstudiantesPanel(
  ahora?: Date,
  opciones: { incluirAdmins?: boolean } = {},
): Promise<EstudianteFila[]> {
  const supabase = await crearClienteServidor();
  const dia = fechaISOEnEcuador(ahora ?? new Date());
  const consulta = supabase.from("perfiles").select("id, nombre, rol");
  const { data: estudiantes } = await (opciones.incluirAdmins
    ? consulta
    : consulta.eq("rol", "estudiante")
  ).order("nombre");
  if (!estudiantes) return [];

  const ids = estudiantes.map((fila) => fila.id);
  const { data: asignados } =
    ids.length > 0
      ? await supabase
          .from("responsables")
          .select("perfil, tarea")
          .in("perfil", ids)
      : { data: [] as { perfil: string; tarea: string }[] };
  const tareaIds = [...new Set((asignados ?? []).map((fila) => fila.tarea))];
  const { data: vistas } =
    tareaIds.length > 0
      ? await supabase
          .from("tareas_vista")
          .select("id, estado, urgente")
          .in("id", tareaIds)
      : {
          data: [] as {
            id: string | null;
            estado: string | null;
            urgente: boolean | null;
          }[],
        };
  const { data: urgentes } = await supabase
    .from("tareas_vista")
    .select("id, estado")
    .eq("urgente", true);
  const abiertas = new Set(
    (vistas ?? [])
      .filter((fila) => fila.id && fila.estado && fila.estado !== "completada")
      .map((fila) => fila.id as string),
  );
  const urgentesAbiertas = new Set(
    (urgentes ?? [])
      .filter((fila) => fila.id && fila.estado && fila.estado !== "completada")
      .map((fila) => fila.id as string),
  );
  const asignadasPorPerfil = new Map<string, Set<string>>();
  const conteo = new Map<string, number>();
  for (const fila of asignados ?? []) {
    const propias = asignadasPorPerfil.get(fila.perfil) ?? new Set<string>();
    propias.add(fila.tarea);
    asignadasPorPerfil.set(fila.perfil, propias);
    if (!abiertas.has(fila.tarea)) continue;
    conteo.set(fila.perfil, (conteo.get(fila.perfil) ?? 0) + 1);
  }
  for (const estudiante of estudiantes) {
    // Las urgentes las ve todo el staff; a los administradores no se les suman.
    if (estudiante.rol === "admin") continue;
    const propias = asignadasPorPerfil.get(estudiante.id) ?? new Set<string>();
    let extra = 0;
    for (const urgenteId of urgentesAbiertas) {
      if (!propias.has(urgenteId)) extra += 1;
    }
    if (extra > 0) {
      conteo.set(estudiante.id, (conteo.get(estudiante.id) ?? 0) + extra);
    }
  }

  const { data: bloques } =
    ids.length > 0
      ? await supabase
          .from("disponibilidades")
          .select("perfil, desde, hasta")
          .eq("dia", dia)
          .in("perfil", ids)
      : { data: [] as { perfil: string; desde: string; hasta: string }[] };
  const porPerfil = new Map<string, string[]>();
  const bloquesPorPerfil = new Map<string, BloqueDisponibilidad[]>();
  const instante = ahora ?? new Date();
  for (const bloque of bloques ?? []) {
    const lista = porPerfil.get(bloque.perfil) ?? [];
    lista.push(`${horaCorta(bloque.desde)}–${horaCorta(bloque.hasta)}`);
    porPerfil.set(bloque.perfil, lista);
    const horarios = bloquesPorPerfil.get(bloque.perfil) ?? [];
    horarios.push({
      dia,
      desde: horaCorta(bloque.desde),
      hasta: horaCorta(bloque.hasta),
    });
    bloquesPorPerfil.set(bloque.perfil, horarios);
  }

  return estudiantes.map((estudiante) => ({
    id: estudiante.id,
    nombre: estudiante.nombre,
    numTareas: conteo.get(estudiante.id) ?? 0,
    disponibilidadTexto: (porPerfil.get(estudiante.id) ?? []).join(", ") || "Sin horario hoy",
    horasRestantesTexto: bloquesPorPerfil.has(estudiante.id)
      ? textoHorasRestantes(bloquesPorPerfil.get(estudiante.id) ?? [], instante)
      : undefined,
  }));
}
