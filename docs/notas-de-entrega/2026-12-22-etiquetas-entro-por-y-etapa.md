# Conversaciones: etiquetas «Etapa» y «Entró por» (22-dic-2026)

Pedido de Manuel: además del origen, una etiqueta que diga dónde va cada persona en el proceso y que cambie conforme avance.

## Hecho

- `whatsapp.html`: WhatsApp, correo y LinkedIn muestran «Etapa» (la de HubSpot, cambia) y «Entró por» (Open+3 o Reply, no cambia), en la lista y dentro del chat.
- No se llama «Origen» porque ya hay un filtro con ese nombre (secuencia, DUO, referido).
- Las conversaciones que se leen directo de Amplemarket se ligan a su oportunidad por nombre completo, solo si hay una sola con ese nombre.
- «Sigue por correo» y «Sigue por LinkedIn» se ocultan cuando la oportunidad ya pasó de Contactado.
- `catalogos.json`: nombre para los estados que salían en código (`correo_activo`, `linkedin_activo`, `correo_respondio`, `no_interesa`, `referido`).
- El avance automático de la etapa vive en n8n: ver `2026-12-22-avance-de-etapa.md` en Great-Revenue-Marketing.

## Pendiente

- El candado de menús sigue en rojo por 3 listas anteriores (`midia.js` 2, `whatsapp.html` 1).

## Siguiente

- Actualizar la lista desde el portal muestra la etapa del momento; revisar unos días que coincida con HubSpot.
