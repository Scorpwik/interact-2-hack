# Proyecto final — Avance #1 · Preguntas y respuestas del cliente (actualizado)

**USFQ · Desarrollo Web 2** · Cliente: Interact2Hack
**Integrante 1:** Joshua Lozada · **Integrante 2:** Raymond Portilla
**Sesión con el cliente:** 11 de noviembre de 2026 · **Actualizado:** 23 de noviembre de 2026 (respuestas del cliente y, en la sección 6, decisiones del equipo)

> La columna «Respuesta del cliente» se copió **literalmente**, con las palabras y la ortografía con las que se anotó en la sesión. No se corrigió ni se interpretó. La interpretación del equipo va en la columna «Estado del supuesto» y, en el PRD, como [SUPUESTO].
> Estados: **confirmado** (el cliente dijo lo mismo que el supuesto), **descartado** (el cliente dijo otra cosa) o **pendiente** (no respondió o la respuesta no alcanza para decidir).
>
> **Pendiente no es una sola cosa.** La sección 8 de este archivo separa: (A) se le preguntó al cliente y no contestó o no alcanzó; (B) no se le preguntó nunca (supuestos nacidos al escribir el PRD). Un agente no trata (A) ni (B) como hecho confirmado del cliente.

## 1. Lo que entendimos

La herramienta sirve para que los organizadores del Interact2Hack repartan y controlen el trabajo del staff durante el hackathon. Los administradores crean tareas con fecha, hora, lugar y un checklist paso a paso, y se las asignan a uno o varios estudiantes. Los estudiantes entran con el usuario que les crea el administrador, ven sus tareas, van marcando cada paso y pueden dejar observaciones. Cuando todos los pasos están marcados, la tarea queda completada. En un día del hackathon, un estudiante abre la app, ve que tiene que preparar un aula antes de las 10:00, sigue el checklist y guarda. Mientras tanto, el administrador revisa en el tablero qué tareas están por vencer.

## 2. Preguntas para el cliente

