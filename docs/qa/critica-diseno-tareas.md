# Crítica de diseño · vistas de tareas

**Fecha:** 2 de diciembre de 2026  
**Alcance:** lista y detalle del estudiante (Mis tareas, Completadas, detalle) y lista/tablero y detalle del administrador (Tareas, crear/editar).  
**Marcos:** heurísticas de Nielsen, Vercel Web Interface Guidelines, mobile-first y WCAG 2.2, contrastados con DESIGN.md y el brandboard Señal Neón.  
**Vista de referencia:** detalle del estudiante a 390 px.

## Impresión general

Las vistas de tareas informan, pero no agrupan. En el detalle, el enlace de regreso, la insignia, el tiempo, el título, la descripción, los pasos, los compañeros, las observaciones y el deslizador caen uno detrás de otro sobre el negro, con el mismo peso. El estudiante no ve de un vistazo dónde termina el encabezado y dónde empieza la acción. En el tablero y en el formulario pasa lo mismo: hay datos, no secciones. Nielsen (coincidencia entre el sistema y el mundo, y diseño estético y minimalista) y la regla de Señal Neón de «datos primero» piden bloques, no una columna continua.

## Lo que funciona

- `Insignia` y `Temporizador` ya llevan texto e ícono, con los nombres del PRD (D-01, D-02, D-20).
- `TarjetaTarea` usa superficie y borde blanco 14 %, radio 0 (D-07, §5.2).
- `ItemChecklist` mide 56 px y `DeslizarParaCompletar` separa arrastre y confirmación por clic o teclado (D-06, §5.7).
- El foco lima y el español en «tú» se mantienen.

## Problemas

### Alta

1. **Detalle sin secciones** · `components/pantallas/DetalleTareaVista.tsx`  
   Encabezado, pasos, compañeros, observaciones y deslizador comparten el mismo flujo y el mismo fondo. En 390 px no se distingue qué es contexto y qué es la tarea (Nielsen: reconocimiento antes que recuerdo; D-09 y §4.5 piden superficie y separadores).  
   **Arreglo:** encabezado en un bloque de superficie; cada sección con borde superior morado de 4 px y kicker; aire bajo el deslizador.

2. **Pasos y compañeros sin estructura** · `DetalleTareaVista.tsx`, `ItemChecklist.tsx`  
   Los pasos no dicen cuántos van. Los compañeros son texto plano «nombre · teléfono», sin área táctil de llamada (WCAG 2.5.8, DESIGN §5.10 y R23).  
   **Arreglo:** contador `marcados/total`, filas con línea fina, tarjeta de contacto con borde izquierdo lima y teléfono en `tel:`.

3. **El deslizador queda contra la barra inferior** · `components/layout/MarcoApp.tsx`  
   El relleno inferior era 64 px y la barra crece por ícono, texto y punto. En 390 px el control de completar puede quedar tapado (WCAG 2.4.11, foco no oculto).  
   **Arreglo:** relleno `esp-8 + esp-5` y `scroll-margin` en el foco.

4. **Avisos grandes y eternos** · `components/ui-i2h/Avisos.tsx`  
   El aviso ocupaba el ancho del contenido, con texto de 16 px y botones apilados, anclado abajo: tapaba el deslizador y la barra. Error y estados no se cerraban solos (`docs/qa/conflicto-avisos.md`).  
   **Arreglo:** aviso compacto arriba, 13 px, máximo 20 rem; confirmación 2 s; el resto 4 s, con «Cerrar».

5. **El check espera al servidor** · `app/(estudiante)/tarea/[id]/detalle.tsx`, `app/(admin)/tablero/[id]/detalle.tsx`, formularios de crear y editar  
   El marcado iba dentro de `startTransition` y el botón «Guardando…» no se pintaba antes del roundtrip (Nielsen: visibilidad del estado del sistema).  
   **Arreglo:** estado optimista con `flushSync` en el paso y «Guardando…» inmediato en el botón y en el deslizador. Si falla, se revierte y sale el aviso.

### Media

6. **Tarjetas de lista poco separadas y con el tiempo debajo** · `TarjetaTarea.tsx`, `MisTareasVista.tsx`, `CompletadasVista.tsx`, `GrupoTareas.tsx`  
   DESIGN §5.2 pone el temporizador a la derecha. El código lo apilaba bajo la insignia. El hueco entre tarjetas (12 px) no alcanza para leer el negro entre dos tintas casi iguales. El estado «En ejecución» no se distingue de lejos.  
   **Arreglo:** insignia a la izquierda y tiempo a la derecha; separación de 24 px; borde izquierdo lima solo en «En ejecución».

7. **Formulario de tarea en un solo bloque** · `FormularioTareaVista.tsx`  
   Nombre, fecha, pasos y responsables tienen la misma jerarquía. En 1280 px el formulario se estira a todo el contenido.  
   **Arreglo:** secciones Datos, Pasos y Asignación, ancho `max-w-3xl`.

8. **Etiquetas de campo a 16 px** · `Campo.tsx`  
   DESIGN §5.5 pide la etiqueta a 13 px (Sora 600). A 16 px compite con el título de la sección.  
   **Arreglo:** etiqueta a `text-meta` en semibold.

9. **Historial del detalle de admin sin corte** · `app/(admin)/tablero/[id]/detalle.tsx`  
   El historial sigue al deslizador sin encabezado de sección.  
   **Arreglo:** kicker y borde superior morado.

### Baja

10. **Brillo radial** · El brandboard usa brillo morado para dar profundidad. DESIGN.md DD-09 lo prohíbe en listas y tarjetas («sin brillo radial, sin sombras»). No se agregó. Queda como pregunta si el dueño quiere cambiar DD-09.

11. **Kicker y título repiten la palabra** («Pasos» / «Pasos»). Es el patrón ceja + título de §4.4. Se dejó porque el kicker es 12 px morado y el título es Big Shoulders.

12. **La descripción del detalle sigue siendo el texto que viene de datos.** No se reescribe. Si llega un texto de una palabra («hayek»), se lee dentro del bloque, separado por una línea fina.

## Hallazgos de interfaz (muestra)

```text
## components/pantallas/DetalleTareaVista.tsx

DetalleTareaVista.tsx (antes) - secciones sin agrupación ni separador
DetalleTareaVista.tsx (antes) - teléfono de compañero no era enlace tel:
DetalleTareaVista.tsx (antes) - sin contador de pasos

## components/ui-i2h/Avisos.tsx

Avisos.tsx (antes) - aviso a ancho de página, abajo, texto de 16 px
Avisos.tsx (antes) - error sin cierre automático

## components/layout/MarcoApp.tsx

MarcoApp.tsx (antes) - padding inferior corto frente a la barra fija
```

## Qué se corrigió en esta rama

Alta 1–5 y media 6–9. El borde izquierdo de la tarjeta de contacto quedó en 4 px (el paso de la escala y el mismo acento que el aviso de confirmación): 6 px no está en la escala de §4.5. El fondo de esa tarjeta es superficie al 80 % (el token más cercano al 78 % pedido). No se añadió brillo radial (DD-09). No se tocó la lógica de datos, las rutas, el gesto del deslizador ni se agregó un botón Editar.

## Preguntas abiertas

1. ¿El dueño quiere excepcionar DD-09 para un brillo radial en el fondo de la página, o se mantiene el plano?
2. ¿Varias reglas moradas de 4 px (una por sección) cuentan como «un solo bloque morado»? Aquí no hay relleno morado extra: el único bloque sólido sigue siendo la tarjeta señal o el botón primario.
