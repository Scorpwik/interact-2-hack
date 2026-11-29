# 28 · Componentes de reasignación e historial

**Paso:** P31 · **Rama:** `feat/ui-reasignacion-historial` · **Dueño:** Raymond Portilla · **Estado:** lista

## 1. Objetivo

Mostrar el historial de ejecución y el formulario para reasignar una tarea vencida, presentacionales.

## 2. Requisitos que cubre

| Requisito | Fuente | Cómo se cumple |
| --- | --- | --- |
| Quién y cuándo | R23, M9 | `HistorialEjecucion` con hora ya formateada |
| Reasignar vencida | R25, M10 | `ReasignarVista` con nueva hora obligatoria y `SelectorResponsables` |

## 3. Fuera de alcance

La acción de servidor (P17). Conectar el detalle del administrador (P20).

## 4. Diseño técnico

Props de `01-contratos-ui.md`. Los pasos marcados se listan como conservados [SUPUESTO: texto «Se conservan los pasos ya marcados»].

## 5. Casos y bordes

- Sin eventos: estado vacío.
- Error en `nuevaHora`: campo con error.

## 6. Supuestos y preguntas

- [SUPUESTO] Texto de pasos conservados (R25).

## 7. Cómo se verifica

- `/catalogo` en 390 y 1280 px con teclado. lint, typecheck, build.
