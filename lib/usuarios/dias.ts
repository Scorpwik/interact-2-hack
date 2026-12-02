const ZONA = "America/Guayaquil";
const DIA_MS = 24 * 60 * 60 * 1000;

const ETIQUETAS = [
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
  "Domingo",
] as const;

const CLAVES = [
  "lunes",
  "martes",
  "miercoles",
  "jueves",
  "viernes",
  "sabado",
  "domingo",
] as const;

const NOMBRES: Record<string, number> = {
  lunes: 0,
  martes: 1,
  miercoles: 2,
  miércoles: 2,
  jueves: 3,
  viernes: 4,
  sabado: 5,
  sábado: 5,
  domingo: 6,
};

export type OpcionDia = { valor: string; etiqueta: string };

export const DIAS_SEMANA: OpcionDia[] = ETIQUETAS.map((etiqueta, indice) => ({
  valor: CLAVES[indice],
  etiqueta,
}));

const CORTOS: Record<string, number> = {
  Mon: 0,
  Tue: 1,
  Wed: 2,
  Thu: 3,
  Fri: 4,
  Sat: 5,
  Sun: 6,
};

function indiceDesdeISO(iso: string): number | null {
  const partes = iso.split("-").map(Number);
  if (partes.length !== 3 || partes.some((parte) => Number.isNaN(parte))) return null;
  const [anio, mes, dia] = partes;
  const ajustes = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4];
  let anioAjustado = anio;
  if (mes < 3) anioAjustado -= 1;
  const domingo = (anioAjustado + Math.floor(anioAjustado / 4) - Math.floor(anioAjustado / 100) + Math.floor(anioAjustado / 400) + ajustes[mes - 1] + dia) % 7;
  return (domingo + 6) % 7;
}

export function claveDia(valor: string): string | null {
  const limpio = valor.trim().toLowerCase();
  if (NOMBRES[limpio] !== undefined) return CLAVES[NOMBRES[limpio]];
  if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) return null;
  const indice = indiceDesdeISO(valor);
  return indice === null ? null : CLAVES[indice];
}

export function fechaISOEnEcuador(fecha: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: ZONA,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(fecha);
}

function mediodiaEcuador(iso: string): Date {
  return new Date(`${iso}T12:00:00-05:00`);
}

function indiceSemana(fecha: Date): number {
  const corto = new Intl.DateTimeFormat("en-US", {
    timeZone: ZONA,
    weekday: "short",
  }).format(fecha);
  return CORTOS[corto] ?? 0;
}

export function diasDeEstaSemana(ahora = new Date()): OpcionDia[] {
  const hoy = mediodiaEcuador(fechaISOEnEcuador(ahora));
  const lunes = new Date(hoy.getTime() - indiceSemana(hoy) * DIA_MS);
  return ETIQUETAS.map((etiqueta, indice) => ({
    valor: fechaISOEnEcuador(new Date(lunes.getTime() + indice * DIA_MS)),
    etiqueta,
  }));
}

export function etiquetaDeFecha(iso: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso;
  return ETIQUETAS[indiceSemana(mediodiaEcuador(iso))] ?? iso;
}

export function opcionesDisponibilidad(
  bloques: { dia: string }[],
  ahora = new Date(),
): OpcionDia[] {
  const base = diasDeEstaSemana(ahora);
  const conocidos = new Set(base.map((dia) => dia.valor));
  const extras: OpcionDia[] = [];
  for (const bloque of bloques) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(bloque.dia) || conocidos.has(bloque.dia)) {
      continue;
    }
    extras.push({ valor: bloque.dia, etiqueta: etiquetaDeFecha(bloque.dia) });
    conocidos.add(bloque.dia);
  }
  return [...base, ...extras];
}

export function fechaDesdeDia(valor: string, ahora = new Date()): string | null {
  const limpio = valor.trim().toLowerCase();
  if (/^\d{4}-\d{2}-\d{2}$/.test(limpio)) return limpio;
  const indice = NOMBRES[limpio];
  if (indice === undefined) return null;
  return diasDeEstaSemana(ahora)[indice]?.valor ?? null;
}