| Id | Tema | Pregunta | Por qué importa | Nuestro supuesto | Prioridad | Respuesta del cliente (literal) | Estado del supuesto |
| --- | --- | --- | --- | --- | --- | --- | --- |
| P-01 | Usuarios | Si se elimina a un estudiante que tenía tareas a medio hacer, ¿qué pasa con esas tareas? | Define si se reasignan, se borran o quedan sin responsable | Quedan sin responsable y el admin las ve marcadas para reasignar | Alta | Mientras se abre se pone en ejecución, no debe haber la opción dee borrar una restricción de cuando esta en ejecución no se puede borrar.<br>Saber mientras quien la tiene abierta.<br>No debe dejar completar sin completar algo | **pendiente**: la respuesta habla de la tarea (no se borra si está en ejecución, se ve quién la tiene abierta, no se completa con pasos sin marcar), no de qué pasa al eliminar a un estudiante. |
| P-02 | Usuarios | Al crear un usuario, ¿qué datos necesita el administrador además del nombre, usuario y perfil (por ejemplo correo, teléfono o carrera)? | Define el formulario de gestión de usuarios y cómo se contacta al staff | Nombre, usuario, correo y perfil | Media | Nombre<br>Correo estud<br>Telefono<br>Que días y y horas | **descartado**: el cliente agrega teléfono y los días y horas de disponibilidad; no menciona «usuario» aparte del correo. |
| P-03 | Acceso | ¿Cómo recibe el estudiante su usuario y contraseña: en persona, por correo u otra forma? | Define cómo se entregan las cuentas antes del evento | El admin crea la cuenta y le pasa los datos en persona | Alta | Por correo todas las credenciales o por whats | **descartado**: por correo o por WhatsApp, no en persona. No dice si los envía la herramienta o el administrador. |
| P-04 | Acceso | Si un estudiante olvida su contraseña en pleno hackathon, ¿la recupera solo o se la pide a un administrador? | Define si hace falta una opción de «olvidé mi contraseña» | El admin se la restablece | Alta | Puede cambiar dentro del portal | **pendiente**: el usuario puede cambiar su contraseña dentro del portal, pero eso no resuelve el olvido si no puede entrar. La nota N-12 («Puedo cambiar las contraseñas de todos») apoya que el admin la restablezca. |
| P-05 | Tareas | Si el admin cambia el checklist de una tarea que el estudiante ya empezó, ¿se mantienen los pasos ya marcados? | Evita que se pierda el avance del estudiante | Se conservan los pasos que no cambiaron y los nuevos aparecen sin marcar | Alta | Una vez que esta en estado de en ejecución no se le puede editar borrar o completar hasta que se complete todo | **descartado**: una tarea en ejecución no se puede editar ni borrar. |
| P-06 | Tareas | ¿Se puede eliminar una tarea que ya fue completada, o debe quedar como registro? | Define si hay un historial de lo hecho | Las completadas no se borran, solo se archivan | Media | No s epuede borrar y un apartado debajo de todo que no complete | **confirmado** en parte: la completada no se puede borrar. **Pendiente**: qué es «un apartado debajo de todo que no complete». |
| P-07 | Asignación | Si una tarea tiene tres responsables, ¿basta con que uno complete el checklist o lo tiene que completar cada uno? | Cambia por completo cómo funciona la ejecución | Hay un checklist compartido y lo que marca uno lo ven todos | Alta | si | **confirmado por la nota N-02** («Con que cualquiera complete ya esta»). El «si» por sí solo no elige entre las dos opciones. |
| P-08 | Asignación | Cuando hay varios responsables, ¿el admin necesita ver quién marcó cada paso? | Define si se guarda quién hizo qué | Sí, cada paso muestra quién lo marcó | Media | Que tarea la completo cada quien, cual de las 3 personas completo la tarea | **descartado**: el cliente pide saber quién completó la tarea, no quién marcó cada paso. |
| P-09 | Estados | ¿Qué estados puede tener una tarea, por ejemplo pendiente, en progreso, completada o vencida? | Es la base del tablero y de la lista del estudiante | Esos cuatro estados | Alta | En ejecución (se abre y se esta completando cuando da el primer check)<br>Completado<br>Vencido<br>Pendiente<br>No asignado<br>En edición (que no puedan editar 2 personas) | **descartado**: el cliente define seis, que agregan «No asignado» y «En edición». |
| P-10 | Estados | Si un estudiante guarda con solo algunos pasos marcados, ¿puede volver después a terminarla? | Define si existe el guardado parcial | Sí, la tarea queda «en progreso» | Alta | No debe poderse salir de una tarea hasta salirse | **pendiente**: la respuesta no es clara. |
| P-11 | Estados | Si un estudiante se equivocó y marcó un paso que no hizo, ¿puede desmarcarlo después de guardar? | Define quién puede corregir una tarea | Puede desmarcar mientras la tarea no esté completada; después, solo el admin la reabre | Media | _(sin respuesta)_ | **pendiente** |
| P-12 | Tablero | ¿Desde cuánto tiempo antes del vencimiento una tarea cuenta como «próxima a vencer»: 1 hora, 3 horas o el mismo día? | Define qué tareas aparecen en el tablero | 2 horas antes | Alta | Una hora ya es por vencer y una noti de ya esta por vencer | **descartado**: 1 hora, con una notificación. |
| P-13 | Tablero | ¿El tablero debe mostrar el avance de cada estudiante o solo el de cada tarea? | Cambia lo que muestra el panel del admin | Por tarea, con el porcentaje de pasos completados | Media | si | **pendiente**: el «si» no elige entre las dos opciones. Las notas N-05 y N-17 piden las dos vistas (tarjetas por tarea y cuántas tareas tiene cada estudiante). El porcentaje de pasos no lo mencionó. |
| P-14 | Vencimientos | Si una tarea vence sin completarse, ¿el estudiante todavía puede terminarla? | Define qué pasa con las tareas atrasadas | Sí, pero queda marcada como «completada tarde» | Alta | Pasa a un estado de vencida y el admin puede reasignar | **descartado**: pasa a vencida y el admin puede reasignarla. No dice si el estudiante todavía puede terminarla. |
| P-15 | Contexto | ¿El staff la va a usar más desde el celular o desde la computadora durante el evento? | Define si el diseño parte del celular | Principalmente desde el celular | Alta | Celular y también portal pc | **confirmado** en parte: celular, y también computadora. |
| P-16 | Marca y alcance | ¿Hay logo o colores oficiales del Interact2Hack que debamos usar? | Es el insumo del brand board del avance 2 | Proponemos nuestra propia identidad visual | Media | _(sin respuesta)_ | **pendiente con el cliente**: el equipo decidió seguir el «Brandboard extendido · Señal Neón v1.0» de Interact2Hack (D-P16, sección 6). |

