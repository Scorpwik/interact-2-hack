# 25 · Aviso por vencer con la herramienta cerrada

**Paso:** P26 · **Rama:** `feat/aviso-cerrada` · **Dueño:** Joshua Lozada · **Estado:** lista

## 1. Objetivo

Con permiso del usuario, el sistema avisa cuando una tarea está por vencer aunque la herramienta esté cerrada.

## 2. Requisitos que cubre

| Requisito | Fuente | Cómo se cumple |
| --- | --- | --- |
| Aviso cerrado | PRD R14, SH3 | Web Push + cron diario de Vercel (plan Hobby) |

## 3. Fuera de alcance

Correo de «por vencer». iOS Safari sin soporte de push. El aviso **dentro** de la herramienta sigue siendo a 60 min (R14, P19).

## 4. Diseño técnico

Tabla `suscripciones_push` (perfil, endpoint, p256dh, auth). `public/sw.js` muestra la notificación. El cliente pide permiso con `AvisoActivarAvisos` y POST a `/api/notificaciones/suscribir`.

Cron `GET /api/notificaciones/cron` (`Authorization: Bearer CRON_SECRET` o cabecera `x-vercel-cron`). En Hobby el cron no puede ser más de una vez al día: `0 13 * * *` (13:00 UTC = 08:00 en `America/Guayaquil`).

La marca «por vencer» de R12/R14 (60 min) es demasiado estrecha para un solo disparo diario: casi ninguna tarea caería en esa hora. El cron avisa las tareas **no completadas** cuya `vence_en` está en las **próximas 24 h**. Texto: `⧗ "Nombre" vence en las próximas 24 h`. Un aviso por tarea y suscripción (`avisos_por_vencer_enviados`).

Variables: `NEXT_PUBLIC_VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_MAILTO`, `CRON_SECRET`. [SUPUESTO] Sin claves VAPID el cron no envía.

## 5. Casos y bordes

| Entrada | Resultado |
| --- | --- |
| Permiso concedido | Estado activado; endpoint guardado |
| Permiso denegado | Estado bloqueado |
| Tarea sin responsables | Solo administradores con suscripción |
| Vence en más de 24 h | No avisa en este disparo |
| Ya vencida o completada | No avisa |
| Sin claves VAPID | Cron 200 y no envía |

## 6. Supuestos

- [SUPUESTO SH3] Un aviso por tarea y suscripción.
- [SUPUESTO SH3] Plan Hobby: un cron diario a las 08:00 de Ecuador; la ventana de aviso cerrado es 24 h, no los 60 min de R14 dentro de la herramienta.

## 7. Cómo se verifica

Activar avisos. Tener una tarea que venza en las próximas 24 h a las 08:00 de Ecuador. lint, typecheck, test, build.

## Tabla de archivos

| Archivo | Papel |
| --- | --- |
| `public/sw.js` | Lo nombra esta spec |

## Resultados

El paso está en `main` (`docs/plan/estado.md`). Pull request [#35](https://github.com/Scorpwik/interact-2-hack/pull/35). Lo que se comprobó entonces está en la sección 7.

## Pendientes

El cron del plan Hobby avisa una vez al día, con una ventana de 24 h, no los 60 minutos de R14 dentro de la herramienta. Ver [`docs/deuda-tecnica.md`](../deuda-tecnica.md).

