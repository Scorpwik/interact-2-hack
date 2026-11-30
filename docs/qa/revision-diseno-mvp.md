# Revisión de diseño del MVP · P12

**Fecha:** 30 de noviembre de 2026 · **Rama:** `docs/revision-diseno-mvp` · **Entorno:** `npm run dev` en local (`http://localhost:3000`)

**Pantallas del MVP:** `/login`, lista de tareas del estudiante, detalle de tarea, `/tablero`, `/tareas`.

**Anchos:** 360, 390 y 1280 px. Teclado (Tab) y preferencia «reducir movimiento» (CSS y código).

**Datos:** P29 (carga de `datos-demo/demo.json`) sigue pendiente. El login con `mateo.cruz@example.com` / `demo-mateo` responde «Correo o contraseña incorrectos.» No se inventaron cuentas. Las pantallas autenticadas se revisaron en código (`app/(estudiante)/**`, `app/(admin)/tablero/**`, `app/(admin)/tareas/**`) y, en vivo, en `/catalogo` (mismas piezas presentacionales) y en `/login`.

**Impeccable:** no se ejecutó `/impeccable init` ni `/impeccable document`. La crítica sigue DESIGN.md §8–§9 y la skill de crítica de interfaz del repo.

## Cómo leer la tabla

- **pasa / no pasa / no aplica** según DESIGN.md §9.
- **Pantalla «componentes»:** `/catalogo` y los archivos de `components/ui-i2h/`, `components/layout/` y `components/pantallas/`.
- **Pantalla «app»:** rutas reales de Joshua.

## Tabla D-01 a D-20

| Criterio | Pantalla | Resultado | Nota |
| --- | --- | --- | --- |
| D-01 Nombres de estados y marcas | componentes | pasa | `Insignia` usa Sin asignar, Pendiente, En ejecución, Vencida, Completada y Por vencer, Urgente, En edición, Fuera de hora. |
| D-01 | login | no aplica | No muestra estados. |
| D-01 | mis tareas (app) | pasa | Usa `Insignia` con los mismos nombres. |
| D-01 | detalle (app) | pasa | Igual. |
| D-01 | tablero (app) | pasa | `TableroVista` + `Insignia`. El grupo de completadas se titula «Terminadas» (DESIGN.md §5.9 / R31), no es el nombre del estado. |
| D-01 | tareas (app) | pasa | Lista con `Insignia`. |
| D-02 Estado no solo por color | componentes / app | pasa | Cada insignia lleva texto e ícono; En ejecución usa punto lima + texto. |
| D-03 Contraste de texto | login | pasa | Título blanco, cuerpo `text-texto-suave`, botón tinta sobre morado (par K-05). |
| D-03 | tarjeta señal (catálogo) | pasa (tras corrección) | El texto «n de m pasos» heredaba `text-texto-suave` (blanco 64 %) sobre morado. Ahora hereda `text-texto-sobre-accion`. |
| D-03 | resto | pasa | Pares de DESIGN.md §6.1. |
| D-04 Borde de control 3:1 | login (app) | pasa | Campos con `border-borde-control` (blanco 45 %). |
| D-04 | componentes | pasa | Controles con `border-borde-control`; tarjetas con `border-borde` (decorativo). |
| D-05 Foco lima | componentes | pasa | Anillo `outline-2 outline-offset-2 outline-foco` en botones, campos, tarjetas-enlace, checklist y deslizador. |
| D-05 | login (app) | pasa | El formulario de P5 también declara el anillo lima. |
| D-05 | mis tareas / tareas (app) | pasa | Enlaces y botones con el mismo FOCO. |
| D-06 48 px / 56 px | componentes | pasa | `Boton` `min-h-esp-7` (48). Checklist y deslizador `min-h` / `h` `--alto-paso` (56). Medido en `/catalogo` a 390 px. |
| D-06 | login (app) | pasa | Inputs y botón `min-h-esp-7`. |
| D-06 | detalle (app) | pasa | Filas del checklist `min-h-[length:var(--alto-paso)]`. Completar es un `Boton` de 48 px, no el deslizador de 56 px (ver D-12). |
| D-07 Radio 0 | componentes | pasa | Inspección en `/catalogo`: radio 0 salvo punto de estado e indicador circular (50 %). |
| D-07 | diálogo (shadcn) | pasa (tras corrección) | `DialogoConfirmar` fuerza `rounded-none` sobre el `rounded-xl` de `components/ui/dialog.tsx`. |
| D-07 | login (app) | pasa | Sin radio. |
| D-08 Una superficie morada | mis tareas (componentes) | pasa | Una `TarjetaSenal`. |
| D-08 | mis tareas (app) | pasa | No usa `TarjetaSenal`; resalta la señal con borde lima, no con bloque morado sólido. |
| D-08 | login | pasa | Un botón primario morado (no cuenta como bloque). |
| D-08 | tablero | pasa | El lima del indicador circular no es un bloque de superficie. |
| D-09 Sin valores a mano | componentes | no pasa | Quedan `max-w-[1200px]`, `max-w-[32rem]`, altura `6px` de la barra (DESIGN.md §5.2, sin token) y `duration: 4000` en avisos. Los tokens de 1200 px y de duración de aviso tendrían que ir en `app/globals.css` (Joshua). |
| D-09 | login / páginas app | no pasa | `max-w-md`, `max-w-3xl`, `max-w-5xl` en páginas de Joshua. |
| D-10 Display ≥ 24 px | todas | pasa | H1 40 px, H2 28 px, temporizador 28 px, cifra 64 px. Títulos de tarea en Sora 17 px. |
| D-11 Sin conexión | marco | pasa | `MarcoApp` muestra `BandaSinConexion` y empuja el contenido. `ItemChecklist` muestra candado y «Sin conexión». |
| D-11 | detalle (app) | no pasa del todo | Las filas se deshabilitan, pero no usan `ItemChecklist` ni el candado. |
| D-12 Deslizar bloqueado | componentes / catálogo | pasa | Con pasos sin marcar, el control muestra el motivo y no responde. Tras corrección, Enter abre `DialogoConfirmar` (sin `window.confirm`). |
| D-12 | detalle (app) | no pasa | `DetalleTareaCliente` usa `Boton` «Completar tarea», no `DeslizarParaCompletar` ni `DetalleTareaVista`. |
| D-13 Aviso tras acción | catálogo | pasa | `avisar()` con confirmación, error, por vencer, tarea abierta y bloqueo. |
| D-13 | login (app) | pasa | Error con `role="alert"`; aviso «Sesión iniciada.» |
| D-13 | detalle (app) | pasa | «Paso guardado.» / error / «Tarea completada.» |
| D-14 En edición | componentes | pasa | `TarjetaTarea` sin `href` si hay marca `en_edicion`. |
| D-14 | app | no se pudo comprobar | Hace falta un segundo administrador en sesión. La marca existe en tipos e insignia. |
| D-15 Sin scroll horizontal 360 | catálogo | pasa | A 390 px `scrollWidth === clientWidth`. Nombres con `break-words` en tarjetas y detalle presentacional. |
| D-15 | mis tareas / tareas (app) | pasa en código | Sin `whitespace-nowrap` en nombres; no se pudo cargar un nombre de 80 caracteres sin espacios (sin datos de demo). |
| D-16 Reducir movimiento | componentes | pasa | `barrido-senal.css` anula la animación. Tras corrección, `Boton` usa `motion-reduce:transition-none`. |
| D-17 Tablero cuadrícula R31 | componentes / tablero | pasa | `GrupoTareas` es 1 / 2 / 3 columnas. Orden de grupos: Pendientes, Vencidas, Por vencer, En ejecución, Sin asignar, Terminadas. `TotalesPorEstado` presente. Sin tareas de los cinco estados en la base. |
| D-18 Fuentes locales | layout | pasa | `next/font/local` desde `app/fuentes/`. En `/catalogo` el H1 resuelve Big Shoulders Display + Arial Narrow. |
| D-19 Brand board = DESIGN.md | docs | pasa | `docs/diseno/brand-board.html` lo genera `generar-brand-board.py` copiando el bloque de tokens de DESIGN.md §4. |
| D-20 Temporizador | componentes | pasa | Palabras «Faltan», «Venció hace», «Completada»; tono aviso/error solo en por vencer y vencida. |
| D-20 | mis tareas / detalle / tareas (app) | no pasa del todo | Muestran `{palabra} {valor}` en Sora meta, no el componente `Temporizador` (28 px display y color). |