## 3. Las 3 preguntas clave

Son las que planteamos primero en la sesión.

1. P-09 (estados de la tarea): la descripción menciona el estado en la lista del estudiante y en el tablero, pero no dice cuáles existen.
2. P-14 (tareas vencidas): la descripción no dice qué pasa con una tarea que vence sin terminarse.
3. P-12 («próxima a vencer»): sin ese dato no podemos armar el tablero del administrador.

## 4. Notas de la sesión con el cliente

Anotadas durante la sesión, **literales**. La numeración N-xx es del equipo, para citarlas en el PRD; los títulos de grupo («Tareas», «Tablero»…) son los de la nota original.

| Id | Nota (literal) |
| --- | --- |
| N-01 | Creo tarea y puedoa siganr a varias personas |
| N-02 | Con que cualquiera complete ya esta |
| N-03 | Tareas: • todas las teareas van a estar abiertas no se deben ir desbloqueando |
| N-04 | Tablero: • Ingrso a la parte de admin |
| N-05 | • Debe haber una cuadricula con tarjeta — o El estado de cada tearea — o La agina principal — o Tarea 1 — ▪ Pendiente (temporizador de cuanto tiempo queda para ejecutar) ▪ Progreso ▪ Ejecutada ▪ Por colores ▪ Sin asignar |
| N-06 | • Un total de cuantas ya están ejecutadas y cuandas pendientes |
| N-07 | • Orden — o Las que estén mas cerca de vencer — o La mas reciente a la mas antigua |
| N-08 | • Que haya una sección de filtros — o Por vencer |
| N-09 | • Como se marca completado — o Voy haciendo check, hay cajita de observaciones — o Clic en completar tarea |
| N-10 | • Que te salga quien nomas esta asigando con sus números de teléfono y nombres |
| N-11 | Panel admin: • Se puede crear mas admin desde ahí o estudiante |
| N-12 | • Puedo cambiar las contraseñas de todos |
| N-13 | Hay un super admin a quien no se le puede borrar |
| N-14 | Tarea: • Fecha y hora de vencimiento • Lugar aula • Checklist de la tarea • Responsable |
| N-15 | Panel de estudiantes: • Marcar como urgente |
| N-16 | • Las que están de urgente se les asigna a todos |
| N-17 | • También que puedan ver un panel de que estudiante esta sin tareas o cuantas tareas tiene cada estudiante |
| N-18 | • Como administrador digo que usuarios van a estar disponibles en cada día |
| N-19 | • Ver el historial de cada tarea completada cada uno |
| N-20 | • Un apartado de cuanto tiempo le  queda de vida a un estudiante en ese día de trabajo |
| N-21 | vencidas / por vencer (en orden por vencer) / en ejecución / sin asignar / temrinadas |
| N-22 | para completar pongo un slider deslizable de izquierda a derecha para completar |
| N-23 | ver si no tiene internet que le asome un aviso. |

### Nota original sin tabla (tal cual se anotó)

