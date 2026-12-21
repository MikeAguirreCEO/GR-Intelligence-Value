# Mi día y filtro «Cómo llegó» (20-dic-2026)

Pedido de Mike: seguir cada etiqueta de Amplemarket y su fase, ver qué etiqueta da más citas, oportunidades y ventas, y un
orden del día. «Todos ven todo»; la prospección la atiende Martha aunque la señal llegue a otro buzón.

## Qué se hizo

- `midia.js` (nuevo) y cambios mínimos en `index.html` (pestaña, panel, renderer, `FILT.pipeline.llego`, fila de filtro, ayuda).
- **Pipeline › Cómo llegó**: Interested, Meeting booked, Forwarded, Introduction, Circle back, Open+3 (maduro, reapertura,
  en curso, sin tipo de interés), Señal DUO, Respuesta sin etiqueta, Sin señal. Se guarda con los demás filtros.
- **Pestaña Mi día** (para todos): filtros «Quién atiende» (prospección = Martha; venta = responsable) y «Cómo llegó». 7 grupos:
  1 dinero hoy (cita hoy; propuesta o aprobación que cierra en 7 días o vencida), 2 Interested y Meeting booked, 3 Forwarded e
  Introduction, 4 Circle back que toca retomar, 5 Open+3 maduro o reapertura, 6 Open+3 en curso, 7 lo demás que vence.
  Entra una oportunidad si tiene tarea vencida o de hoy, semáforo rojo o (grupos 2 y 3) ninguna tarea. Orden: vence hoy,
  semáforo, monto. Botones Abrir (ficha del tablero) y HubSpot.
- **Qué etiqueta rinde más**: oportunidades, abiertas, con cita realizada, % a cita, ganadas, % a venta, monto, perdidas;
  periodo por fecha de creación. Sin internas ni pruebas; las borradas no entran.

## Costo

Cero procesos nuevos, cero IA, cero llamadas extra: se calcula en el navegador con la carga del botón Actualizar.

## Verificado en vivo (intelligence.greatrevenue.com, 20-dic 14:00)

- Mi día: 77 por atender (Martha 31, Daniel 25, Migue 14, Mike 7). Circle back aparcados hasta 12-ene no aparecen.
- Pipeline › Circle back: 12 abiertas. Abrir abre la ficha. 390 px: sin desbordes, botones de 40 px, letra de 14 px.
- Corrección en la prueba: `gr_fecha_retomar` llega como número (segundos); se convierte a día antes de comparar.

## Segunda parte: en el motor de conversaciones (/gr/whatsapp)

Mike: «donde necesitamos estos filtros es en el sitio del motor de conversaciones». El portal ya tenía el filtro «Señal»
(Open+3 y etiquetas de Amplemarket) en Conversaciones, y su Pipeline es el del tablero en un marco, así que «Cómo llegó» ya
salía ahí. Se agrega la pestaña **Mi día** en el portal con `/?embed=midia` (una sola versión para los dos sitios) y
`?tab=midia` abre directo en ella. En Mi día el filtro se llama «A cargo de» para no confundirse con «Quién atiende»
(bot o persona) de Conversaciones.

## Tercera parte: filtros de Conversaciones en cero (captura de Mike, 14:31)

- Causa 1: el portal leía la clave solo de la liga (?k=). La liga sin clave que se le dio a Mike dejó WhatsApp sin cargar y
  todos los conteos en 0. Ahora la clave se recuerda en el navegador (`gr_wa_k`); si falta, el portal pide pegar la liga; si la
  clave deja de ser válida, se olvida.
- Causa 2: con cualquier filtro, las respuestas de LinkedIn y correo desaparecían y no contaban (código de nov). Ahora cada
  una se liga a su oportunidad abierta por correo o LinkedIn y pasa por Producto, Etapa, Señal, Origen, Canal y Quién envió
  la campaña (sin acentos). Lo que es solo de WhatsApp (ventana, toques, plantillas, bot) no les aplica.
- Verificado en vivo sin clave en la liga: 446 conversaciones; Blindaje Digital 7.
- HubSpot: 10 oportunidades de respuesta quedaron con Tipo de señal = Reply (por la edición del tablero, confirmado por HubSpot).
- Pintaando (whatsapp-portal/portal.html) lee la clave igual: tiene la causa 1. Se propone a Mike; no se cambió.

## Parte 4 (18:45)

- Señal falsa oculta en portal y LinkedIn para respuestas guardadas antes del arreglo (c3c49e0).
- «Cómo llegó» devuelto al valor de origen en 3 oportunidades Open+3 (ver aviso en Motor-REA-Base).
- Pendiente: conectar el campo de origen (DUO, secuencia, AI Sniper) cuando Mike lo cree.
