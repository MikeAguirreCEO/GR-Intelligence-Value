# Contestar LinkedIn y correo desde Conversaciones (23-dic-2026)

- **Hecho:** `whatsapp.html` tiene caja de respuesta en LinkedIn y correo, con el borrador por aprobar precargado, confirmación antes de enviar y «En cola» en el chat. Usa el webhook `gr-portal-responder`.
- **Comprobado:** en local con envío simulado, en escritorio y teléfono.
- **Revisión de experiencia:** la lista se abre con teclado y conserva el foco; las ventanas retienen el foco y lo devuelven; los avisos duran según su largo y los lee un lector de pantalla; al abrir dice «Cargando las conversaciones…».
- **Pendiente:** un envío real por red, que prueba Manuel.
- **Siguiente:** ajustes según esa prueba. El detalle está en la nota del mismo nombre en Great-Revenue-Marketing.
- Auditoría de la misma noche, corregido: Escape ya no cierra un envío en curso ni permite otro; un homónimo ya no une a dos personas; un número compartido por contactos distintos no une redes; el texto a medio escribir se conserva al unirse una conversación; en WhatsApp no reaparece lo enviado ni sale doble con Enter; si falla la lectura de LinkedIn o correo se avisa y se conserva lo último leído; lo enviado se ve aunque el hilo no cargue; la etapa de la tarjeta es la misma del filtro. En las bandejas responde la opción «Sin dato».
