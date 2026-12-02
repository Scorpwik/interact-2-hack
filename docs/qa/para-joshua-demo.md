# Para Joshua · antes de la demo del 2 de diciembre

**De:** Raymond · carril B  
**Fecha:** 2 de diciembre de 2026

No edito tus carpetas. Esto es lo que hay que conectar o recargar en producción.

## Conectar las vistas (P30 «no pasa»)

Las rutas con datos no montan los componentes de DESIGN.md. El catálogo sí.

| Qué se ve hoy | Qué tiene que verse | Dónde |
| --- | --- | --- |
| Lista propia en Mis tareas. La más próxima solo cambia el borde a morado. Ana no vio «VENCE PRIMERO». | `MisTareasVista` con una sola `TarjetaSenal` | `app/(estudiante)/mis-tareas/page.tsx` |
| Detalle del estudiante armado a mano, botón «Completar tarea». | `DetalleTareaVista` con `ItemChecklist` y `DeslizarParaCompletar` | `app/(estudiante)/tarea/[id]/detalle.tsx` |
| Temporizador en Sora meta. | Componente `Temporizador` (28 px, color del tono) | Mis tareas, detalle, `/tareas` |
| `/tareas` lista de textos; la fila no es enlace. | `TarjetaTarea` con `href` al detalle | `app/(admin)/tareas/page.tsx` |
| Login, perfil, usuarios, estudiantes, completadas y reasignar con marcado propio. | `LoginVista`, `PerfilVista`, `UsuariosVista`, `EstudiantesVista`, `CompletadasVista`, `ReasignarVista` | `app/(auth)/`, `app/(admin)/`, `app/(estudiante)/`, `app/perfil/` |

## Reglas que fallaron el 30 de noviembre

- **R28.** En `/tareas/nueva`, vencimiento 18:30: Luis Mena (08:00–14:00) sigue habilitado. Tiene que salir deshabilitado, salvo urgente.
- **Guardar tarea.** «Guardar tarea» no dejó la tarea creada; el envío terminó en `/login`.
- **R21.** Se pudo abrir editar en «Preparar Sala 3» (vencida con pasos marcados). Solo se edita Pendiente, o Sin asignar sin pasos marcados.
- **R13.** Falta probar «En edición» con dos administradores a la vez.

## Tokens en `app/globals.css` (D-09)

Hoy no existen. En mis componentes dejé el fallback 1200 px / 6 px / 4 s hasta que los pegues:

```css
--ancho-contenido: 1200px;
--alto-pista-progreso: 6px;
--mov-aviso-confirmacion: 4000ms;
```

No toco `globals.css` ni `components/ui/dialog.tsx` (`rounded-xl`).

## Demo

Corre `npm run demo` en producción unos 15 minutos antes. Sin eso el guion sale todo vencido y el cumplimiento en 0 %.
