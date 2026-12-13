# Guion de la presentación · 14 de diciembre de 2026

Siete minutos. Lo dice cualquiera de los dos. La herramienta ya está en [interact-2-hack.vercel.app](https://interact-2-hack.vercel.app).

## 0:00 · El problema

El staff del Interact2Hack reparte el trabajo a mano y no alcanza a ver qué se atrasó. La herramienta responde quién hace qué, a qué hora y si ya se cumplió. El administrador arma las tareas. El estudiante, en el celular, ve lo que le toca ahora.

## 0:45 · Desde el 2 de diciembre

En la demo del 2 de diciembre el cliente aprobó las ocho preguntas que le llevamos. No pidió cambios. Lo que ves hoy es esa misma herramienta. La nota está en `docs/cliente/demo-2-dic.md`.

## 1:30 · Demo, primero como administrador

1. Entras con la cuenta de administrador de revisión.
2. Abres el tablero. Las tareas van en pendientes, por vencer, vencidas y completadas.
3. Creas una tarea: nombre, hora, lugar y pasos, y la asignas a un estudiante.
4. Si hace falta, la marcas urgente. Llega también a quien no marcó disponibilidad.

## 4:00 · Después, como estudiante en el celular

1. Entras con la cuenta de staff.
2. En Mis tareas lo primero es lo que vence antes.
3. Marcas los pasos de la tarea que está en curso. Solo puedes tener una abierta.
4. Cuando los pasos están listos, deslizas para completarla.
5. Vuelves al tablero del administrador: esa tarea pasó a completadas.

## 5:30 · Cómo se construyó, con un ejemplo

La regla R7 del PRD dice que el administrador crea la tarea con nombre, hora, lugar, pasos y a quién se asigna. Eso es la historia M04 del backlog. La spec `docs/specs/08-crear-tarea.md` la baja a archivos y a casos, y se mergeó en el pull request #16.

El agente no inventa reglas. Si el PRD no lo dice, la spec lo marca como supuesto. Si una skill de diseño propone otra paleta o esquinas redondeadas, manda `DESIGN.md`. Las reglas que el PRD prohíbe se cortan en el servidor, no solo en la pantalla.

## 6:15 · Qué queda fuera

Must está construido. Should también, salvo lo que el propio PRD deja como mejora.

- Won't: varios eventos, más de un hackathon a la vez, modo claro e inglés.
- Could: exportar el historial se descartó. El arrastre para reordenar lugares sí está.
- Atajos, en `docs/deuda-tecnica.md`: el aviso con la app cerrada corre una vez al día por el plan Hobby, el correo necesita las variables de Resend o SMTP, y no ensayamos dos administradores editando a la vez.

Las cuentas de la revisión no están en el repositorio. Se crean desde Usuarios y las credenciales se entregan por D2L.
