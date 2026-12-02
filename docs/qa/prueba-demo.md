# Prueba de aceptación del Avance 3 · P30

**Fecha:** 30 de noviembre de 2026, ~15:30 America/Guayaquil  
**Rama:** `docs/prueba-demo`  
**Entorno:** producción [https://interact-2-hack.vercel.app](https://interact-2-hack.vercel.app)  
**Cuentas:** `datos-demo/demo.json` (Mateo Cruz `demo-mateo`, Ana Torres `demo-ana`)  
**No se cambió código.** Este archivo es el único entregable de la prueba.

## Cómo se probó

| Superficie | Qué se usó | Qué no se usó |
| --- | --- | --- |
| Computadora · administrador | Chrome en 1280×800 px, sesión de Mateo Cruz | — |
| Celular · estudiante | Chrome con métricas de 390×844 px, sesión de Ana Torres | **No hubo un celular físico (Android o iOS).** Falta repetir el guion en uno real (D-11 modo avión). |
| Sin conexión | `navigator.onLine = false` + evento `offline` (banda y pasos bloqueados) | **No se usó modo avión de un teléfono.** |

Las capturas de esta sesión viven en el navegador de Cursor (tablero 1280, login, mis tareas 390, detalle sin conexión). No se suben archivos extra: el paso solo permite este markdown.

## Condición de los datos

P29 ya cargó la demo, pero **no se corrió `npm run demo` 15 minutos antes**. A las 15:30:

- 0 de 8 tareas completadas (el guion espera «Terminadas»).
- 5 vencidas, 2 pendientes «Por vencer», 1 sin asignar, 0 en ejecución al entrar.
- «Llevar extensiones eléctricas a la Sala 3» ya existe, **vencida y urgente**, asignada a todos.
- En «Mis tareas» de Ana no aparece la tarjeta señal «VENCE PRIMERO» (las más cercanas ya están vencidas).
- Ningún estudiante sale en «Sin tareas».

**Antes del miércoles 2:** Joshua debe correr `npm run demo` en producción unos 15 min antes de presentar.

Se marcó un paso de la tarea de humo «Prueba de humo produccion» (pasa a En ejecución). No se completó ni se reasignó ninguna tarea, para no romper más la demo.

## Tabla del guion (PLAN.md §6)

| # | Quién y dónde | Resultado esperado | Resultado obtenido | Dispositivo | Pasa |
| --- | --- | --- | --- | --- | --- |
| 1 | Admin · computadora | Entrar con correo y contraseña. Cae en el tablero. | Login de Mateo Cruz aceptado; redirección a `/tablero`. | 1280 px | **pasa** |
| 2 | Admin · computadora | Grupos en orden R31, totales, temporizadores, «Por vencer» y filtro. | Totales 1 / 2 / 0 / 5 / 0 y 2 Por vencer. Grupos: Vencidas, Por vencer, Sin asignar. Filtro `?porVencer=1` deja solo las 2 por vencer. Temporizadores («Venció hace…», «Faltan 28 min»). | 1280 px | **pasa** |
| 3 | Admin · computadora | Crear «Llevar extensiones…» con 3 pasos; selector deshabilita a quien no está disponible; asignar a Luis Mena. | El formulario `/tareas/nueva` existe. Con vencimiento `2026-11-30T18:30`, Luis (08:00–14:00) **sigue habilitado**. Se pudo seleccionar. «Guardar tarea» no cerró el formulario; un `requestSubmit()` mandó a `/login` y la tarea **no** se creó (sigue una sola con ese nombre, vencida 14:54). | 1280 px | **no pasa** |
| 4 | Admin · computadora | Marcar urgente: aparece en la lista de todos los estudiantes. | No se creó una urgente nueva. La de demo «Llevar extensiones…» ya es Urgente · Todos. En Ana aparece en Mis tareas. | 1280 + 390 | **pasa** (dato de demo; no se recorrió el alta) |
| 5 | Estudiante · celular | «Mis tareas»: tarjeta señal «Vence primero» y la tarea nueva. | Lista de Ana: 3 vencidas + «Prueba de humo produccion» pendiente. **No hay** kicker «VENCE PRIMERO» ni cifra en Big Shoulders. No hay tarea nueva del paso 3. Barra inferior Mis tareas / Completadas / Perfil. | 390 px (emulado) | **no pasa** (falta la señal; falta celular real) |
| 6 | Estudiante · celular | Abrir otra tarea con una abierta: aviso «Termina … antes de empezar otra tarea». | Con «Prueba de humo» en ejecución, al marcar un paso en «Preparar Sala 3» sale el aviso: «Termina "Prueba de humo produccion" antes de empezar otra tarea.» con «Ir a esa tarea». | 390 px (emulado) | **pasa** (emulador) |
| 7 | Estudiante · celular | Marcar pasos: el tablero cambia al momento y muestra quién inició. | Tras marcar «Comprobar que se guarda», la tarea pasa a En ejecución · Por vencer. No se comprobó el tablero de Mateo **en paralelo** (una sola sesión). El detalle de «Reponer agua» sí muestra historial: «Diego Vargas · Inició la tarea 13:02». | 390 px (emulado) | **pasa** a medias (falta dos pantallas a la vez) |
| 8 | Estudiante · celular | Modo avión: banda y pasos bloqueados. | Banda exacta: «Sin conexión. No puedes marcar pasos hasta que vuelva internet.» (borde ámbar). Pasos y observación deshabilitados. **No es modo avión de un teléfono.** | 390 px + offline simulado | **pasa** en simulación; **falta celular real** |
| 9 | Estudiante · celular | Completar: el deslizador dice qué falta; observación y deslizar; aviso de confirmación. | En «Preparar Sala 3», Completar deshabilitado con «Faltan 2 pasos y la observación». No se escribió observación ni se completó (para no vaciar el tablero de la demo). | 390 px (emulado) | **pasa** el bloqueo; **no se recorrió** el deslizador hasta el final |
| 10 | Admin · computadora | La tarea pasa a «Terminadas»; reasignar la vencida con nueva hora. | 0 completadas. `/tareas/{id}/reasignar` de «Reponer agua» pide hora nueva (obligatoria), conserva «1 de 2 pasos marcados» y deja cambiar responsables. No se guardó. | 1280 px | **pasa** la pantalla; **no se recorrió** el guardado |
| 11 | Admin · computadora | Editar en ejecución: aviso de bloqueo. Otra sesión: «En edición». | No había En ejecución al inicio. `/tareas/{id}/editar` de «Preparar Sala 3» (vencida **con pasos marcados**) **abrió el formulario** (R21 solo permite editar Pendiente o Sin asignar sin pasos). No se abrió una segunda sesión. | 1280 px | **no pasa** (edición de vencida con pasos; R13 no comprobado) |
| 12 | Admin · computadora | Panel de estudiantes (quién no tiene tareas) y usuarios: super administrador no se elimina. | `/estudiantes`: Ana 4, Diego 2, Luis 3, Sofía 2; horas restantes; **nadie** en «Sin tareas». `/usuarios`: superadmin@interact2hack.test con «Fijo · no se puede eliminar», sin Editar / Eliminar / Cambiar contraseña. | 1280 px | **pasa** el super administrador; **no hay** estudiante sin tareas (datos viejos) |

## D-11 (sin conexión)

| Comprobación | Resultado |
| --- | --- |
| Texto de la banda | pasa (cita de DESIGN.md §5.8) |
| Pasos no se pueden marcar | pasa (botones `disabled`) |
| Celular real, modo avión | **no se pudo comprobar** |

## Hallazgos para Joshua (`fix`)

1. **R28 en el alta:** con hora de vencimiento 18:30, Luis Mena (08:00–14:00) no se deshabilita en `SelectorResponsables`. Reproducir: `/tareas/nueva` como Mateo, vence 18:30 del día 0.
2. **Guardar tarea en producción:** el botón «Guardar tarea» no redirige; `form.requestSubmit()` acaba en `/login` y no inserta. Reproducir: alta completa con 3 pasos y Luis marcado.
3. **R21:** se puede abrir `/tareas/{id}/editar` de una vencida con pasos marcados («Preparar Sala 3»).
4. **Lista `/tareas`:** las filas no son enlaces; el detalle se abre desde el tablero (`/tablero/{id}`).
5. **Tarjeta señal:** en Mis tareas de Ana, con pendientes por vencer, no se ve «VENCE PRIMERO».
6. **Demo fría:** sin `npm run demo` el guion de 8 minutos no cuadra (todo vencido, 0 % cumplido).

Los puntos 1–3 son «no pasa» de producto. 4–6 son de recorrido / datos.

## Qué falta para cerrar el criterio del paso

- [ ] Repetir #5–#9 en un **celular real** (Android o iOS) contra producción.
- [ ] Modo avión real (D-11).
- [ ] Dos dispositivos a la vez para #7 (tablero + lista).
- [ ] Tras `npm run demo`, repetir #3 (alta), #4 (urgente nueva), #9 (completar) y #10 (reasignar y ver Terminadas).
- [ ] Segunda sesión de administrador para «En edición» (R13).

## Retest 2 de diciembre de 2026 (~10:25 America/Guayaquil)

**Entorno:** producción [https://interact-2-hack.vercel.app](https://interact-2-hack.vercel.app), sesión ya abierta de Ana Torres. Chrome con viewport 390×844. **Sin celular físico. Sin modo avión. Sin segunda pantalla de administrador.** No se corrió `npm run demo`.

| # | Resultado obtenido | Pasa |
| --- | --- | --- |
| 5 | Lista de Ana: cinco vencidas (incluye «trasn»). Logo Interact2Hack a la izquierda. Barra inferior Mis tareas / Completadas / Perfil. **No hay** kicker «VENCE PRIMERO» ni `TarjetaSenal`. | **no pasa** (sigue el recorte de vistas; falta celular real) |
| Detalle | `/tarea/ee0c7c3b-…` «Preparar Sala 3»: «Regresar a Mis tareas»; pasos como botones; «Completar tarea» deshabilitado. **No** hay `ItemChecklist` ni `DeslizarParaCompletar`. | **no pasa** (conexión de vistas, Joshua) |
| 8 | No se probó modo avión. | **no se pudo comprobar** |
| Demo | Todas las tareas de Ana vencidas (~44 h). Cumplimiento del guion no aplica. | **no pasa** hasta `npm run demo` |

Las correcciones de avisos (DESIGN.md §5.8) y del checklist del catálogo están en la rama `fix/revision-demo`. No están en producción hasta el merge.
