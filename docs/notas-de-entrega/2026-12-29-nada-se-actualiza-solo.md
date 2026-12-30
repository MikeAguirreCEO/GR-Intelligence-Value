# Nada se actualiza solo: revisión de todo el sitio (29-dic-2026, Manuel)

## Hecho
- Revisadas todas las páginas: ninguna tiene relojes de datos, recarga automática ni lectura al volver a la pestaña.
- `scripts/candado_js.js` ahora revisa todas las páginas, no solo el portal y el tablero. Permitidos: la espera de «Preparar» y el cronómetro de Scania, que no lee datos.
- Espera de «Preparar» un documento: máximo 5 minutos en `whatsapp.html` (antes 10) y 8 en `conocimiento.html` (antes 25). Al terminar avisa; antes se quedaba callada.
- `whatsapp.html`: un segundo clic en «Ver cómo quedaría la base» ya no lanza otra corrida mientras una se prepara. Probado con respuestas simuladas.

## Pendiente
- Ver estos cambios con sesión iniciada.

## Siguiente paso
Seguir con las mejoras del portal que pida Manuel.
