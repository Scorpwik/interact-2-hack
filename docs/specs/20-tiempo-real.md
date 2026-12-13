# 20 · Tiempo real y aviso por vencer

**Paso:** P19 · **Rama:** `feat/tiempo-real` · **Dueño:** Joshua Lozada · **Estado:** lista

## 1. Objetivo

Que el tablero y «Mis tareas» se actualicen al marcar un paso, y que el aviso «por vencer» salga dentro de la herramienta cuando una tarea cruza los 60 minutos.

## 2. Requisitos que cubre

| Requisito | Fuente | Cómo se cumple |
| --- | --- | --- |
| Ver cambios al momento | PRD R23 | Realtime en `tareas`, `pasos`, `responsables`, `observaciones` + `router.refresh` agrupado |
| Aviso por vencer | PRD R14, M6, S-39 | `useAvisoPorVencer`: ámbar, «⧗ "Nombre" vence en 60 min», «Ver tarea» |
| Una vez por sesión | PLAN P19 | `sessionStorage` por id de tarea |
| Sin responsables | S-39 | Solo administradores |

## 3. Fuera de alcance

Aviso con la herramienta cerrada (SH3, P25). Push del sistema operativo.

## 4. Diseño técnico

Migración `20261130190000_realtime.sql`: `alter publication supabase_realtime add table` de las cuatro tablas.

`lib/tiempo-real/use-cambios.ts`: un canal, eventos `*`, retraso de 250 ms para agrupar.

`lib/tiempo-real/use-aviso-por-vencer.ts`: cada minuto y tras un cambio; avisa solo si los minutos restantes pasan de > 60 a ≤ 60 y la tarea sigue abierta. Administrador: todas. Estudiante: las que ve (responsable o urgente). Sin responsables: solo admin.

Se engancha en `tablero-cliente.tsx` y en un cliente nuevo de `mis-tareas`.

## 5. Casos y bordes

| Entrada | Resultado |
| --- | --- |
| Un estudiante marca un paso | El tablero abierto se refresca sin recargar a mano |
| Tarea a 61 min, pasa un minuto | Aviso una vez, con «Ver tarea» a `/tarea/[id]` |
| Recargar la misma sesión | No se vuelve a mostrar |
| Sin asignar por vencer | Solo administradores |
| Completada o vencida | No avisa |

## 6. Supuestos y preguntas

- [SUPUESTO S-39] El estudiante no recibe aviso de una tarea que no ve.
- [SUPUESTO] «Cruza» significa que el cliente vio más de 60 min y después 60 o menos, no el estado al abrir la página.

## 7. Cómo se verifica

Dos navegadores: marcar un paso y ver el tablero. Crear una tarea a 61 min y esperar el aviso. lint, typecheck, test, build.

## Tabla de archivos

| Archivo | Papel |
| --- | --- |
| `lib/tiempo-real/use-cambios.ts` | Lo nombra esta spec |
| `lib/tiempo-real/use-aviso-por-vencer.ts` | Lo nombra esta spec |

## Resultados

El paso está en `main` (`docs/plan/estado.md`). Pull request [#24](https://github.com/Scorpwik/interact-2-hack/pull/24). Lo que se comprobó entonces está en la sección 7.

## Pendientes

Ningún pendiente propio de esta spec. Los atajos del repo están en [`docs/deuda-tecnica.md`](../deuda-tecnica.md).

