import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";

const MINUTO_MS = 60_000;
const ZONA = "America/Guayaquil";

const esquemaDisponibilidad = z.object({
  diaRelativo: z.union([z.literal(0), z.literal(1), z.literal(2)]),
  desde: z.string(),
  hasta: z.string(),
});

const esquemaUsuario = z.object({
  nombre: z.string().min(1),
  correo: z.string().email(),
  telefono: z.string(),
  rol: z.enum(["admin", "estudiante"]),
  contrasena: z.string().min(1),
  disponibilidades: z.array(esquemaDisponibilidad),
});

const esquemaPaso = z.object({
  texto: z.string().min(1),
  marcadoPor: z.string().email().optional(),
  minutosAtras: z.number().int().min(0).optional(),
});

const esquemaObservacion = z.object({
  autor: z.string().email(),
  texto: z.string().min(1),
  minutosAtras: z.number().int().min(0),
});

const esquemaTarea = z.object({
  nombre: z.string().min(1),
  descripcion: z.string().optional(),
  lugar: z.string().min(1),
  venceEnMinutos: z.number(),
  urgente: z.boolean(),
  responsables: z.array(z.string().email()),
  pasos: z.array(esquemaPaso).min(1),
  observaciones: z.array(esquemaObservacion),
});

const esquemaDemo = z.object({
  usuarios: z.array(esquemaUsuario).min(1),
  tareas: z.array(esquemaTarea).min(1),
});

function cargarEnvLocal() {
  let texto = "";
  try {
    texto = readFileSync(".env.local", "utf8");
  } catch {
    return;
  }
  for (const linea of texto.split("\n")) {
    const limpia = linea.trim();
    if (!limpia || limpia.startsWith("#")) continue;
    const cuerpo = limpia.startsWith("export ") ? limpia.slice(7) : limpia;
    const corte = cuerpo.indexOf("=");
    if (corte === -1) continue;
    const clave = cuerpo.slice(0, corte).trim();
    let valor = cuerpo.slice(corte + 1).trim();
    if (
      (valor.startsWith('"') && valor.endsWith('"')) ||
      (valor.startsWith("'") && valor.endsWith("'"))
    ) {
      valor = valor.slice(1, -1);
    }
    if (process.env[clave] === undefined) process.env[clave] = valor;
  }
}

function salir(mensaje: string): never {
  console.error(mensaje);
  process.exitCode = 1;
  throw new Error(mensaje);
}

