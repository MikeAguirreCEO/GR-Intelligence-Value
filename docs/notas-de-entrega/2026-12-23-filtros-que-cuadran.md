# Los filtros del portal cuadran (23-dic-2026)

- **Hecho:** en `whatsapp.html` (Conversaciones y Correo) y `linkedin.html` (LinkedIn y Respuestas correo), cada persona o respuesta cae en una sola opción por fila. Todas las filas suman lo mismo.
- **Regla en el código:** `clasificar()` decide la opción de cada persona; `armarFilas()` agrega «Otra» si alguien no encaja. Un filtro nuevo debe pasar por ahí.
- **Comprobado:** en local, con datos reales y sin errores, en escritorio y teléfono.
- **Tablero (Pipeline y Mi día):** misma presentación, en `index.html` (`grEtapaChips`, `grGrupoChips`, `grSuma`) y `midia.js` (`grLlegoChips`). Probado con 400 oportunidades inventadas.
- **Candado de menús:** ya pasa; dos reglas de negocio de `midia.js` llevan su comentario.
- **Pendiente:** revisar Pipeline y Mi día con los datos reales. Pendientes, Alertas y Prospección del tablero no se tocaron.
- **Siguiente:** que Manuel lo revise. El detalle está en la nota del mismo nombre en Great-Revenue-Marketing.
