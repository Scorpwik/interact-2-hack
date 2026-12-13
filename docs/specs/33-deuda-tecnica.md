# 33 · Deuda técnica

**Paso:** entrega final · **Rama:** `spec/33-deuda-tecnica` · **Dueño:** Raymond Portilla · **Estado:** implementada

## 1. Objetivo

Dejar en `docs/deuda-tecnica.md` los atajos que siguen, con archivo, riesgo y prioridad, sacados de las specs y de `docs/qa/`, no de una lista inventada.

## 2. Requisitos que cubre

| Requisito | Fuente | Cómo se cumple |
| --- | --- | --- |
| `docs/deuda-tecnica.md` al día | Rúbrica 2.4 | La tabla de este paso |

## 3. Fuera de alcance

- No se paga ninguna deuda aquí. El arreglo del indicador ya está en el PR #48 y la tabla lo señala.
- Los S-xx abiertos del PRD no se copian como si fueran deuda de código.

## 4. Diseño técnico

Un solo archivo, `docs/deuda-tecnica.md`. Columnas: atajo, dónde, riesgo, prioridad (alta, media, baja).

## 5. Casos y bordes

| Entrada | Resultado |
| --- | --- |
| CO1 | Aparece como Could descartado, prioridad baja, y el texto dice que no es un atajo |
| El cron de 24 h | Cita la spec 25 y el supuesto de Hobby, sin proponer otro plan de Vercel |

## 6. Supuestos y preguntas

- [SUPUESTO] La prioridad es del equipo para el día del evento, no una escala del PRD. Alta = el chequeo del repo no pasa o se muestra mal. Media = una regla puede fallar el día del evento sin que la pantalla lo diga. Baja = no cambia el uso.

## 7. Cómo se verifica

1. Cada fila cita un archivo del repo o un PR.
2. `npm run typecheck && npm test && npm run build`. Lint en rojo hasta el PR #48.
