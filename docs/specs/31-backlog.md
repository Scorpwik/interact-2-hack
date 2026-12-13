# 31 · Backlog del Must

**Paso:** entrega final · **Rama:** `spec/31-backlog` · **Dueño:** Raymond Portilla · **Estado:** implementada

## 1. Objetivo

Dejar las 15 historias del Must en `docs/backlog/`, con criterios DADO / CUANDO / ENTONCES que salen del PRD, y un índice que las lleva a su regla, su spec y su pull request.

## 2. Requisitos que cubre

| Requisito | Fuente | Cómo se cumple |
| --- | --- | --- |
| Historias del Must en `docs/backlog/` | Rúbrica 2.3 | `M01-login.md` a `M15-mensajes.md` |
| Criterios DADO / CUANDO / ENTONCES | Rúbrica 2.3 | Cada archivo, uno o más criterios por regla |
| Sin requisitos nuevos | AGENTS.md regla 1 | Cada criterio cita una R# o un M#. Lo no cerrado cita el S-xx |

## 3. Fuera de alcance

- No se reescriben las specs ni el PRD (eso es la spec 32 y la 35).
- SH1–SH6, CO1, CO2 y W1–W4 no tienen historia propia. El índice dice dónde están.

## 4. Diseño técnico

| Archivo | Qué es |
| --- | --- |
| `docs/backlog/README.md` | Índice: historia, R#, spec y pull request |
| `docs/backlog/M01-login.md` … `M15-mensajes.md` | Historia, reglas, criterios y dónde está |

## 5. Casos y bordes

| Entrada | Resultado |
| --- | --- |
| Alguien lee M04 | Ve crear con checklist, lugar y vencimiento, el bloqueo «en edición» y qué no se puede eliminar, con R7, R13, R21 y R22 |
| Una regla sigue en [SUPUESTO] | El criterio lo cita (S-37, S-40, S-41, S-42, S-43, S-45, S-47, S-48, S-05, S-21, S-31, S-38, S-39) y no lo da por cerrado |
| CO1 | El índice y M11 dicen que no se construyó |

## 6. Supuestos y preguntas

- [SUPUESTO] Los pull requests del índice son los que ya están mergeados en `main` a la fecha de esta spec. No se inventan números.

## 7. Cómo se verifica

1. Hay 15 archivos M01–M15 y el índice enlaza cada uno.
2. Cada criterio tiene DADO, CUANDO y ENTONCES, y una R# o un M#.
3. `npm run typecheck && npm test && npm run build` pasan. `npm run lint` en esta rama sigue en rojo por `IndicadorCumplimiento.tsx`, ya corregido en el PR #48, que este paso no vuelve a tocar.
