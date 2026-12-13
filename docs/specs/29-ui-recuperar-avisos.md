# 29 · UI de recuperar contraseña y permiso de avisos

**Paso:** P32 · **Rama:** `feat/ui-recuperar-avisos` · **Dueño:** Raymond · **Estado:** lista

## 1. Objetivo

Piezas presentacionales para SH2 (recuperar contraseña por correo) y SH3 (aviso con la herramienta cerrada): el formulario de recuperar y el aviso de permiso de notificaciones. Joshua las conecta en P25 y P26. No se crea la ruta `/recuperar`.

## 2. Requisitos que cubre

| Requisito | Fuente | Cómo se cumple |
| --- | --- | --- |
| Recuperar por correo | PRD SH2, R5, D-S-16 | `RecuperarVista` pide el correo y muestra enviado o error |
| Aviso al guardar | PRD R37 | Estado `enviado` o `error` listo para el aviso; no lanza al cliente |
| Permiso de avisos del celular | PRD SH3, R14 | `AvisoActivarAvisos` en pedir / activado / bloqueado |
| Props del contrato | `01-contratos-ui.md` | Sin props nuevas |
| D-05, D-06, D-07 | DESIGN.md §9 | Foco lima, 48 px, radio 0, tokens |

## 3. Fuera de alcance

- Ruta `/recuperar`, envío real de correo (P25).
- Service worker y notificación con la app cerrada (P26).
- Enlace «¿Olvidaste tu contraseña?» en `/login` (`app/(auth)/`, Joshua).

## 4. Diseño técnico

### `RecuperarVista`

Archivo: `components/pantallas/RecuperarVista.tsx`. Mismo patrón visual que `LoginVista` (fondo, H1 display, campos, botón primario 56 px en celular).

```ts
{
  correo: string;
  estado: 'formulario' | 'enviado';
  error?: string;
  cargando: boolean;
  onCambiar: (correo: string) => void;
  onEnviar: () => void;
}
```

- `formulario`: campo Correo (obligatorio) y botón «Enviar enlace».
- `enviado`: oculta el formulario y muestra el texto de confirmación.
- `error`: bloque con ícono, `role="alert"`, como en `LoginVista`.
- `cargando`: botón deshabilitado con «Guardando…» del `Boton`.

### `AvisoActivarAvisos`

Archivo: `components/ui-i2h/AvisoActivarAvisos.tsx`.

```ts
{ estado: 'pedir' | 'activado' | 'bloqueado'; onActivar: () => void }
```

Banda de superficie con borde izquierdo (pedir: aviso; activado: éxito; bloqueado: texto suave + candado). El botón «Activar avisos» solo en `pedir`.

### Catálogo

Sección en `/catalogo` con los dos estados de `RecuperarVista` (más un error) y los tres de `AvisoActivarAvisos`.

## 5. Casos y bordes

| Entrada | Resultado |
| --- | --- |
| Formulario vacío + enviar | El padre valida; esta vista solo muestra `error` si llega |
| `estado: 'enviado'` | Mensaje de enviado; sin campo |
| `cargando: true` | No se puede volver a enviar |
| `pedir` + Activar | Llama `onActivar` |
| `activado` / `bloqueado` | Sin botón de activar |

## 6. Supuestos y preguntas

Textos que DESIGN.md no fija:

- [SUPUESTO SH2 / D-S-16] Título: «Recuperar contraseña». Cuerpo: «Escribe el correo con el que te registraron. Te enviaremos un enlace.» Botón: «Enviar enlace».
- [SUPUESTO SH2 / R37] Enviado: «Si ese correo está en la herramienta, te llega un enlace para elegir una contraseña nueva.» No se dice si la cuenta existe.
- [SUPUESTO SH3] Pedir: «Activa los avisos del celular para enterarte cuando una tarea esté por vencer, aunque tengas la herramienta cerrada.» Botón: «Activar avisos».
- [SUPUESTO SH3] Activado: «Los avisos del celular están activados.»
- [SUPUESTO SH3] Bloqueado: «Los avisos están bloqueados en este dispositivo. Actívalos en los ajustes del sistema.»

Tuteo, sin signos de exclamación.

## 7. Cómo se verifica

1. `/catalogo`, 390 y 1280 px, teclado: foco lima en campo, enviar y activar.
2. Los tres estados de cada pieza visibles sin datos reales.
3. No existe `/recuperar`.

## 8. Pantallas

Wireframe: `docs/specs/29-ui-recuperar-avisos/wireframes/index.html`.

Capturas de «Recuperar contraseña y permiso de avisos» en `/catalogo`: `docs/specs/29-ui-recuperar-avisos/capturas/390.png` y `1280.png`. La ruta `/recuperar` se agregó después de esta spec y usa la misma vista.

Comparación: el wireframe tiene el correo con «Enviar enlace» y el bloque «Activar avisos». La captura de 1280 px muestra recuperar contraseña centrado, con el texto de la sección 6 y el botón «Enviar enlace». El bloque de avisos queda más abajo, fuera de la foto. En 390 px también van en columna. El esquema ancho los pone lado a lado; la pantalla los apila. El punto 3 de arriba quedó viejo: `/recuperar` sí existe.

## Tabla de archivos

| Archivo | Papel |
| --- | --- |
| `app/(auth)/` | Lo nombra esta spec |
| `components/pantallas/RecuperarVista.tsx` | Lo nombra esta spec |
| `components/ui-i2h/AvisoActivarAvisos.tsx` | Lo nombra esta spec |

## Resultados

El paso está en `main` (`docs/plan/estado.md`). Pull request [#30](https://github.com/Scorpwik/interact-2-hack/pull/30). Lo que se comprobó entonces está en la sección 7.

## Pendientes

Ningún pendiente propio de esta spec. Los atajos del repo están en [`docs/deuda-tecnica.md`](../deuda-tecnica.md).

