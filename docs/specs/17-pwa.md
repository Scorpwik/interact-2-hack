# 17 · App instalable

**Paso:** P16 · **Rama:** `feat/pwa` · **Dueño:** Raymond Portilla · **Estado:** lista

## 1. Objetivo

Permitir instalar Interact2Hack en el celular con nombre, colores e íconos, sin trabajo sin conexión (W3).

## 2. Requisitos que cubre

| Requisito | Fuente | Cómo se cumple |
| --- | --- | --- |
| Instalable | DESIGN.md §4 | `manifest.webmanifest` e íconos 192, 512 y maskable |
| Sin copia vieja | W3 | Sin service worker |

## 3. Fuera de alcance

Enlazar el manifest en `app/layout.tsx` (Joshua). Lighthouse de instalabilidad queda incompleto hasta ese enlace.

## 4. Diseño técnico

- `public/manifest.webmanifest`: name, short_name, start_url `/`, display standalone, background_color y theme_color `#050307`, lang `es`.
- `public/iconos/icono-192.png`, `icono-512.png`, `icono-maskable-512.png`: fondo `#050307`, marca lima/morado, sin radio propio.

## 5. Casos y bordes

- Sin internet: banda de P4, no una copia cacheada.

## 6. Supuestos y preguntas

- [SUPUESTO] Los íconos se generan a partir de los colores de Señal Neón (no hay PNG en el brandboard del repo).

## 7. Cómo se verifica

- El manifest se sirve en `/manifest.webmanifest`. Pedir a Joshua las dos líneas del layout.

## Tabla de archivos

| Archivo | Papel |
| --- | --- |
| `app/layout.tsx` | Lo nombra esta spec |
| `public/manifest.webmanifest` | Lo nombra esta spec |
| `public/iconos/icono-192.png` | Lo nombra esta spec |

## Resultados

El paso está en `main` (`docs/plan/estado.md`). Pull request [#12](https://github.com/Scorpwik/interact-2-hack/pull/12). Lo que se comprobó entonces está en la sección 7.

## Pendientes

Ningún pendiente propio de esta spec. Los atajos del repo están en [`docs/deuda-tecnica.md`](../deuda-tecnica.md).

