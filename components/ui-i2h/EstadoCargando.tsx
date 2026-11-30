export function EstadoCargando({ filas }: { filas: number }) {
  return (
    <div aria-busy="true" className="flex flex-col gap-esp-3">
      <p className="font-texto text-cuerpo text-texto-suave">Cargando</p>
      {Array.from({ length: filas }, (_, indice) => (
        <div
          key={indice}
          className="h-esp-7 border border-borde bg-superficie"
        />
      ))}
    </div>
  );
}
