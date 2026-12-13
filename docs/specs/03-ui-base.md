# 03 · Componentes base de la interfaz

**Paso:** P2 · **Rama:** `feat/ui-base` · **Dueño:** Raymond Portilla · **Estado:** lista

## 1. Objetivo

Publicar los componentes presentacionales de insignia, botón, avisos, campo y casilla, con las props de `docs/specs/01-contratos-ui.md`, y mostrarlos en `/catalogo` con datos de ejemplo de los bocetos.

## 2. Requisitos que cubre

| Requisito | Fuente | Cómo se cumple |
| --- | --- | --- |
| Nombres de los 5 estados y 4 marcas | PRD R11, R12 · D-01, D-02 | `Insignia` usa el texto exacto y un ícono lucide (16 px, trazo 2,4) |
| Confirmación y error tras cada acción | PRD R37 · DESIGN.md §5.8 · D-13 | `avisar()` y `ContenedorAvisos` con las variantes del contrato |
| Campo con etiqueta, obligatorio y error | DESIGN.md §5.5 · D-13 | `Campo`, `CampoTexto`, `AreaTexto`, `Casilla` |
| Botón primario, secundario y peligro | DESIGN.md §5.6 · D-05, D-06 | `Boton` con estados de reposo, hover, foco, presionado, deshabilitado y «Guardando…» |
| Radio 0, solo tokens, foco lima | D-07, D-09, D-05 | Clases mapeadas a tokens de `app/globals.css`; anillo lima |
| Textos en «tú», sin signos de exclamación | DESIGN.md §8 | Textos de botones, ayudas y avisos |
| Catálogo público | Anexo C | `/catalogo` con la marca «Datos de ejemplo» |

## 3. Fuera de alcance

Formulario de tarea (P6), navegación y login visual (P4), tarjetas y checklist (P8). No se edita `app/layout.tsx`: el catálogo monta `ContenedorAvisos`. En el PR se pide a Joshua montarlo en el layout para las pantallas reales.

## 4. Diseño técnico

Archivos: `components/ui-i2h/Insignia.tsx`, `Icono.tsx`, `Boton.tsx`, `Avisos.tsx`, `Campo.tsx`, `Casilla.tsx`, `index.ts`, `app/catalogo/page.tsx`.

| Componente | Props (01-contratos-ui.md) | Notas visuales |
| --- | --- | --- |
| `Icono` | `icono` lucide; tamaño 24 o 16 | `strokeWidth={2.4}`; `aria-hidden` |
| `Insignia` | `tipo: EstadoTarea \| MarcaTarea; detalle?` | Alto `--esp-6` visual 28 px con padding; borde 2 px; «Sin asignar» punteado; «Urgente» fondo `--marca-urgente-fondo`; «En ejecución» punto lima (`--radio-circulo`) |
| `Boton` | `variante`; `cargando?`; `motivoDeshabilitado?` + attrs de `<button>` | Alto mínimo `--tactil-min` (`min-h-esp-7`); `cargando` muestra «Guardando…» sin girar |
| `ContenedorAvisos`, `avisar()` | `variante`: confirmacion, error, por_vencer, tarea_abierta, bloqueo; `mensaje`; `accion?` | Sobre `sonner` (paquete, no se edita `components/ui/sonner.tsx`). Error: `aria-live="assertive"`, dura hasta cerrar. Confirmación: 4 s (DESIGN.md §5.8). Acción: control de 48 px |
| `Campo` | `etiqueta`; `name`; `obligatorio?`; `ayuda?`; `error?` | Envuelve el control; etiqueta 13 px; «(obligatorio)» escrito |
| `CampoTexto`, `AreaTexto` | las de `Campo` + attrs del control | Alto 48 px, texto 16 px, `aria-describedby` a ayuda o error |
| `Casilla` | las de `Campo` + attrs de checkbox | Área táctil 48 px; error con ícono de alerta |

