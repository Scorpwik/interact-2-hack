# 07 · Componentes del formulario de tarea

**Paso:** P6 · **Rama:** `feat/ui-formulario-tarea` · **Dueño:** Raymond Portilla · **Estado:** lista

## 1. Objetivo

Publicar el formulario de crear y editar tarea, presentacional, con editor de pasos, selector de responsables y casilla de urgente, y mostrarlo en `/catalogo`.

## 2. Requisitos que cubre

| Requisito | Fuente | Cómo se cumple |
| --- | --- | --- |
| Campos de la tarea | PRD R7 · DESIGN.md §5.5 | Nombre, descripción, vencimiento, lugar, pasos, responsables, urgente |
| Al menos un paso | PRD R7 | `EditorPasos` no quita el último y explica el motivo |
| Disponibilidad en el selector | PRD R28 · DESIGN.md §5.5 | No disponible deshabilitado con motivo, salvo `urgente` |
| Errores por campo | D-13 | Props `errores` con borde rojo, ícono y mensaje |
| Fecha y hora | PRD R10 · DESIGN.md DD-01, DD-14 | `SelectorFechaHora`: calendario propio, oscuro, radio 0. El valor sigue siendo `YYYY-MM-DDTHH:mm` en hora de Ecuador |
| Urgente a todos | PRD R27 | `CasillaUrgente` con la nota de DESIGN.md |

## 3. Fuera de alcance

Guardar en la base (P7). Validación de servidor. Navegación (P4).

## 4. Diseño técnico

Archivos: `components/ui-i2h/EditorPasos.tsx`, `SelectorResponsables.tsx`, `CasillaUrgente.tsx`, `components/pantallas/FormularioTareaVista.tsx`, sección en `app/catalogo/page.tsx`.

| Componente | Props | Notas |
| --- | --- | --- |
| `EditorPasos` | `pasos: string[]; onChange; error?` | «+ Agregar paso»; quitar con botón 48 px y nombre accesible |
| `SelectorResponsables` | `opciones: OpcionResponsable[]; urgente; onAlternar(id)` | `aria-pressed`; deshabilitado si `!disponible && !urgente` |
| `CasillaUrgente` | `marcada; onChange(marcada)` | Nota: «Urgente: se asigna a todos los estudiantes, estén o no disponibles» |
| `FormularioTareaVista` | `modo; valores; opciones; errores; accion` | Botones «Guardar tarea» y «Cancelar»; `name` en campos para FormData |

`valores` (no está en `lib/tipos.ts`; se documenta aquí):

```ts
{ nombre: string; descripcion: string; vence: string; lugar: string; pasos: string[]; urgente: boolean }
```

`errores`: claves `nombre`, `descripcion`, `vence`, `lugar`, `pasos`, `responsables`.

## 5. Casos y bordes

- Un solo paso: el botón quitar está deshabilitado con el motivo «Deja al menos un paso».
- Persona no disponible y tarea no urgente: no se puede seleccionar; se lee `disponibilidadTexto`.
- Con urgente, las mismas personas se pueden seleccionar.
- `errores.nombre` muestra el mensaje bajo el campo Nombre.

## 6. Supuestos y preguntas

- [SUPUESTO] `cargando` en `FormularioTareaVista` (prompt de P6) no está en `01-contratos-ui.md`. Se acepta como prop opcional para «Guardando…». Pedir que entre al contrato.
- [SUPUESTO] Forma de `valores` (R7). Pedir el tipo en `lib/tipos.ts`.
- [SUPUESTO] «Cancelar» es un enlace a `/tareas` en modo crear y a `/tablero` no: href `/tareas` (Anexo A).
- Pregunta: ninguna bloqueante.

## 7. Cómo se verifica

- `/catalogo`: formulario vacío, con errores y en modo editar, en 390 y 1280 px, con teclado.
- `npm run lint && npm run typecheck && npm test && npm run build`.

## 8. Pantallas

Wireframe: `docs/specs/07-ui-formulario-tarea/wireframes/index.html`.

Capturas de «Formulario de tarea» en `/catalogo`: `docs/specs/07-ui-formulario-tarea/capturas/390.png` y `1280.png`. La ruta real es `/tareas/nueva` y usa esta misma vista; pide sesión.

Comparación: el wireframe apila nombre, descripción, vencimiento, lugar, un paso, responsables y Guardar / Cancelar. El catálogo muestra esos campos en el mismo orden. En 1280 px el formulario sigue en una columna, no en dos: el wireframe de escritorio también lo deja en un solo bloque. El calendario de hora es un control real; el wireframe solo reserva el campo.

## Tabla de archivos

| Archivo | Papel |
| --- | --- |
| `components/ui-i2h/EditorPasos.tsx` | Lo nombra esta spec |
| `components/pantallas/FormularioTareaVista.tsx` | Lo nombra esta spec |
| `app/catalogo/page.tsx` | Lo nombra esta spec |
| `lib/tipos.ts` | Lo nombra esta spec |

## Resultados

El paso está en `main` (`docs/plan/estado.md`). Pull request [#14](https://github.com/Scorpwik/interact-2-hack/pull/14). Lo que se comprobó entonces está en la sección 7.

## Pendientes

Ningún pendiente propio de esta spec. Los atajos del repo están en [`docs/deuda-tecnica.md`](../deuda-tecnica.md).

