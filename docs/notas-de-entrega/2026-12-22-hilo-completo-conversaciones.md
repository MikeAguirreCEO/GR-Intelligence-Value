# Conversación completa de LinkedIn y correo en el portal (22-dic-2026)

Pedido de Manuel: ver la conversación completa en Conversaciones de `/gr/whatsapp`, sin ir a Amplemarket. Eligió la opción 2
(leer el hilo en vivo al abrir el chat) y autorizó publicar aquí.

## Causa

- El portal mostraba la copia del historial guardada cuando contesta el prospecto, no el hilo.
- Los toques automáticos para pedir contacto y los permisos de referidos se guardan sin historial y el portal tomaba esa última
  fila: solo se veía nuestro último mensaje (11 personas).
- Lo escrito a mano después no aparecía y algunos hilos no estaban en la lista.

## Qué se hizo

- n8n: flujo nuevo `GR — Portal Hilo Completo` (`s9nta0z1rWAMZ68J`), webhook `gr-portal-hilo`. Pide la clave del portal. Solo
  lectura, sin créditos ni IA, sin reloj. Lee por `GR — LinkedIn MCP`.
- `whatsapp.html`: al abrir el chat sale la copia guardada y se reemplaza por el hilo real (unos 2 segundos). Arriba dice
  «Conversación completa», cuántos mensajes y a qué hora se leyó. Si contestan varias personas en un correo, dice quién.
- Respaldo: si Amplemarket no contesta, queda la copia con aviso y «Reintentar». La copia ya toma la fila que sí tiene historial.
- Las aprobadas que LinkedIn aún no confirma salen al final como «En cola».
- Los hilos recientes con respuesta que no entraron al portal (de los 50 más nuevos por canal) se suman a la persona o salen
  como conversación de solo lectura. Se piden como máximo cada 5 minutos, al cargar o con Actualizar.

## Pendiente

- Las pestañas LinkedIn y Respuestas correo («Ver todo el hilo») siguen con la copia guardada.
- Los correos de campaña enviados en un hilo distinto no vienen en el hilo: están en la ficha, «Ver la secuencia completa».

## Aviso para la línea base

El portal de Great Revenue ahora lee en vivo los hilos de LinkedIn y correo. Para qué: atender sin salir del portal.
