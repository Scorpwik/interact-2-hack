export function BandaSinConexion({ visible }: { visible: boolean }) {
  if (!visible) return null;

  return (
    <div
      role="status"
      className="fixed inset-x-0 top-0 z-20 border-b-4 border-aviso bg-superficie px-esp-4 py-esp-3 font-texto text-cuerpo text-texto"
    >
      Sin conexión. No puedes marcar pasos hasta que vuelva internet.
    </div>
  );
}
