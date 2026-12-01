export function IndicadorCumplimiento({
  completadas,
  total,
}: {
  completadas: number;
  total: number;
}) {
  const pct = total === 0 ? 0 : Math.round((completadas / total) * 100);

  return (
    <div className="flex items-center gap-esp-4">
      <div
        className="progreso-circular progreso-lineal relative size-esp-9 shrink-0"
        style={{
          borderRadius: "var(--radio-circulo)",
          ["--cumplimiento" as string]: `${pct}%`,
        }}
        aria-hidden
      >
        <span
          className="absolute inset-esp-1 flex items-center justify-center bg-superficie font-display text-temporizador font-black text-exito"
          style={{ borderRadius: "var(--radio-circulo)" }}
        >
          {pct} %
        </span>
      </div>
      <p className="font-texto text-cuerpo">
        {completadas} de {total} tareas completadas
      </p>
    </div>
  );
}
