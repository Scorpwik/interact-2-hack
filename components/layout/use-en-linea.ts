"use client";

import { useEffect, useState } from "react";

export function useEnLinea() {
  const [enLinea, setEnLinea] = useState(true);

  useEffect(() => {
    function actualizar() {
      setEnLinea(navigator.onLine);
    }
    actualizar();
    window.addEventListener("online", actualizar);
    window.addEventListener("offline", actualizar);
    return () => {
      window.removeEventListener("online", actualizar);
      window.removeEventListener("offline", actualizar);
    };
  }, []);

  return enLinea;
}
