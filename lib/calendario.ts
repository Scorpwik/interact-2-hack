const DIAS = [
  "lunes",
  "martes",
  "miércoles",
  "jueves",
  "viernes",
  "sábado",
  "domingo",
] as const;

export const DIAS_CORTOS = ["L", "M", "X", "J", "V", "S", "D"] as const;

export const MESES = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
] as const;

const MESES_CORTOS = [
  "ene",
  "feb",
  "mar",
  "abr",
  "may",
  "jun",
  "jul",
  "ago",
  "sep",
  "oct",
  "nov",
  "dic",
] as const;

export type PartesFecha = {
  anio: number;
  mes: number;
  dia: number;
  hora: number;
  minuto: number;
};

function bisiesto(anio: number): boolean {
  return anio % 400 === 0 || (anio % 4 === 0 && anio % 100 !== 0);
}

export function diasEnMes(anio: number, mes: number): number {
  if (mes === 2) return bisiesto(anio) ? 29 : 28;
  return [31, 0, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][mes - 1] ?? 30;
}

/** Lunes = 0. Sakamoto, sin `Date`. */
export function indiceLunes(anio: number, mes: number, dia: number): number {
  const ajustes = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4];
  let anioAjustado = anio;
  if (mes < 3) anioAjustado -= 1;
  const domingo =
    (anioAjustado +
      Math.floor(anioAjustado / 4) -
      Math.floor(anioAjustado / 100) +
      Math.floor(anioAjustado / 400) +
      ajustes[mes - 1] +
      dia) %
    7;
  return (domingo + 6) % 7;
}

export function rejillaMes(anio: number, mes: number): number[] {
  const inicio = indiceLunes(anio, mes, 1);
  const total = diasEnMes(anio, mes);
  const celdas = Array<number>(inicio).fill(0);
  for (let dia = 1; dia <= total; dia += 1) celdas.push(dia);
  while (celdas.length % 7 !== 0) celdas.push(0);
  return celdas;
}

export function mesSiguiente(anio: number, mes: number, delta: number): {
  anio: number;
  mes: number;
} {
  const indice = anio * 12 + (mes - 1) + delta;
  const anioSiguiente = Math.floor(indice / 12);
  const mesSiguienteValor = indice - anioSiguiente * 12 + 1;
  return { anio: anioSiguiente, mes: mesSiguienteValor };
}

function dos(valor: number): string {
  return String(valor).padStart(2, "0");
}

export function partirLocal(valor: string): PartesFecha | null {
  const coincidencia = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(valor);
  if (!coincidencia) return null;
  const anio = Number(coincidencia[1]);
  const mes = Number(coincidencia[2]);
  const dia = Number(coincidencia[3]);
  const hora = Number(coincidencia[4]);
  const minuto = Number(coincidencia[5]);
  if (mes < 1 || mes > 12 || hora > 23 || minuto > 59) return null;
  if (dia < 1 || dia > diasEnMes(anio, mes)) return null;
  return { anio, mes, dia, hora, minuto };
}

export function armarLocal(
  anio: number,
  mes: number,
  dia: number,
  hora: number,
  minuto: number,
): string {
  return `${anio}-${dos(mes)}-${dos(dia)}T${dos(hora)}:${dos(minuto)}`;
}

export function etiquetaLocal(valor: string): string {
  const partes = partirLocal(valor);
  if (!partes) return "";
  const dia = DIAS[indiceLunes(partes.anio, partes.mes, partes.dia)];
  const mes = MESES_CORTOS[partes.mes - 1];
  return `${dia} ${partes.dia} ${mes} ${partes.anio}, ${dos(partes.hora)}:${dos(partes.minuto)}`;
}
