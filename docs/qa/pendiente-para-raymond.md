# Lo que falta · para Raymond

**Fecha:** 30 de noviembre de 2026  
**Para:** Raymond Portilla (carril B, interfaz)  
**De:** Joshua  
**Demo:** miércoles 2 de diciembre de 2026

Los pasos P0–P30 figuran como hechos en `docs/plan/estado.md`. Este archivo es lo que **todavía no está cerrado** para la demo. No reabre el plan.

Tus carpetas siguen siendo `components/ui-i2h/`, `components/layout/`, `components/pantallas/`, `app/catalogo/`, `public/`, `datos-demo/`, `README.md` y `docs/qa/`. Lo de `app/(admin)/`, `app/(estudiante)/`, `app/(auth)/`, `lib/` y `app/globals.css` es de Joshua: si hace falta un cambio ahí, anótalo, no lo edites.

Hay trabajo visual ya hecho en la rama local de feedback (calendario, logo, flecha de regreso, esqueletos, día de la semana, avisos que se cierran, checks). Revísalo en `/catalogo` y en `/revision`. No lo vuelvas a construir.

---

## 1. Pantallas reales que no usan tus vistas

Esto es lo más grave. El catálogo se ve como DESIGN.md. Las rutas con datos, no.

| Qué se ve hoy | Qué tiene que verse | Dónde está el recorte | Quién lo conecta |
| --- | --- | --- | --- |
| Lista simple en Mis tareas. La tarea más próxima solo cambia el borde a morado. | `MisTareasVista`: una sola `TarjetaSenal` morada («VENCE PRIMERO», cifra en Big Shoulders) y el resto con `TarjetaTarea`. | `app/(estudiante)/mis-tareas/page.tsx` | Joshua. Tú confirmas que la vista ya recibe la señal y la lista. |
| El detalle del estudiante es un formulario armado a mano, con botón «Completar tarea». | `DetalleTareaVista`: `ItemChecklist` (fila de 56 px, candado si no hay red) y `DeslizarParaCompletar`. | `app/(estudiante)/tarea/[id]/detalle.tsx` | Joshua. |
| El temporizador sale como texto chico de Sora («Faltan 42 min»). | Componente `Temporizador`: Big Shoulders 28 px y el color del tono. | Mis tareas, detalle y lista de tareas. | Joshua, cuando monte las tarjetas. |
| `/tareas` es una lista de textos. La fila no es un enlace. | `TarjetaTarea` con enlace al detalle. | `app/(admin)/tareas/page.tsx` | Joshua. |
| Login, perfil, usuarios, estudiantes, completadas y reasignar tienen marcado propio. | Usar `LoginVista`, `PerfilVista`, `UsuariosVista`, `EstudiantesVista`, `CompletadasVista` y `ReasignarVista` donde todavía haya marcado a mano. | `app/(auth)/`, `app/(admin)/`, `app/(estudiante)/`, `app/perfil/` | Joshua. Tú revisas cada vista en el catálogo por si le falta una prop. |

Prueba de aceptación (P30, producción, 30 de noviembre): en Mis tareas de Ana **no apareció** «VENCE PRIMERO». Quedó como **no pasa**.

---

## 2. Lo que sí te toca en tus carpetas