`Insignia` no es interactiva. `detalle` se concatena al texto de las marcas que lo piden: «Por vencer · faltan 42 min», «En edición · Nombre».

Textos exactos de estado: Sin asignar, Pendiente, En ejecución, Vencida, Completada. Marcas: Por vencer, Urgente, En edición, Fuera de hora.

Íconos lucide: `UserRound` (sin asignar), `Circle` (pendiente), punto lima (en ejecución), `CircleAlert` (vencida), `Check` (completada), `Hourglass` (por vencer), `Zap` (urgente), `Lock` (en edición), `ClockAlert` (fuera de hora).

## 5. Casos y bordes

- Botón con `motivoDeshabilitado`: queda deshabilitado y el motivo se lee junto al control.
- Botón `cargando`: el texto pasa a «Guardando…», no hay ícono que gire, el control queda no pulsable.
- Aviso de error con `accion: { texto: "Reintentar", onClick }`: el botón reintenta y el aviso permanece hasta cerrarlo.
- Campo obligatorio vacío con `error`: borde rojo, ícono «!» y mensaje, ligados con `aria-invalid` y `aria-describedby`.
- Insignia `por_vencer` sin `detalle`: muestra solo «Por vencer». Con `detalle`: «Por vencer · {detalle}».

## 6. Supuestos y preguntas

- [SUPUESTO] El punto lima de «En ejecución» usa `--radio-circulo`, la excepción de D-07 (DESIGN.md §4.2).
- [SUPUESTO] La duración de 4 s de la confirmación sale de DESIGN.md §5.8; no hay token de duración de toasts.
- [SUPUESTO] `Icono` no está en la tabla de props de `01-contratos-ui.md`; es un envoltorio interno para el trazo 2,4 (DESIGN.md §4.2).
- Pregunta para el equipo: ninguna. Montar `ContenedorAvisos` en `app/layout.tsx` lo hace Joshua.

## 7. Cómo se verifica

- Abrir `/catalogo` en 390 px y 1280 px: cada componente en todos sus estados, con la marca «Datos de ejemplo».
- Recorrer con Tab: foco lima en botones, campos y casillas (D-05); alto mínimo 48 px (D-06).
- Sin scroll horizontal en 360 px (D-15). Radio 0 salvo el punto lima (D-07).
- `npm run lint`, `npm run typecheck`, `npm test` y `npm run build`.

## 8. Pantallas

Wireframe en gris, a 390 px y 1280 px: `docs/specs/03-ui-base/wireframes/index.html`.

Capturas del catálogo, sección «Insignias de estado»: `docs/specs/03-ui-base/capturas/390.png` y `docs/specs/03-ui-base/capturas/1280.png`.

Comparación: el wireframe junta los nombres de estado, tres botones, un aviso y un campo. En `/catalogo` eso está partido en «Insignias de estado», «Insignias de marca», «Botones», «Avisos» y «Campos». La captura usa los tokens de DESIGN.md (fondo oscuro, texto e ícono, radio 0). El wireframe no pinta el color de cada estado: eso lo fija DESIGN.md, no la estructura.

## Tabla de archivos

| Archivo | Papel |
| --- | --- |
| `app/globals.css` | Lo nombra esta spec |
| `app/layout.tsx` | Lo nombra esta spec |
| `components/ui-i2h/Insignia.tsx` | Lo nombra esta spec |
| `app/catalogo/page.tsx` | Lo nombra esta spec |
| `components/ui/sonner.tsx` | Lo nombra esta spec |

## Resultados

El paso está en `main` (`docs/plan/estado.md`). Pull request [#5](https://github.com/Scorpwik/interact-2-hack/pull/5). Lo que se comprobó entonces está en la sección 7.

## Pendientes

Ningún pendiente propio de esta spec. Los atajos del repo están en [`docs/deuda-tecnica.md`](../deuda-tecnica.md).

