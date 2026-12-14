"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Calendar, ChevronLeft, ChevronRight, Minus, Plus } from "lucide-react";

import {
  DIAS_CORTOS,
  MESES,
  armarLocal,
  etiquetaLocal,
  mesSiguiente,
  partirLocal,
  rejillaMes,
} from "@/lib/calendario";
import { Campo } from "./Campo";
import { Icono } from "./Icono";

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

function ciclar(valor: number, delta: number, tope: number): number {
  return (valor + delta + tope) % tope;
}

/** Número de dos dígitos que se puede escribir a mano además de usar + y −. */
function NumeroEditable({
  valor,
  tope,
  etiqueta,
  onFijar,
}: {
  valor: number;
  tope: number;
  etiqueta: string;
  onFijar: (valor: number) => void;
}) {
  const [borrador, setBorrador] = useState<string | null>(null);
  const visible = borrador ?? String(valor).padStart(2, "0");

  function fijar() {
    if (borrador === null) return;
    const numero = Number.parseInt(borrador, 10);
    if (!Number.isNaN(numero)) onFijar(Math.min(tope - 1, Math.max(0, numero)));
    setBorrador(null);
  }

  return (
    <input
      type="text"
      inputMode="numeric"
      autoComplete="off"
      maxLength={2}
      aria-label={etiqueta}
      value={visible}
      onFocus={(evento) => evento.currentTarget.select()}
      onChange={(evento) => setBorrador(evento.target.value.replace(/\D/g, "").slice(0, 2))}
      onBlur={fijar}
      onKeyDown={(evento) => {
        if (evento.key === "Enter") {
          evento.preventDefault();
          fijar();
          evento.currentTarget.blur();
        } else if (evento.key === "ArrowUp" || evento.key === "ArrowDown") {
          evento.preventDefault();
          setBorrador(null);
          onFijar((valor + (evento.key === "ArrowUp" ? 1 : -1) + tope) % tope);
        }
      }}
      className={`h-esp-7 w-[4ch] min-w-esp-7 border-2 border-borde-control bg-superficie text-center font-display text-h2 font-black text-texto ${FOCO}`}
    />
  );
}

function ahoraEcuador(): { anio: number; mes: number; dia: number } {
  const partes = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Guayaquil",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const leer = (tipo: string) =>
    Number(partes.find((parte) => parte.type === tipo)?.value ?? "1");
  return { anio: leer("year"), mes: leer("month"), dia: leer("day") };
}

