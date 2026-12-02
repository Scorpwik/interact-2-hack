import { z } from "zod";

const LOCAL_ECUADOR = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;

export const esquemaTareaNueva = z.object({
  nombre: z.string().trim().min(1, "Escribe el nombre."),
  descripcion: z.string().trim(),
  vence: z
    .string()
    .regex(LOCAL_ECUADOR, "Escribe la fecha y hora de vencimiento."),
  lugar: z.string().trim().min(1, "Escribe el lugar o aula."),
  pasos: z
    .array(z.string().trim().min(1, "Escribe el texto de cada paso."))
    .min(1, "Deja al menos un paso."),
  responsables: z.array(z.uuid()).default([]),
  urgente: z.boolean(),
});

export type DatosTareaNueva = z.infer<typeof esquemaTareaNueva>;

export type ResultadoValidacionTarea =
  | { ok: true; datos: DatosTareaNueva; venceEn: Date }
  | { ok: false; errores: Record<string, string> };

export function leerFormularioTarea(formData: FormData) {
  return {
    nombre: String(formData.get("nombre") ?? ""),
    descripcion: String(formData.get("descripcion") ?? ""),
    vence: String(formData.get("vence") ?? ""),
    lugar: String(formData.get("lugar") ?? ""),
    pasos: formData.getAll("pasos").map((valor) => String(valor)),
    responsables: formData.getAll("responsables").map((valor) => String(valor)),
    urgente: formData.get("urgente") === "on",
  };
}

export function instanteDesdeLocalEcuador(local: string): Date {
  return new Date(`${local}:00-05:00`);
}

export function fechaEnEcuador(ahora = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Guayaquil",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(ahora);
}

function erroresDeZod(error: z.ZodError): Record<string, string> {
  const campos: Record<string, string> = {};
  for (const issue of error.issues) {
    const clave = String(issue.path[0] ?? "nombre");
    if (!campos[clave]) campos[clave] = issue.message;
  }
  return campos;
}

export function validarTareaNueva(formData: FormData): ResultadoValidacionTarea {
  const leido = leerFormularioTarea(formData);
  const resultado = esquemaTareaNueva.safeParse(leido);
  if (!resultado.success) {
    return { ok: false, errores: erroresDeZod(resultado.error) };
  }
  const venceEn = instanteDesdeLocalEcuador(resultado.data.vence);
  if (Number.isNaN(venceEn.getTime())) {
    return {
      ok: false,
      errores: { vence: "Escribe la fecha y hora de vencimiento." },
    };
  }
  if (venceEn.getTime() <= Date.now()) {
    return {
      ok: false,
      errores: { vence: "Elige una fecha y hora futuras." },
    };
  }
  return { ok: true, datos: resultado.data, venceEn };
}
