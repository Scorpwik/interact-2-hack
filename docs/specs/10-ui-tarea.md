# 10 · Componentes de tarea, checklist y deslizar

**Paso:** P8 · **Rama:** `feat/ui-tarea` · **Dueño:** Raymond Portilla · **Estado:** lista

## 1. Objetivo

Tarjeta de tarea, tarjeta señal, checklist, deslizador y vistas de mis tareas y detalle, presentacionales.

## 2. Requisitos que cubre

| Requisito | Fuente | Cómo se cumple |
| --- | --- | --- |
| Anatomía de la tarjeta | DESIGN.md §5.2 · D-20 | Insignias, temporizador con palabra, nombre, lugar, barra, iniciales |
| En edición | R30, D-14, D-20 | No es enlace; muestra «En edición · Nombre» |
| Tarjeta señal | DESIGN.md §5.3 · D-08 | Una por vista, barrido 900 ms, nada con reducir movimiento |
| Checklist 56 px | DESIGN.md §5.4 · D-06 | Estados marcar, autor, candado sin conexión |
| Deslizar | DESIGN.md §5.7 · R16 · D-12 | Bloqueado con motivo; 85 %; teclado confirma |

## 3. Fuera de alcance

Conectar datos reales (P9). Porcentaje CO1 (P28).

## 4. Diseño técnico

Props según `01-contratos-ui.md`. `BarraProgreso` muestra «N de M pasos». El deslizador usa pointer events; Enter o espacio abre `window.confirm` y llama `onCompletar`.

## 5. Casos y bordes

- `marcas` incluye `en_edicion`: la tarjeta no navega.
- Sin conexión: el ítem no llama `onAlternar`; el deslizador queda bloqueado con «Sin conexión».
- Completada: el deslizador muestra «Completada».

## 6. Supuestos y preguntas

- [SUPUESTO] Confirmación por teclado usa `window.confirm` hasta P13 (`DialogoConfirmar`).
- [SUPUESTO] Iniciales: máximo 3 + «+N».

## 7. Cómo se verifica

- `/catalogo` en 360, 390 y 1280 px, teclado y reducir movimiento.
- lint, typecheck, test, build.

## 8. Pantallas

Wireframe: `docs/specs/10-ui-tarea/wireframes/index.html`.

Capturas de «Tarjetas, checklist y deslizar» en `/catalogo`: `docs/specs/10-ui-tarea/capturas/390.png` y `1280.png`. La ruta real `/tarea/[id]` usa esta vista y pide sesión.

Comparación: el wireframe tiene la tarjeta (nombre, estado, lugar), dos pasos y la pista «Deslizar para completar». El catálogo muestra la tarjeta, el checklist y el deslizador. La pista real es el deslizador de DESIGN.md (56 px); el wireframe solo marca el lugar. En 390 px va en una columna. En 1280 px la tarjeta no se parte en dos columnas.

## Tabla de archivos

| Archivo | Papel |
| --- | --- |
| — | Esta spec no nombra una ruta de código. El detalle está en la sección 4. |

## Resultados

El paso está en `main` (`docs/plan/estado.md`). Pull request [#15](https://github.com/Scorpwik/interact-2-hack/pull/15). Lo que se comprobó entonces está en la sección 7.

## Pendientes

Ningún pendiente propio de esta spec. Los atajos del repo están en [`docs/deuda-tecnica.md`](../deuda-tecnica.md).

