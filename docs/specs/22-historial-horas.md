# 22 · Historial de completadas y horas que le quedan

**Paso:** P23 · **Rama:** `feat/panel-historial` · **Dueño:** Joshua Lozada · **Estado:** lista

## 1. Objetivo

Mostrar el historial de tareas completadas de cada estudiante y cuántas horas de disponibilidad le quedan en el día.

## 2. Requisitos que cubre

| Requisito | Fuente | Cómo se cumple |
| --- | --- | --- |
| Historial | PRD R36, SH6 | `/estudiantes/[id]` con `CompletadasVista` |
| Horas que le quedan | PRD R29, SH5 | `horasRestantesTexto`: «Le quedan 2 h 30 min» |

## 3. Fuera de alcance

Reabrir (P24). Avisos con la app cerrada (P25).

## 4. Diseño técnico

`listarCompletadasDe(perfilId)`: tareas en estado completada donde el estudiante es responsable.

Horas restantes: suma, en Ecuador, de los minutos de cada bloque de hoy que aún no han pasado (si ahora está dentro del bloque, cuenta solo el resto hasta `hasta`).

## 5. Casos y bordes

| Entrada | Resultado |
| --- | --- |
| Sin completadas | Estado vacío de `CompletadasVista` |
| Ahora 10:00, bloque 08:00–14:00 | «Le quedan 4 h» |
| Fuera de horario | «Le quedan 0 min» |

## 6. Supuestos y preguntas

- [SUPUESTO R29] Se suman todos los bloques de hoy que faltan, no solo el último.

## 7. Cómo se verifica

Abrir un estudiante del panel y ver completadas. En el panel, el texto «Le quedan …». lint, typecheck, test, build.

## Tabla de archivos

| Archivo | Papel |
| --- | --- |
| — | Esta spec no nombra una ruta de código. El detalle está en la sección 4. |

## Resultados

El paso está en `main` (`docs/plan/estado.md`). Pull request [#26](https://github.com/Scorpwik/interact-2-hack/pull/26). Lo que se comprobó entonces está en la sección 7.

## Pendientes

Ningún pendiente propio de esta spec. Los atajos del repo están en [`docs/deuda-tecnica.md`](../deuda-tecnica.md).

