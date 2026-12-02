export function EstadoCargando({ filas }: { filas: number }) {
  return (
    <div aria-busy="true" aria-live="polite" className="flex flex-col gap-esp-3">
      <p className="font-texto text-cuerpo text-texto-suave">Cargando</p>
      <div className="h-esp-1 w-full bg-borde" aria-hidden>
        <div className="barra-carga h-full bg-accion" />
      </div>
      {Array.from({ length: filas }, (_, indice) => (
        <div
          key={indice}
          className="flex flex-col gap-esp-3 border-2 border-borde bg-superficie p-esp-4"
        >
          <div className="h-esp-3 w-1/3 bg-borde" />
          <div className="h-esp-4 w-2/3 bg-borde" />
          <div className="h-esp-2 w-1/2 bg-borde" />
        </div>
      ))}
    </div>
  );
}
