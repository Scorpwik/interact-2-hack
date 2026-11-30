const DIA_MS = 24 * 60 * 60 * 1000;

export function debeAvisarHerramientaCerrada(
  venceEn: Date,
  ahora: Date,
  completadaEn: Date | null,
): boolean {
  if (completadaEn) return false;
  const falta = venceEn.getTime() - ahora.getTime();
  return falta > 0 && falta <= DIA_MS;
}

export function textoAvisoCerrada(nombre: string): string {
  return `⧗ "${nombre}" vence en las próximas 24 h`;
}