export function SelectorFechaHora({
  etiqueta,
  name,
  obligatorio,
  ayuda,
  error,
  value,
  defaultValue,
  onChange,
}: {
  etiqueta: string;
  name: string;
  obligatorio?: boolean;
  ayuda?: string;
  error?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (valor: string) => void;
}) {
  const id = useId();
  const raiz = useRef<HTMLDivElement>(null);
  const inicial = partirLocal(value ?? defaultValue ?? "");
  const [interno, setInterno] = useState(inicial ? armarLocal(inicial.anio, inicial.mes, inicial.dia, inicial.hora, inicial.minuto) : "");
  const actual = value ?? interno;
  const partes = partirLocal(actual);
  const [abierto, setAbierto] = useState(false);
  const [anio, setAnio] = useState(inicial?.anio ?? 2026);
  const [mes, setMes] = useState(inicial?.mes ?? 12);
  const [hora, setHora] = useState(inicial?.hora ?? 10);
  const [minuto, setMinuto] = useState(inicial?.minuto ?? 0);
  const [hoy, setHoy] = useState("");

  function cambiar(siguiente: string) {
    if (value === undefined) setInterno(siguiente);
    onChange?.(siguiente);
  }

  function abrir() {
    const fecha = ahoraEcuador();
    setHoy(armarLocal(fecha.anio, fecha.mes, fecha.dia, 0, 0).slice(0, 10));
    const elegido = partirLocal(actual);
    if (elegido) {
      setAnio(elegido.anio);
      setMes(elegido.mes);
      setHora(elegido.hora);
      setMinuto(elegido.minuto);
    } else {
      setAnio(fecha.anio);
      setMes(fecha.mes);
    }
    setAbierto(true);
  }

  function elegirDia(dia: number) {
    cambiar(armarLocal(anio, mes, dia, hora, minuto));
    setAbierto(false);
  }

  function moverHora(delta: number) {
    const siguiente = ciclar(hora, delta, 24);
    setHora(siguiente);
    if (partes) cambiar(armarLocal(partes.anio, partes.mes, partes.dia, siguiente, minuto));
  }

  function moverMinuto(delta: number) {
    const siguiente = ciclar(minuto, delta, 60);
    setMinuto(siguiente);
    if (partes) cambiar(armarLocal(partes.anio, partes.mes, partes.dia, hora, siguiente));
  }

  function fijarHora(siguiente: number) {
    setHora(siguiente);
    if (partes) cambiar(armarLocal(partes.anio, partes.mes, partes.dia, siguiente, minuto));
  }

  function fijarMinuto(siguiente: number) {
    setMinuto(siguiente);
    if (partes) cambiar(armarLocal(partes.anio, partes.mes, partes.dia, hora, siguiente));
  }

  function moverMes(delta: number) {
    const siguiente = mesSiguiente(anio, mes, delta);
    setAnio(siguiente.anio);
    setMes(siguiente.mes);
  }

  useEffect(() => {
    if (!abierto) return;
    function fuera(evento: MouseEvent) {
      if (!raiz.current?.contains(evento.target as Node)) setAbierto(false);
    }
    function tecla(evento: KeyboardEvent) {
      if (evento.key === "Escape") setAbierto(false);
    }
    document.addEventListener("mousedown", fuera);
    document.addEventListener("keydown", tecla);
    return () => {
      document.removeEventListener("mousedown", fuera);
      document.removeEventListener("keydown", tecla);
    };
  }, [abierto]);

  const celdas = rejillaMes(anio, mes);
  const etiquetaVisible = etiquetaLocal(actual);
  const describedBy =
    [error ? `${id}-error` : null, ayuda && !error ? `${id}-ayuda` : null]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div ref={raiz} className="relative">
      <Campo
        etiqueta={etiqueta}
        name={name}
        id={id}
        obligatorio={obligatorio}
        ayuda={ayuda}
        error={error}
        idError={`${id}-error`}
        idAyuda={`${id}-ayuda`}
      >
        <button
          id={id}
          type="button"
          aria-haspopup="dialog"
          aria-expanded={abierto}
          aria-label={
            etiquetaVisible
              ? `${etiqueta}: ${etiquetaVisible}`
              : `${etiqueta}: elige fecha y hora`
          }
          aria-describedby={describedBy}
          onClick={() => (abierto ? setAbierto(false) : abrir())}
          className={`flex min-h-esp-7 w-full items-center justify-between gap-esp-3 border-2 bg-superficie px-esp-3 text-left font-texto text-cuerpo ${error ? "border-error" : "border-borde-control"} ${FOCO}`}
        >
          <span className={etiquetaVisible ? "text-texto" : "text-texto-suave"}>
            {etiquetaVisible || "Elige fecha y hora"}
          </span>
          <Icono icono={Calendar} />
        </button>
        <input type="hidden" name={name} value={actual} />
      </Campo>
      {abierto ? (
        <div
          role="dialog"
          aria-label="Elegir fecha y hora"
          className="relative z-10 mt-esp-2 w-full min-w-0 border-2 border-borde-control bg-superficie p-esp-3"
        >
          <div className="mb-esp-3 flex items-center justify-between gap-esp-2">
            <button
              type="button"
              aria-label="Mes anterior"
              onClick={() => moverMes(-1)}
              className={`inline-flex size-esp-7 items-center justify-center text-texto ${FOCO}`}
            >
              <Icono icono={ChevronLeft} />
            </button>
            <p className="min-w-0 flex-1 break-words text-center font-display text-h2 font-black uppercase">
              {MESES[mes - 1]} {anio}
            </p>
            <button
              type="button"
              aria-label="Mes siguiente"
              onClick={() => moverMes(1)}
              className={`inline-flex size-esp-7 items-center justify-center text-texto ${FOCO}`}
            >
              <Icono icono={ChevronRight} />
            </button>
          </div>
          <div className="grid grid-cols-7">
            {DIAS_CORTOS.map((dia) => (
              <span
                key={dia}
                className="flex h-esp-6 items-center justify-center font-texto text-meta text-texto-suave"
              >
                {dia}
              </span>
            ))}
            {celdas.map((dia, indice) => {
              if (dia === 0) return <span key={`vacio-${indice}`} />;
              const iso = armarLocal(anio, mes, dia, 0, 0).slice(0, 10);
              const elegido = partes?.anio === anio && partes.mes === mes && partes.dia === dia;
              const esHoy = hoy === iso;
              return (
                <button
                  key={iso}
                  type="button"
                  aria-pressed={elegido}
                  aria-label={`${dia} de ${MESES[mes - 1]} de ${anio}`}
                  onClick={() => elegirDia(dia)}
                  className={`inline-flex min-h-esp-7 w-full items-center justify-center font-texto text-cuerpo ${FOCO} ${elegido ? "bg-accion text-texto-sobre-accion" : "text-texto"} ${esHoy && !elegido ? "outline-2 outline-foco" : ""}`}
                >
                  {dia}
                </button>
              );
            })}
          </div>
          <div className="mt-esp-3 flex flex-wrap items-center justify-between gap-esp-3 border-t border-borde pt-esp-3">
            <div className="flex items-center gap-esp-2">
              <span className="font-texto text-meta text-texto-suave">Hora</span>
              <button type="button" aria-label="Hora anterior" onClick={() => moverHora(-1)} className={`inline-flex size-esp-7 items-center justify-center border-2 border-borde-control text-texto ${FOCO}`}>
                <Icono icono={Minus} />
              </button>
              <NumeroEditable valor={hora} tope={24} etiqueta="Hora (0 a 23)" onFijar={fijarHora} />
              <button type="button" aria-label="Hora siguiente" onClick={() => moverHora(1)} className={`inline-flex size-esp-7 items-center justify-center border-2 border-borde-control text-texto ${FOCO}`}>
                <Icono icono={Plus} />
              </button>
            </div>
            <div className="flex items-center gap-esp-2">
              <span className="font-texto text-meta text-texto-suave">Minuto</span>
              <button type="button" aria-label="Minuto anterior" onClick={() => moverMinuto(-1)} className={`inline-flex size-esp-7 items-center justify-center border-2 border-borde-control text-texto ${FOCO}`}>
                <Icono icono={Minus} />
              </button>
              <NumeroEditable valor={minuto} tope={60} etiqueta="Minuto (0 a 59)" onFijar={fijarMinuto} />
              <button type="button" aria-label="Minuto siguiente" onClick={() => moverMinuto(1)} className={`inline-flex size-esp-7 items-center justify-center border-2 border-borde-control text-texto ${FOCO}`}>
                <Icono icono={Plus} />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