```text
Creo tarea y puedoa siganr a varias personas
Con que cualquiera complete ya esta
Tareas
•	todas las teareas van a estar abiertas no se deben ir desbloqueando
Tablero
•	Ingrso a la parte de admin
•	Debe haber una cuadricula con tarjeta
o	El estado de cada tearea
o	La agina principal
o	Tarea 1 
	Pendiente (temporizador de cuanto tiempo queda para ejecutar)
	Progreso
	Ejecutada
	Por colores
	Sin asignar
•	Un total de cuantas ya están ejecutadas y cuandas pendientes
•	Orden
o	Las que estén mas cerca de vencer
o	La mas reciente a la mas antigua
•	Que haya una sección de filtros
o	Por vencer
•	Como se marca completado
o	Voy haciendo check, hay cajita de observaciones
o	Clic en completar tarea
•	Que te salga quien nomas esta asigando con sus números de teléfono y nombres

Panel admin
•	Se puede crear mas admin desde ahí o estudiante
•	Puedo cambiar las contraseñas de todos
Hay un super admin a quien no se le puede borrar

Tarea
•	Fecha y hora de vencimiento 
•	Lugar aula
•	Checklist de la tarea
•	Responsable
Panel de estudiantes
•	Marcar como urgente
•	Las que están de urgente se les asigna a todos 
•	También que puedan ver un panel de que estudiante esta sin tareas o cuantas tareas tiene cada estudiante
•	Como administrador digo que usuarios van a estar disponibles en cada día
•	Ver el historial de cada tarea completada cada uno
•	Un apartado de cuanto tiempo le  queda de vida a un estudiante en ese día de trabajo

vencidas
por vencer (en orden por vencer)
en ejecución
sin asignar
temrinadas

para completar pongo un slider deslizable de izquierda a derecha para completar
ver si no tiene internet que le asome un aviso.
```

## 5. Resumen del estado de los supuestos del Avance 1

- **Confirmados por el cliente (total o parcial):** P-06 (la completada no se borra), P-07 (por N-02), P-15 (celular y también computadora).
- **Descartados por el cliente:** P-02, P-03, P-05, P-08, P-09, P-12, P-14.
- **Pendientes con el cliente, pero resueltos por decisión del equipo el 23-nov** (sección 6):
  - P-01 → D-S-18 (y D-S-22 sobre cuándo empieza la ejecución)
  - P-04 → D-S-16
  - P-10 → D-S-26
  - P-11 → D-S-27
  - P-13 → D-S-13
  - P-16 → D-P16

## 6. Decisiones del equipo posteriores a la sesión (confirmado por el equipo, 23-nov)

> **No son palabras del cliente.** Son las respuestas del equipo (Joshua Lozada y Raymond Portilla) a los supuestos de la sección 8 del PRD. Se copian literalmente y en el PRD se citan como **D-S-xx**. Los supuestos S-09, S-21 y S-31 no tienen respuesta y siguen como supuestos. La celda de D-S-12 sigue diciendo «todo»: el 25 de noviembre el equipo priorizó esa respuesta en Must, Should y Could, y eso está en la sección 4 del PRD, no en esta tabla.

