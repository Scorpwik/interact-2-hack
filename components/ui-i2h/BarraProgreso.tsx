export function BarraProgreso({
  marcados,
  total,
}: {
  marcados: number;
  total: number;
}) {
  const ancho = total === 0 ? 0 : Math.min(100, (marcados / total) * 100);

  return (
    <div className="flex flex-col gap-esp-1">
      <p className="font-texto text-meta">
        {marcados} de {total} pasos
      </p>
      <div
        className="w-full"
        style={{
          height: "var(--alto-pista-progreso, 6px)",
          backgroundColor: "var(--progreso-pista)",
        }}
        role="progressbar"
        aria-valuenow={marcados}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-label={`${marcados} de ${total} pasos`}
      >
        <div
          className="progreso-lineal h-full"
          style={{
            width: `${ancho}%`,
            backgroundImage: "var(--progreso)",
          }}
        />
      </div>
    </div>
  );
}
