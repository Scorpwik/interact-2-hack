# Revisión de diseño y textos · P22

**Fecha:** 30 de noviembre de 2026 · **Rama:** `docs/revision-diseno-final` (apilada sobre P12) · **Entorno:** `npm run dev`

**Pantallas:** login, mis tareas, detalle, tablero, tareas, perfil, usuarios, nuevo/editar usuario, estudiantes, historial de completadas, reasignar, completadas del estudiante, catálogo. Super administrador: misma interfaz de administrador con la fila «Fijo · no se puede eliminar».

**Anchos:** 360, 390, 768 y 1280 px. Teclado y «reducir movimiento».

**Datos:** P29 no cargado. Login de demo rechazado. Revisión en vivo: `/login` y `/catalogo`. Rutas autenticadas: código + piezas del catálogo.

Parte del MVP ya está en `docs/qa/revision-diseno-mvp.md` (P12). Aquí se cubren todas las pantallas y los textos (DESIGN.md §8).

No se ejecutó `/impeccable init` ni `/impeccable document`.

## Textos (DESIGN.md §8)

| Comprobación | Resultado |
| --- | --- |
| Español | pasa en `components/pantallas/`, `ui-i2h/` y `layout/` |
| Tuteo | pasa («Entras con la cuenta…», «No puedes marcar pasos…», «Todavía no tienes tareas» en app) |
| Sin signos de exclamación | pasa en copys de esas carpetas |
| Nombres de estado y marca | pasa en `Insignia` |
| «Admin» / «Super admin» | no pasaba → **corregido** a Administrador / Super administrador |
| Opción de perfil «Admin» | no pasaba → **corregido** a Administrador |
| Error de perfil sin ícono | no pasaba (D-02 de errores) → **corregido** |

## Tabla criterio × pantalla

Leyenda: C = catálogo / componente · A = ruta de app. «MVP» remite a P12.

| Criterio | Login | Mis tareas | Detalle | Tablero | Tareas | Perfil | Usuarios | Estudiantes | Reasignar | Completadas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| D-01 | n/a | pasa C; A usa insignias | pasa | pasa | pasa | n/a | n/a | n/a | n/a (nombre de tarea) | pasa |
| D-02 | n/a | pasa | pasa | pasa | pasa | n/a | n/a | n/a | n/a | pasa |
| D-03 | pasa | pasa C (P12) | pasa C | pasa | A: meta suave OK | pasa (error con ícono, P22) | pasa | pasa | pasa | pasa |
| D-04 | pasa | pasa | pasa | pasa | pasa | pasa | pasa | pasa | pasa | pasa |
| D-05 | pasa | pasa | pasa | pasa | A: filas no son enlaces | pasa | pasa (botones 48) | pasa | pasa | pasa |
| D-06 | pasa | pasa | C 56; A botón 48 | pasa | pasa | pasa | pasa | pasa | pasa | pasa |
| D-07 | pasa | pasa | pasa | pasa (círculo del indicador) | pasa | pasa | pasa | pasa | pasa | pasa |
| D-08 | pasa | C pasa; A sin señal morada | pasa | pasa | pasa | pasa | pasa | pasa | pasa | pasa |
| D-09 | no pasa (`max-w-*` en app) | no pasa 1200 | no pasa 1200 | `max-w-5xl` en app | `max-w-3xl` | — | — | — | — | — |
| D-10 | pasa | pasa | pasa | pasa | pasa | pasa | pasa | pasa | pasa | pasa |
| D-11 | n/a (sin marco) | pasa marco | C pasa; A sin candado | pasa marco | pasa marco | pasa marco | pasa | pasa | pasa | pasa |
| D-12 | n/a | n/a | C pasa; A no pasa | n/a | n/a | n/a | n/a | n/a | n/a | n/a |
| D-13 | pasa A | n/a lista | pasa A | n/a vista | crear en app (Joshua) | depende de acción | eliminar/editar en app | n/a lista | guardar en app | n/a |
| D-14 | n/a | C pasa | n/a | C pasa | no se pudo sesión doble | n/a | n/a | n/a | n/a | n/a |
| D-15 | pasa 360/390 | C pasa | C `break-words` | C grid `min-w-0` | `break-words` ausente en nombre de fila A | `break-words` en correo | pasa | pasa | pasa | pasa |
| D-16 | n/a | barrido anulado | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a |
| D-17 | n/a | n/a | n/a | pasa C; sin 5 estados en datos | n/a | n/a | n/a | n/a | n/a | n/a |
| D-18 | pasa | pasa | pasa | pasa | pasa | pasa | pasa | pasa | pasa | pasa |
| D-19 | n/a (docs) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a |
| D-20 | n/a | C pasa; A meta | C pasa; A meta | pasa C | A sin componente Temporizador | n/a | n/a | n/a | n/a | pasa C |

D-19: brand board generado desde DESIGN.md §4 · **pasa**.

## 768 px

`GrupoTareas` usa `md:grid-cols-2` (dos tarjetas) y `lg:grid-cols-3`. `FilaUsuario` pasa a fila en `md`. Barra superior visible desde `md`; inferior solo en celular. Alineado con DESIGN.md §4.5.

## Accesibilidad (muestra)

- `html lang="es"`.
- Errores de campo: `role="alert"` + ícono en `Campo`.
- Login y perfil (tras P22): error con ícono y `role="alert"`.
- Deslizador: confirmación por teclado con diálogo, no `window.confirm` (P12).
- Select de perfil: ahora etiqueta a 16 px (P22).

## Correcciones en esta rama (P22)

- `FilaUsuario`: Super administrador / Administrador.
- `FormularioUsuarioVista`: opción «Administrador» y etiqueta 16 px.
- `PerfilVista`: error con ícono y bloque de aviso.

Las correcciones de P12 (barra de progreso, checklist labels, diálogo, radio, movimiento) viajan en la base de esta rama.

## Pendiente para otras carpetas

Igual que P12, más:

| Qué | Dónde |
| --- | --- |
| Conectar `LoginVista` | `app/(auth)/login/page.tsx` |
| Conectar `MisTareasVista`, `DetalleTareaVista`, `UsuariosVista`, `EstudiantesVista`, `PerfilVista`, `CompletadasVista`, `ReasignarVista` donde aún hay listas a mano | `app/(estudiante)/**`, `app/(admin)/**`, `app/perfil/` |
| Error de login de P5 sin ícono | `app/(auth)/login/formulario.tsx` |
| Filas de `/tareas` sin enlace | `app/(admin)/tareas/page.tsx` |
| Token de 1200 px | `app/globals.css` |
| Datos de demo | P29 |

No se cambiaron props de `docs/specs/01-contratos-ui.md`.
