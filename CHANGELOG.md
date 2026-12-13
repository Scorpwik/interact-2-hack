# Changelog

Todos los cambios importantes de Interact2Hack se documentan en este archivo.

El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el proyecto usa [Versionado Semántico](https://semver.org/lang/es/). Los mensajes de commit siguen [Conventional Commits](https://www.conventionalcommits.org/es/v1.0.0/) en español (`feat`, `fix`, `docs`, `chore`, `test`, `ci`).

## [1.2.0] - 2026-12-13

Entrega final. El producto no cambia: el cliente lo aprobó el 2 de diciembre.

### Añadido

- Guion de la presentación en `docs/entrega-final.md`.
- El README describe el harness de Cursor y enlaza el backlog, la deuda técnica y la nota del cliente. Esas piezas entran con los pull requests #48 a #53.

## [1.1.0] - 2026-12-02

Estado actual en producción: correcciones de QA tras la prueba de aceptación y mejoras del panel de administración.

### Añadido
- Calendario de disponibilidad y envío de credenciales por correo SMTP.
- Panel de lugares para administradores (migración `20261202180000_lugares.sql`).
- Logo de la marca y observaciones opcionales en las tareas.

### Cambiado
- Tablero del administrador más compacto.
- Las vistas de `DESIGN.md` quedan conectadas en las rutas reales.
- Esqueletos de carga con la forma y el marco real de cada pantalla.

### Corregido
- Los avisos ya no se apilan ni siguen tras guardar.
- El deslizador responde al clic y se muestra «1 tarea» en singular.
- Filtros y orden del tablero, y las tareas completadas siguen completadas.
- Hora de Ecuador en tareas completadas, horario de asignación por día de la semana y conteo de estudiantes.
- Candado de edición, login vacío, avisos en celular y validación de usuarios bajo el campo que falta.
- Nombre de la app en la pestaña y el manifiesto de la PWA.

## [1.0.0] - 2026-11-30

Entrega del Avance 3 (también etiquetada como `v1.0-avance3`): herramienta completa de asignación y seguimiento de tareas.

### Añadido
- Creación, edición, eliminación y bloqueo de edición de tareas con pasos y responsables.
- Ejecución por el estudiante: checklist, observaciones, deslizar para completar y una tarea abierta a la vez.
- Tablero de cumplimiento con agrupación, orden por estado y por lugar, filtro por vencer y detalle de tarea.
- Gestión de usuarios con disponibilidad, contraseñas y regla del super administrador; panel de estudiantes con historial y horas restantes.
- Tareas urgentes para todos, reasignación de vencidas y reapertura de tareas completadas.
- Actualización en tiempo real y aviso por vencer, dentro de la herramienta y por notificaciones push con la herramienta cerrada.
- Recuperación de contraseña por correo y envío de credenciales al crear usuarios.
- App instalable (PWA) y datos de demo con script de carga.
- Revisiones de diseño del MVP y revisión final, pruebas de reglas y prueba de aceptación del Avance 3.

### Cambiado
- Aviso diario de notificaciones por cron, por el límite de Vercel Hobby.

### Corregido
- Los administradores pueden insertar y borrar pasos.
- La recarga de datos de demo no duplica ni borra al super administrador.

## [0.3.0] - 2026-11-30

Funcionalidad principal conectada a datos reales.

### Añadido
- Tareas, ejecución, tablero y reglas de ejecución sobre Supabase.
- Pantallas de usuarios, estudiantes, reasignación e historial.
- Gestión de usuarios, asignación con disponibilidad, tiempo real y panel de estudiantes.

## [0.2.0] - 2026-11-29

Base técnica del Avance 3.

### Añadido
- Esqueleto con Next.js, shadcn/ui, tokens de diseño y CI.
- Esquema de datos con RLS, estados y marcas de tarea, y autenticación por perfil.
- Componentes base, formulario de tarea, marco de navegación y login.

## [0.1.0] - 2026-11-25

Documentación del Avance 2.

### Añadido
- PRD con supuestos y preguntas para el cliente.
- Brief y direcciones de diseño, `DESIGN.md`, brand board «Señal Neón» y bocetos de pantallas.
- Plan de desarrollo del Avance 3.

### Cambiado
- Alcance priorizado sin dejar todo en Must y objetivos de éxito comprobables.

[1.1.0]: https://github.com/Scorpwik/interact-2-hack/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/Scorpwik/interact-2-hack/compare/v0.3.0...v1.0.0
[0.3.0]: https://github.com/Scorpwik/interact-2-hack/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/Scorpwik/interact-2-hack/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/Scorpwik/interact-2-hack/releases/tag/v0.1.0