function fechaDiaRelativo(ahora: Date, diaRelativo: number): string {
  const partes = new Intl.DateTimeFormat("en-CA", {
    timeZone: ZONA,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(ahora);
  const [anio, mes, dia] = partes.split("-").map(Number);
  const base = Date.UTC(anio, mes - 1, dia);
  const fecha = new Date(base + diaRelativo * 24 * 60 * 60 * 1000);
  const y = fecha.getUTCFullYear();
  const m = String(fecha.getUTCMonth() + 1).padStart(2, "0");
  const d = String(fecha.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function idDeCorreo(
  ids: Map<string, string>,
  correo: string,
  contexto: string,
): string {
  const id = ids.get(correo.trim().toLowerCase());
  if (!id) salir(`El correo ${correo} no está en usuarios (${contexto}).`);
  return id;
}

async function borrarTareas(admin: SupabaseClient) {
  const { error } = await admin
    .from("tareas")
    .delete()
    .gte("vence_en", "1970-01-01T00:00:00Z");
  if (error) salir("No se pudieron borrar las tareas de demo anteriores.");
}

async function borrarUsuariosDeDemo(
  admin: SupabaseClient,
  correoSuper: string,
) {
  const { data: perfiles, error } = await admin
    .from("perfiles")
    .select("id, correo, es_super_admin");
  if (error) salir("No se pudieron leer los perfiles.");

  for (const perfil of perfiles ?? []) {
    const correo = perfil.correo.trim().toLowerCase();
    if (perfil.es_super_admin || correo === correoSuper) continue;
    const { error: errorBorrar } = await admin.auth.admin.deleteUser(perfil.id);
    if (errorBorrar) salir(`No se pudo borrar el usuario de demo ${correo}.`);
  }
}

async function crearUsuarios(
  admin: SupabaseClient,
  usuarios: z.infer<typeof esquemaUsuario>[],
  ahora: Date,
): Promise<{ ids: Map<string, string>; nombres: Map<string, string> }> {
  const ids = new Map<string, string>();
  const nombres = new Map<string, string>();

  for (const usuario of usuarios) {
    const correo = usuario.correo.trim().toLowerCase();
    const { data: creado, error: errorCrear } = await admin.auth.admin.createUser({
      email: correo,
      password: usuario.contrasena,
      email_confirm: true,
    });
    const id = creado.user?.id;
    if (!id || errorCrear) {
      salir(`No se pudo crear el usuario ${correo}.`);
    }

    const { error: errorPerfil } = await admin.from("perfiles").insert({
      id,
      nombre: usuario.nombre,
      correo,
      telefono: usuario.telefono,
      rol: usuario.rol,
      es_super_admin: false,
    });
    if (errorPerfil) salir(`No se pudo crear el perfil de ${correo}.`);

    if (usuario.disponibilidades.length > 0) {
      const filas = usuario.disponibilidades.map((bloque) => ({
        perfil: id,
        dia: fechaDiaRelativo(ahora, bloque.diaRelativo),
        desde: bloque.desde,
        hasta: bloque.hasta,
      }));
      const { error: errorDisp } = await admin
        .from("disponibilidades")
        .insert(filas);
      if (errorDisp) {
        salir(`No se pudo crear la disponibilidad de ${correo}.`);
      }
    }

    ids.set(correo, id);
    nombres.set(id, usuario.nombre);
  }

  return { ids, nombres };
}

async function crearTareas(
  admin: SupabaseClient,
  tareas: z.infer<typeof esquemaTarea>[],
  ids: Map<string, string>,
  nombres: Map<string, string>,
  ahora: Date,
  creadoPor: string,
) {
  for (const tarea of tareas) {
    const venceEn = new Date(ahora.getTime() + tarea.venceEnMinutos * MINUTO_MS);
    const marcados = tarea.pasos.filter((paso) => paso.marcadoPor);
    const primerMarcado = marcados.reduce<(typeof marcados)[number] | undefined>(
      (acc, paso) => {
        const atras = paso.minutosAtras ?? 0;
        if (!acc || atras > (acc.minutosAtras ?? 0)) return paso;
        return acc;
      },
      undefined,
    );
    const ultimoMarcado = marcados.reduce<(typeof marcados)[number] | undefined>(
      (acc, paso) => {
        const atras = paso.minutosAtras ?? 0;
        if (!acc || atras < (acc.minutosAtras ?? 0)) return paso;
        return acc;
      },
      undefined,
    );
    const todasMarcadas =
      tarea.pasos.length > 0 && tarea.pasos.every((paso) => paso.marcadoPor);

    const iniciadaEn = primerMarcado
      ? new Date(ahora.getTime() - (primerMarcado.minutosAtras ?? 0) * MINUTO_MS)
      : null;
    const iniciadaPor = primerMarcado
      ? idDeCorreo(ids, primerMarcado.marcadoPor ?? "", tarea.nombre)
      : null;
    const completadaEn =
      todasMarcadas && ultimoMarcado
        ? new Date(
            ahora.getTime() - (ultimoMarcado.minutosAtras ?? 0) * MINUTO_MS,
          )
        : null;
    const completadaPor =
      todasMarcadas && ultimoMarcado
        ? idDeCorreo(ids, ultimoMarcado.marcadoPor ?? "", tarea.nombre)
        : null;

    const { data: creada, error: errorTarea } = await admin
      .from("tareas")
      .insert({
        nombre: tarea.nombre,
        descripcion: tarea.descripcion ?? null,
        lugar: tarea.lugar,
        vence_en: venceEn.toISOString(),
        urgente: tarea.urgente,
        creada_por: creadoPor,
        iniciada_por: iniciadaPor,
        iniciada_en: iniciadaEn?.toISOString() ?? null,
        iniciada_por_nombre: iniciadaPor ? (nombres.get(iniciadaPor) ?? null) : null,
        completada_por: completadaPor,
        completada_en: completadaEn?.toISOString() ?? null,
        completada_por_nombre: completadaPor
          ? (nombres.get(completadaPor) ?? null)
          : null,
        fuera_de_hora: Boolean(
          completadaEn && completadaEn.getTime() > venceEn.getTime(),
        ),
      })
      .select("id")
      .single();
    if (errorTarea || !creada) salir(`No se pudo crear la tarea ${tarea.nombre}.`);

    const pasos = tarea.pasos.map((paso, i) => {
      const marcadoPor = paso.marcadoPor
        ? idDeCorreo(ids, paso.marcadoPor, `paso de ${tarea.nombre}`)
        : null;
      if (paso.marcadoPor && paso.minutosAtras === undefined) {
        salir(`El paso marcado de ${tarea.nombre} no tiene minutosAtras.`);
      }
      return {
        tarea: creada.id,
        orden: i + 1,
        texto: paso.texto,
        marcado_por: marcadoPor,
        marcado_en: marcadoPor
          ? new Date(
              ahora.getTime() - (paso.minutosAtras ?? 0) * MINUTO_MS,
            ).toISOString()
          : null,
        marcado_por_nombre: marcadoPor ? (nombres.get(marcadoPor) ?? null) : null,
      };
    });
    const { error: errorPasos } = await admin.from("pasos").insert(pasos);
    if (errorPasos) salir(`No se pudieron crear los pasos de ${tarea.nombre}.`);

    if (tarea.responsables.length > 0) {
      const { error: errorResp } = await admin.from("responsables").insert(
        tarea.responsables.map((correo) => ({
          tarea: creada.id,
          perfil: idDeCorreo(ids, correo, `responsable de ${tarea.nombre}`),
        })),
      );
      if (errorResp) {
        salir(`No se pudieron asignar responsables de ${tarea.nombre}.`);
      }
    }

    if (tarea.observaciones.length > 0) {
      const { error: errorObs } = await admin.from("observaciones").insert(
        tarea.observaciones.map((obs) => {
          const autor = idDeCorreo(ids, obs.autor, `observación de ${tarea.nombre}`);
          return {
            tarea: creada.id,
            autor,
            autor_nombre: nombres.get(autor) ?? "",
            texto: obs.texto,
            creada_en: new Date(
              ahora.getTime() - obs.minutosAtras * MINUTO_MS,
            ).toISOString(),
          };
        }),
      );
      if (errorObs) {
        salir(`No se pudieron crear las observaciones de ${tarea.nombre}.`);
      }
    }
  }
}

cargarEnvLocal();

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY;
const correoSuper = process.env.SUPER_ADMIN_EMAIL?.trim().toLowerCase();

if (!url || !serviceRole) {
  salir("Faltan las variables de servidor de Supabase.");
}
if (!correoSuper) {
  salir("Falta SUPER_ADMIN_EMAIL. El script no borra al super administrador.");
}

const bruto = JSON.parse(
  readFileSync(resolve("datos-demo/demo.json"), "utf8"),
) as unknown;
const demo = esquemaDemo.parse(bruto);

for (const usuario of demo.usuarios) {
  if (!usuario.correo.endsWith("@example.com")) {
    salir("Los correos de demo tienen que ser @example.com.");
  }
}

const ahora = new Date();
const admin = createClient(url, serviceRole, {
  auth: { persistSession: false, autoRefreshToken: false },
});

await borrarTareas(admin);
await borrarUsuariosDeDemo(admin, correoSuper);
const { ids, nombres } = await crearUsuarios(admin, demo.usuarios, ahora);

const adminDemo = demo.usuarios.find((usuario) => usuario.rol === "admin");
if (!adminDemo) salir("El JSON de demo no tiene un administrador.");
const creadoPor = idDeCorreo(ids, adminDemo.correo, "creador de tareas");

await crearTareas(admin, demo.tareas, ids, nombres, ahora, creadoPor);

console.log(
  `Demo cargada: ${demo.usuarios.length} usuarios y ${demo.tareas.length} tareas.`,
);