- [ ] **Revisar el calendario propio** (`SelectorFechaHora`). Reemplaza el `datetime-local` del sistema en crear tarea, editar y reasignar. Oscuro, radio 0, día elegido en morado, hora con botones. El valor que viaja sigue siendo `YYYY-MM-DDTHH:mm` (hora de Ecuador). Míralo en `/catalogo`, sección Campos, en 390 y 1280 px, con teclado.
- [ ] **Revisar la marca al marcar.** Casilla y paso: el fondo pasa a lima y el visto aparece en 200 ms (`--mov-ui`). La línea «Ana Torres · 09:31» entra en ese mismo tiempo. La barra de pasos y el círculo del tablero crecen en lineal. Eso es lo que DESIGN.md §4.6 permite. No agregues brillo, bucle, rebote ni entrada de listas.
- [ ] **Revisar la carga.** Hay una línea morada que se llena una vez (`--mov-ui`, lineal) y bloques grises quietos. DESIGN.md §5.9 prohíbe la animación de brillo en el esqueleto. El botón cargando sigue en «Guardando…», sin ícono que gire (§5.6).
- [ ] **Revisar la barra.** El logo de Interact2Hack va a la izquierda, en el lugar del nombre. El nombre de la sesión queda solo para el lector de pantalla. En una ruta interna (editar, un estudiante, una ficha) aparece «Regresar». En recuperar contraseña también.
- [ ] **Revisar el día al crear estudiante.** Es una lista lunes–domingo, no un texto libre.
- [ ] **Revisar que un error no borre el formulario.** Crear tarea, editar, login, perfil y contraseña conservan lo escrito si el guardado falla.
- [ ] **Avisos.** Hoy todos se cierran a los 5 s. DESIGN.md §5.8 pide otra cosa: confirmación 4 s, error hasta que se cierre, por vencer y bloqueo mientras apliquen. El pedido de la prueba fue que ninguno se quede para siempre. Hay que dejar escrito cuál de las dos reglas manda y ajustarlo en `Avisos.tsx`.
- [ ] **D-09 en tus componentes.** Siguen medidas escritas a mano: `max-w-[1200px]` en catálogo, `MisTareasVista`, `DetalleTareaVista` y la barra; la pista de `BarraProgreso` mide 6 px (DESIGN.md §5.2 no tiene token). Pídele a Joshua el token en `app/globals.css` y cambia las clases. No edites `globals.css`.
- [ ] **Catálogo.** `ItemChecklist` del catálogo llama `onAlternar={() => undefined}`, así que el visto nuevo no se puede probar ahí. Dale estado local a ese ejemplo para poder marcar y desmarcar.
- [ ] **Apartado de capturas.** `/revision` junta una imagen de cada sección del catálogo, el calendario, entrar y recuperar. Cuando cierres un cambio visual, vuelve a sacar la captura de esa sección. El enlace está en el catálogo: «Ver capturas de los apartados».
- [ ] **360 px.** Sin scroll horizontal (D-15) en calendario, barra con logo, checklist y deslizador.
- [ ] **Reducir movimiento (D-16).** Con la preferencia activa no queda animación: ni la marca, ni la barra de carga, ni la entrada de página, ni el barrido de la tarjeta señal.

---

## 3. Pídeselo a Joshua (no lo edites)

Estos salieron en la prueba del 30 de noviembre y en las revisiones de diseño. El dueño es el carril A.

- [ ] Conectar las vistas de la tabla de la sección 1.
- [ ] **R28.** En `/tareas/nueva`, con vencimiento a las 18:30, Luis Mena (disponible 08:00–14:00) sigue habilitado. Tiene que salir deshabilitado, salvo que la tarea sea urgente.
- [ ] **Guardar tarea en producción.** «Guardar tarea» no dejó la tarea creada: el envío terminó en `/login`.
- [ ] **R21.** Se pudo abrir editar en una vencida con pasos marcados («Preparar Sala 3»). Solo se edita Pendiente, o Sin asignar sin pasos marcados.
- [ ] **R13.** No se probó «En edición» con dos administradores a la vez.
- [ ] Token `--ancho-contenido: 1200px` (y, si hace falta, uno para la pista de 6 px) en `app/globals.css`.
- [ ] `components/ui/dialog.tsx` trae `rounded-xl` de shadcn. Radio 0 en todo. Ese archivo no se edita a mano: lo regenera o lo ajusta Joshua.
- [ ] Correo de bienvenida al crear un estudiante: hace falta `RESEND_API_KEY` y `RESEND_FROM`, o `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` y `SMTP_FROM`, en `.env.local` y en Vercel. Sin eso la cuenta se crea y el aviso dice que el correo no salió.
- [ ] El enlace de restablecer contraseña abre `/login`, cambia el código por una sesión y sigue a `/recuperar/nueva`. Hay que pedir un enlace nuevo: los viejos no sirven. `/login` tiene que estar permitido como redirección en Supabase.
- [ ] `npm run demo` en producción unos 15 minutos antes del miércoles. Sin eso el guion no cuadra: todo sale vencido y el cumplimiento queda en 0 %.

---

## 4. Prueba del miércoles (P30, tuya)

La del 30 de noviembre se hizo en Chrome con la ventana a 390 px, no en un teléfono. Falta:

- [ ] Repetir el guion del estudiante (Mis tareas, abrir otra tarea con una abierta, marcar, modo avión, completar) en un **celular real**, Android o iOS, contra producción.
- [ ] Modo avión de verdad, no `navigator.onLine = false` (D-11).
- [ ] Dos pantallas a la vez: el estudiante marca un paso y el tablero del administrador cambia en el momento.
- [ ] Después de `npm run demo`: crear la tarea del guion, marcarla urgente, completarla con el deslizador y reasignar una vencida hasta verla en Terminadas.
- [ ] Anotar pasa / no pasa en `docs/qa/prueba-demo.md`. Lo que no pase y sea de tus carpetas, lo corriges. Lo demás se lo pasas a Joshua.

---

## 5. Fuera de esta lista

- **P28** (porcentaje de pasos en la tarjeta) está descartado. No lo hagas salvo que Joshua lo pida.
- No hay modo claro.
- No hay animación de entrada en las listas ni en el tablero.
- El barrido de 900 ms es solo de la tarjeta señal, una vez.
- No leas ni edites `.env.local`.