| Id | Supuesto o pregunta del PRD | Respuesta del equipo (literal) |
| --- | --- | --- |
| D-S-01 | Uso por dispositivo | Todos pueden usar los 2 dispositivos |
| D-S-02 | Sin internet | No debe poder marcr (sin internet no se marcan pasos) |
| D-S-03 | ¿Un solo super administrador? | Es solo uno y lo hard codeo |
| D-S-04 | ¿Un administrador cambia la contraseña del super administrador? | no |
| D-S-05 | ¿Quién marca una urgente? ¿A todos o solo a los disponibles? | A todos |
| D-S-06 | ¿El administrador puede reabrir una completada por error? | si |
| D-S-07 | ¿El administrador puede ejecutar tareas? | si |
| D-S-08 | Vencida: ¿el estudiante puede terminarla? | Si esta dentro de la tarea poder terminarla |
| D-S-10 | ¿Qué tareas ve el estudiante? | Ósea a el le sale las asisganaciones que se le asignaron a el y las urgente, las que no le pertenecen no debe poder ver |
| D-S-11 | ¿Cómo sabrán que funcionó? | Con mensajes de retroalimentación de confirmación o de error estilo pop up |
| D-S-12 | ¿Qué es imprescindible para el 2 de diciembre? | todo |
| D-S-13 | ¿Porcentaje de pasos en el tablero? | si |
| D-S-14 | ¿Quién envía las credenciales? | La herramienta a través de correo una vez que se crea el usuario |
| D-S-15 | ¿Notificación con la herramienta cerrada? ¿A quién? | Si, a estudiantes y admin |
| D-S-16 | Contraseña olvidada | Si pero también puede recuperarla a través de se su correo |
| D-S-17 | ¿Con qué correo se entra? | Con el correo que cree el admin no necesariamente estudiantil |
| D-S-18 | Estudiante eliminado | Pasan a sin asignar no se borra la tarea |
| D-S-19 | Datos obligatorios | La descripción es opcional el nombre obligatorio. Pero las subtareas obligatorio igualmente |
| D-S-20 | ¿Los pasos van en orden? | No, se puede completar como quiera |
| D-S-22 | ¿Cuándo empieza la ejecución? | Al marcar el primer paso |
| D-S-23 | ¿«En edición» es un estado? | No, simplemente se debe marcar un apartado sobre la tarjeta de esa tarea, diciendo que esta en edición y no le debe permitir a nadie mas ingresar para evitar bugs, solo al que la esta editando |
| D-S-24 | ¿Observaciones obligatorias para completar? | si |
| D-S-25 | ¿Se puede eliminar una vencida? | si |
| D-S-26 | ¿Se puede salir de una tarea? | Se conserva al salir pero no puede iniciar otra tarea hasta que termine la que tiene abierta y ese mensaje debería asomarle a él |
| D-S-27 | ¿Desmarcar un paso por error? | si |
| D-S-28 | ¿Quién marcó cada paso? | Si, con nombre de quien marco y hora |
| D-S-29 | ¿Quién la inició o quién la tiene abierta? | Si, y que los estudiantes asignados también vean a sus compañeros porque se les puede asignar a varios a una tarea |
| D-S-30 | Reasignar | Si al asignar se le solicita la nueva hora al admin |
| D-S-32 | ¿Dónde van las pendientes en el tablero? | Van primeras en orden jerárquico para mejor visualización |
| D-S-33 | ¿Cuándo se usa cada orden? | Depende del uso, mejor que haya un panel de filtro donde el admin pueda ordenar a su gusto como quiere ver el orden de las tareas |
| D-S-34 | ¿Qué es «un apartado debajo de todo»? | Me refería al apartado donde se acumulan y visualizan todas las tareas completadas |
| D-S-35 | ¿Asignar a alguien no disponible? | no |
| D-S-36 | ¿Qué es «tiempo de vida»? | Cuánto tiempo le queda para que se vaya a su casa, o sea las horas disponibles que tiene |
| D-P16 | Brandboard «Señal Neón» (P-16) | Sí, ese es el panel de colores, tipografía y muestras de animaciones que debemos seguir. |

## 7. Supuestos nacidos al escribir el PRD (S-05, S-12 y S-37 a S-48)

