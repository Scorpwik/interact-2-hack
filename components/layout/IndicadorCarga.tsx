"use client";

import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export function IndicadorCarga() {
  const ruta = usePathname();
  const parametros = useSearchParams();
  const actual = `${ruta}?${parametros.toString()}`;
  const [destino, setDestino] = useState<string | null>(null);
  const visible = destino !== null && destino !== actual;

  useEffect(() => {
    function alClick(evento: MouseEvent) {
      if (evento.defaultPrevented || evento.button !== 0) return;
      if (evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) return;
      const enlace = (evento.target as Element | null)?.closest("a");
      if (!enlace) return;
      const href = enlace.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:")) return;
      let destinoUrl: URL;
      try {
        destinoUrl = new URL(href, window.location.href);
      } catch {
        return;
      }
      if (destinoUrl.origin !== window.location.origin) return;
      if (
        destinoUrl.pathname === window.location.pathname &&
        destinoUrl.search === window.location.search
      ) {
        return;
      }
      setDestino(`${destinoUrl.pathname}?${destinoUrl.searchParams.toString()}`);
    }

    document.addEventListener("click", alClick);
    return () => document.removeEventListener("click", alClick);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const id = window.setTimeout(() => setDestino(null), 8000);
    return () => window.clearTimeout(id);
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 top-0 z-50"
    >
      <div className="barra-carga h-esp-1 bg-accion" />
      <span className="sr-only">Cargando</span>
    </div>
  );
}
