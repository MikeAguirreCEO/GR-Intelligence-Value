# Meeting booked cuenta citas reales de los calendarios (22-dic-2026)

Pedido de Manuel: en el filtro, solo las conversaciones que ya tienen cita real en los calendarios.

## Hecho

- Antes contaba una etiqueta de Amplemarket (cómo contestó la persona) y marcaba 0.
- Ahora lee los calendarios de Mike, Migue, Daniel, Martha y Fer con el webhook `gr-portal-citas` (n8n, `GR — Portal Citas`, `vYfTk4HRBlFq7EGf`). Pide la clave, solo lectura, sin IA ni créditos.
- Cuenta si la persona está invitada con su correo a una cita vigente: hasta 180 días atrás y 90 adelante. No cuentan canceladas, rechazadas por el prospecto, de todo el día ni con más de 15 invitados.
- Etiqueta nueva en cada conversación: «Cita», «Rechazó la cita» o «Tuvo cita», con su fecha.
- Los números de nuestro equipo (conversaciones de prueba) no cuentan.
- Se vuelve a leer al abrir el portal y con Actualizar.

## Pendiente

- Si la persona fue invitada con un correo distinto al de HubSpot o al de la conversación, no se liga.
- Mi día y el Pipeline siguen usando la etiqueta de Amplemarket.

## Siguiente

- Revisar con Manuel las conversaciones que muestra el filtro.
