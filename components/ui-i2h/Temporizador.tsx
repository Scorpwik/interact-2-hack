import type { TemporizadorVista } from "@/lib/tipos";

const TONO: Record<TemporizadorVista["tono"], string> = {
  normal: "text-texto",
  aviso: "text-aviso",
  error: "text-error",
  listo: "text-accion",
};

export function Temporizador({ t }: { t: TemporizadorVista }) {
  return (
    <p
      className={`font-display text-temporizador font-black uppercase leading-none ${TONO[t.tono]}`}
    >
      <span className="block font-texto text-kicker font-semibold">{t.palabra}</span>
      {t.valor}
    </p>
  );
}
