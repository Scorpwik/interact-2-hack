# 23 · Reabrir una tarea completada

**Paso:** P24 · **Rama:** `feat/reabrir` · **Dueño:** Joshua Lozada · **Estado:** lista

## 1. Objetivo

Permitir a un administrador reabrir una tarea completada por error, conservando los pasos marcados y el registro de quién la reabrió.

## 2. Requisitos que cubre

| Requisito | Fuente | Cómo se cumple |
| --- | --- | --- |
| Reabrir | PRD R26, SH4, S-44 | RPC `reabrir_tarea` + `DialogoConfirmar` en `/tablero/[id]` |

## 3. Fuera de alcance

Que un estudiante reabra. Editar pasos al reabrir.

## 4. Diseño técnico

Columnas `reabierta_por` y `reabierta_en` en `tareas`. RPC `SECURITY DEFINER`: solo admin; exige `completada_en` no nulo; pone a nulo `completada_en`, `completada_por`, `completada_por_nombre`; `fuera_de_hora = false`; no toca pasos ni `iniciada_*`. El estado vuelve a En ejecución o Vencida según `vence_en` (vista `tareas_vista`).

## 5. Casos y bordes

| Entrada | Resultado |
| --- | --- |
| Completada, hora futura | En ejecución (pasos marcados) |
| Completada, hora pasada | Vencida |
| No completada | «Solo se reabren las tareas completadas.» |
| Estudiante | «Solo un administrador puede reabrir.» |

## 6. Supuestos y preguntas

- [SUPUESTO S-44] El registro de reapertura son `reabierta_por` y `reabierta_en`.

## 7. Cómo se verifica

Completar una tarea, reabrir desde el detalle del tablero, confirmar. lint, typecheck, test, build.

## Tabla de archivos

| Archivo | Papel |
| --- | --- |
| — | Esta spec no nombra una ruta de código. El detalle está en la sección 4. |

## Resultados

El paso está en `main` (`docs/plan/estado.md`). Pull request [#32](https://github.com/Scorpwik/interact-2-hack/pull/32). Lo que se comprobó entonces está en la sección 7.

## Pendientes

Ningún pendiente propio de esta spec. Los atajos del repo están en [`docs/deuda-tecnica.md`](../deuda-tecnica.md).

