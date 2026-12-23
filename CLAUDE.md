# Reglas para Claude en este repositorio

<!-- reglas-comunes-mike:inicio -->
## Reglas comunes (todas las cuentas de Claude de Mike)

Mike trabaja con varias cuentas de Claude. Este repositorio es la fuente de verdad de su proyecto: todas las cuentas leen y guardan aquí, para que el trabajo sea uno solo.

### Al empezar una conversación

1. Lee el `README.md` y la nota de entrega más reciente en `docs/notas-de-entrega/` (si existe).
2. Verifica en vivo en los sistemas (n8n, CRM, Drive, etc.) antes de afirmar nada: las notas son el punto de partida, no hechos.

### Al terminar, o cuando Mike diga «guarda»

1. Guarda directo en `main`: commit y push, sin rama ni pull request.
2. Crea o actualiza la nota de entrega en `docs/notas-de-entrega/AAAA-MM-DD-tema.md`: qué se hizo, qué quedó pendiente y qué sigue.
3. Si al subir hay cambios de otra cuenta, trae `main`, une los cambios sin borrar los ajenos y vuelve a subir.

### Forma de trabajo

- Ciclos: auditar, corregir de raíz, publicar, verificar y volver a auditar hasta 0 errores. Sin pedir confirmación en cada paso; al final se entregan resultados.
- Consumo: seguir el documento vigente de «Optimización de consumo» de Great Revenue.
- Español, tuteo, directo, sin emojis.
- Nunca subas llaves, claves ni tokens; en repositorios públicos, tampoco datos de clientes.
<!-- reglas-comunes-mike:fin -->

## Avisar a la línea base (Mike, 10-dic-2026)

La línea base del motor vive en `MikeAguirreCEO/Motor-REA-Base` (copia local `~/Motor-REA-Base`). El reporte de los viernes ya
lista los commits de la semana de este repositorio, hechos desde cualquier cuenta. Lo que no sabe es **para qué** se hizo un cambio:

- Si un cambio de aquí cambia cómo funciona el motor de alguna compañía (un proceso, una página o portal, una regla, el cerebro de
  conocimiento que usan los procesos), escribe un aviso con `~/Motor-REA-Base/plantillas/aviso_de_cambio_vA.md` en
  `~/Motor-REA-Base/bandeja/AAAA-MM-DD-<compañía>-<tema>.md` y guárdalo en ese repositorio con `guarda.py`.
- Sin acceso a esa carpeta: «Aviso para la línea base» en la nota de entrega de aquí (el reporte del viernes la detecta).
- No hace falta aviso para documentos, notas, pruebas que se borran ni cambios de datos.
- 3 o más cambios por decidir, o uno que toca a una persona, una compañía o un texto que ve el cliente: revisión con casillas
  (`~/.claude/reglas/propuestas_de_cambio_vB.md`, formato oficial GR_Formato_Revision_con_Casillas_vB).

## Regla permanente del portal (Manuel, 23-dic-2026)

Aplica siempre, a todo cambio del portal de WhatsApp, LinkedIn y correo y del tablero de Great Revenue:

- **Nada se actualiza solo.** Los datos se leen una vez al abrir y después solo cuando alguien toca «Actualizar». Prohibido: relojes
  (`setInterval`, `setTimeout` que se repite), recarga de la página y lecturas al volver a la pestaña o recuperar la conexión.
- Abrir una conversación o hacer una acción puede leer lo que esa acción necesita, una sola vez.
- Única excepción: tras tocar «Preparar» un documento, se pregunta si ya está listo, con límite de intentos. No refresca el portal.
- **Consumo:** resolver con reglas fijas antes que con IA; no repetir lecturas; sin créditos de Amplemarket.
- **Experiencia del cliente:** probar en computadora y teléfono; avisar qué pasa al cargar, fallar o quedar vacío; no perder lo escrito;
  nunca enviar dos veces.
- Antes de publicar: `node scripts/candado_menus.js` y `node scripts/candado_js.js` (el segundo bloquea los relojes).
