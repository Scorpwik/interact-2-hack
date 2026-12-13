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

## 8. Pantallas

Wireframe: `docs/specs/28-ui-reasignacion-historial/wireframes/index.html`.

Capturas de «Reasignación e historial» en `/catalogo`: `docs/specs/28-ui-reasignacion-historial/capturas/390.png` y `1280.png`. La ruta real `/tareas/[id]/reasignar` usa esta vista y pide sesión.

Comparación: el wireframe tiene la hora nueva, los responsables, el aviso de que los pasos se conservan (R25) y una lista de historial. En 390 px van en columna. En el marco de 1280 px el esquema pone el formulario y el historial lado a lado. La captura no: en 1280 px el historial va arriba («Ana Torres · Inició la tarea») y debajo el formulario, con «Se conservan los pasos ya marcados» y la hora nueva. Es una sola columna de contenido.

## Tabla de archivos

| Archivo | Papel |
| --- | --- |
| — | Esta spec no nombra una ruta de código. El detalle está en la sección 4. |

## Resultados

El paso está en `main` (`docs/plan/estado.md`). Pull request [#21](https://github.com/Scorpwik/interact-2-hack/pull/21). Lo que se comprobó entonces está en la sección 7.

## Pendientes

Ningún pendiente propio de esta spec. Los atajos del repo están en [`docs/deuda-tecnica.md`](../deuda-tecnica.md).

