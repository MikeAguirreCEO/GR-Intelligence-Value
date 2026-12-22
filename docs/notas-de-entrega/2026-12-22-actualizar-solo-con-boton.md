# El portal de WhatsApp solo se actualiza con el botón (22-dic-2026)

Pedido por Manuel: «quiero que solo se actualice cuando nosotros demos el botón de actualizar».

## Hecho

- No había un reloj periódico. Al abrir (o recargar) la página, los datos se leían 3 veces: al momento, unos 3 segundos después y unos 18 segundos después. Lo mismo hacía el botón: una lectura y otra a los 15 segundos.
- Ahora `whatsapp.html` lee una vez al abrir y no vuelve a leer hasta que alguien usa ↻ Actualizar.
- El botón trae primero lo contestado en Hootsuite (15 s como máximo) y luego carga todo una sola vez: WhatsApp, LinkedIn, correo, oportunidades de HubSpot (abiertas y perdidas), hilos recientes y citas. Antes no volvía a leer las oportunidades abiertas.

## Se conserva

- Después de enviar un mensaje o guardar un cambio, la lista se vuelve a leer para mostrarlo.
- Al preparar una base de conocimiento, la ventana revisa cada 30 segundos si terminó (10 minutos como máximo).
- Mi día, Pipeline, LinkedIn y Respuestas correo son páginas aparte: cargan al abrir su pestaña.

## Pendiente

- Al abrir ya no se piden los mensajes contestados en Hootsuite: para verlos hay que usar ↻ Actualizar.

## Siguiente

- Nada obligado. Si el equipo extraña los de Hootsuite al abrir, decidir si esa primera lectura los incluye.