## Crítica breve (skill de interfaz)

### Impresión general

El sistema visual de las piezas de `components/` está alineado con Señal Neón: negro, lima escaso, radio 0, estados con texto e ícono. El recorte está en que las rutas reales del estudiante y de «Tareas» no montan las vistas presentacionales: se ve una lista más pobre, sin tarjeta señal ni deslizador.

### Lo que funciona

- Insignias y tablero presentacional (`TableroVista`, `GrupoTareas`) cubren D-01, D-02 y D-17.
- Login real es oscuro, en «tú», sin exclamaciones, con foco lima y áreas de 48 px.
- Fuentes locales y `lang="es"`.

### Problemas prioritarios

1. **Detalle del estudiante sin deslizador** (`app/(estudiante)/tarea/[id]/detalle.tsx`) · D-12 / DD-10 · Conectar `DetalleTareaVista`.
2. **Lista «Mis tareas» sin `MisTareasVista`** · DD-03 · No hay una sola tarjeta señal morada; la señal es un borde lima.
3. **Lista «Tareas» sin enlace al detalle** · el administrador no entra a la tarjeta desde `/tareas`.
4. **Login no usa `LoginVista`** · D-03 del error: el error de P5 es solo texto rojo, sin ícono.
5. **Valores a mano y token de 1200 px** · D-09 · falta `--ancho-contenido` en `globals.css`.

## Correcciones en esta rama

En `components/ui-i2h/` y `components/pantallas/`:

- `BarraProgreso`: texto heredado (legible sobre morado) y pista `--progreso-pista`.
- `Campo`: etiqueta a 16 px (`text-cuerpo`).
- `DeslizarParaCompletar`: confirmación con `DialogoConfirmar`.
- `DialogoConfirmar`: radio 0 forzado.
- `Boton`: sin transición si «reducir movimiento».
- `DetalleTareaVista`: «Compañeros» como H2 de display.

## Pendiente para otras carpetas

| Qué | Dónde | Dueño |
| --- | --- | --- |
| Montar `LoginVista` en `/login` | `app/(auth)/login/page.tsx` | Joshua |
| Montar `MisTareasVista` | `app/(estudiante)/mis-tareas/page.tsx` | Joshua |
| Montar `DetalleTareaVista` y el deslizador | `app/(estudiante)/tarea/[id]/detalle.tsx` | Joshua |
| Lista de `/tareas` con `TarjetaTarea` y enlace | `app/(admin)/tareas/page.tsx` | Joshua |
| Token `--ancho-contenido: 1200px` | `app/globals.css` | Joshua |
| Cargar `datos-demo/demo.json` | P29 | Joshua |
| Diálogo shadcn con `rounded-xl` de origen | `components/ui/dialog.tsx` (no editar a mano) | Joshua |

No se cambiaron props de `docs/specs/01-contratos-ui.md`.