| Id | Supuesto | Se apoya en | Estado |
| --- | --- | --- | --- |
| S-05 | La marca de urgente la pone el administrador. | N-15 (está bajo «Panel de estudiantes»); D-S-05 solo respondió «A todos» | pendiente |
| S-12 | No-alcance (sección 5). | D-S-12 «todo» se refiere a lo ya descrito; la prioridad de cada parte está en la sección 4 | pendiente |
| S-37 | Si a la tarea le quedan otros responsables, sigue como está; lo que hizo el estudiante eliminado conserva su nombre. | D-S-18 | pendiente |
| S-38 | Una tarea completada después de vencer lleva la marca «fuera de hora». | D-S-08 y P-14 | pendiente |
| S-39 | Una tarea por vencer sin responsables solo se avisa a los administradores. | D-S-15 | pendiente |
| S-40 | Para completar basta con que la tarea tenga una observación, de cualquier responsable; las observaciones guardan su autor. | D-S-24, N-09 | pendiente |
| S-41 | «Tarea abierta» es una en ejecución en la que la persona marcó un paso. La restricción termina al completarse, reasignarse o eliminarse la tarea, o al dejar de ser responsable. Las urgentes no son excepción. | D-S-26 | pendiente |
| S-42 | Una Sin asignar con pasos marcados solo admite que se le agreguen responsables. | D-S-18, P-05 | pendiente |
| S-43 | «Estar dentro» de la tarea es tenerla abierta en pantalla en el momento del vencimiento. | D-S-08 | pendiente |
| S-44 | Al reabrir, los pasos siguen marcados, la tarea pasa a En ejecución (o a Vencida), queda registrado quién la reabrió y se quita la marca «fuera de hora». | D-S-06 | pendiente |
| S-45 | «Disponible» significa que la hora de vencimiento cae dentro de su horario de ese día. | D-S-35, N-18 | pendiente |
| S-46 | Opciones del panel de orden: vencimiento, reciente a antigua, estado y lugar. | D-S-33, N-07 | pendiente |
| S-47 | La lista del estudiante se ordena por cercanía al vencimiento. | — | pendiente |
| S-48 | El bloqueo de edición se libera por inactividad a los 15 minutos. | D-S-23 | pendiente |

## 8. Qué está pendiente: no respondió vs no se le preguntó

Las filas de las secciones 2 y 7 que dicen «pendiente» no son del mismo tipo. El 2 de diciembre se llevan al cliente las de la lista A que el PRD marca en 8.4.

### A. Se le preguntó al cliente (sesión del 11-nov) y no contestó, o la respuesta no alcanza

| Id | Qué se preguntó | Qué contestó | Qué falta |
| --- | --- | --- | --- |
| P-01 | Qué pasa con las tareas si se elimina a un estudiante | Habló de ejecución, borrar y quién la tiene abierta | No habló de eliminar al estudiante |
| P-04 | Olvido de contraseña si no puede entrar | «Puede cambiar dentro del portal» | No cubre el caso de no poder entrar |
| P-06 | Completadas: ¿borrar o archivo? | No se puede borrar; «apartado debajo de todo» | Qué es ese apartado (el equipo lo leyó como completadas, D-S-34) |
| P-10 | ¿Puede volver a una tarea a medias? | «No debe poderse salir de una tarea hasta salirse» | La frase no es clara |
| P-11 | ¿Puede desmarcar un paso? | _(sin respuesta)_ | No contestó |
| P-13 | ¿Avance por estudiante o por tarea? | «si» | El «sí» no elige |
| P-16 | ¿Logo o colores oficiales? | _(sin respuesta)_ | No contestó; el equipo sigue Señal Neón (D-P16) |

P-02, P-03, P-05, P-08, P-09, P-12 y P-14 **sí** las contestó el cliente (estado **descartado** respecto de nuestro supuesto inicial). No son pendientes de respuesta: son pendientes de **confirmar** si el equipo se apartó de ellas (PRD 8.3 y 8.4).

### B. No se le preguntó nunca (nacieron al escribir el PRD)

S-05, S-09, S-12, S-21, S-31 y S-37 a S-48. Están en la sección 7 de este archivo y en 8.2 del PRD. El cliente no los rechazó porque **no se le formularon como pregunta**. El equipo no debe presentarlos como «el cliente no quiso responder».

### C. Resueltos por el equipo, no por el cliente

La sección 6 (D-S-xx) no es respuesta del cliente. El 23-nov el equipo cerró P-01, P-04, P-10, P-11, P-13 y P-16 para poder construir. Siguen siendo [SUPUESTO] respecto del cliente.
