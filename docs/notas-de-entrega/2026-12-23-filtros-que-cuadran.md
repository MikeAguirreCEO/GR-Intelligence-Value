# Los filtros del portal cuadran (23-dic-2026)

- **Hecho:** en `whatsapp.html` (Conversaciones y Correo) y `linkedin.html` (LinkedIn y Respuestas correo), cada persona o respuesta cae en una sola opción por fila. Todas las filas suman lo mismo.
- **Regla en el código:** `clasificar()` decide la opción de cada persona; `armarFilas()` agrega «Otra» si alguien no encaja. Un filtro nuevo debe pasar por ahí.
- **Comprobado:** en local, con datos reales y sin errores, en escritorio y teléfono.
- **Pendiente:** Mi día y Pipeline son del tablero (`midia.js`, `index.html`) y no se tocaron.
- **Siguiente:** decidir si se aplica la misma presentación al tablero. El detalle está en la nota del mismo nombre en Great-Revenue-Marketing.
