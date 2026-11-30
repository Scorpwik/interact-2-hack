# 25 · Aviso por vencer con la herramienta cerrada

**Paso:** P26 · **Rama:** `feat/aviso-cerrada` · **Dueño:** Joshua Lozada · **Estado:** lista

## 1. Objetivo

Con permiso del usuario, el sistema avisa cuando una tarea entra en «por vencer» aunque la herramienta esté cerrada.

## 2. Requisitos que cubre

| Requisito | Fuente | Cómo se cumple |
| --- | --- | --- |
| Aviso cerrado | PRD R14, SH3 | Web Push + cron cada minuto |

## 3. Fuera de alcance

Correo de «por vencer». iOS Safari sin soporte de push.

## 4. Diseño técnico

Tabla `suscripciones_push` (perfil, endpoint, p256dh, auth). `public/sw.js` muestra la notificación. El cliente pide permiso con `AvisoActivarAvisos` y POST a `/api/notificaciones/suscribir`. Cron `GET /api/notificaciones/cron` (cabecera `Authorization: Bearer CRON_SECRET`) busca tareas con `por_vencer` que aún no se avisaron (`avisos_por_vencer`) y envía el texto de DESIGN.md.

Variables: `NEXT_PUBLIC_VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_MAILTO`, `CRON_SECRET`. [SUPUESTO] VAPID en el proyecto; sin ellas el aviso en segundo plano no se envía.

El envío usa la API de Web Push (JWT VAPID). Sin librería extra: si no hay claves, el cron no envía y deja registro.

## 5. Casos y bordes

| Entrada | Resultado |
| --- | --- |
| Permiso concedido | Estado activado; endpoint guardado |
| Permiso denegado | Estado bloqueado |
| Tarea sin responsables | Solo administradores con suscripción |
| Sin claves VAPID | Cron 200 y no envía |

## 6. Supuestos

- [SUPUESTO SH3] Un aviso por tarea y suscripción (`avisos_por_vencer`).
- [SUPUESTO] Cron de Vercel cada minuto.

## 7. Cómo se verifica

Activar avisos, crear una tarea a 61 min, esperar el aviso del sistema. lint, typecheck, test, build.
