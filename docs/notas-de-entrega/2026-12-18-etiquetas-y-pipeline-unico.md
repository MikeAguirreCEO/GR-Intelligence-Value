# Etiquetas del portal de WhatsApp y un solo Pipeline (18-dic-2026)

Aprobado por Mike en la revisión con casillas «GR_Propuesta_Etiquetas_y_Pipeline_vA_2026-12-18» (Drive de Manuel): E-1, E-2, E-3, P-1 y P-3 en «Adelante». En P-2 escribió: «Todo lo que está en el Pipeline del tablero lo quiero en ambos pipelines, del otro no quiero nada».

## Hecho

- **E-1 · `whatsapp.html`, filtro «Etapa» de Conversaciones.**
  - Ya no se oculta Reply.
  - Las etapas salen en el orden del catálogo: Señal, Reply, Contactado, En Conversación y Atracción. Después van las de venta.
  - El letrero de «Ventas» ahora dice «De Educación en adelante».
- **E-2 · `catalogos.json`.** Atracción (`appointmentscheduled`) pasa de `fase: venta` a `fase: prospeccion`.
  - Efecto: el grupo Prospección incluye Atracción en el tablero y en el portal, y el grupo Ventas empieza en Educación.
  - Se ajustaron los letreros del tablero (`index.html`): filtro de etapa, ayuda común, Pendientes, Alertas y Prospección.
  - «Cita realizada» no cambia, porque ya excluía Atracción.
  - Antes del cambio, el portal mostraba Atracción con 7 oportunidades por $226K. Esas 7 pasan de Ventas (62 a 55) a Prospección (86 a 93).
- **E-3 · señales.**
  - La lista `como_llego` se cambió en su origen, la fila `oportunidad_campos` de Configuración (tabla ITERA_configuracion, tenant GR). Lo hizo un flujo temporal, `oMT1tBwrP2RvtdAc`, que ya está archivado.
  - Orden nuevo: Interested, Meeting booked, Introduction, Asked to circle back later, Forwarded to the right person, Not the right person, Not interested, Hard no, Out of the office y Unclassified.
  - Se agregó la ayuda de Unclassified en `catalogos.json`.
  - Luego se corrió la sincronización del catálogo (`gr-catalogo-sincronizar`).
  - En el portal se quitó «Reply (todos)» del filtro Señal.
  - Unclassified saldrá en cero hasta que se construya R-2.
- **P-1 y P-2 · Pipeline único.**
  - La pestaña «Oportunidades» del portal de WhatsApp ahora se llama **Pipeline**. Carga el Pipeline del tablero en un marco (`/?embed=pipeline`): misma página, mismos datos (GR Dashboard - Datos en Vivo v15), mismos filtros y misma ficha.
  - Se quitó el pipeline propio del portal: tarjetas, filtros, celular editable y envío de Open+3 en lote.
  - Las oportunidades del flujo «GR — Portal WhatsApp HubSpot» se siguen leyendo, pero solo para ligar cada conversación con su oportunidad.
  - **Tablero (`index.html`):**
    - Modo incrustado `?embed=<pestaña>`: oculta las pestañas y el pie.
    - `?tab=<pestaña>` abre cualquier pestaña. Antes la liga `?tab=pipeline` caía en Recap.
  - La clave del tablero se pide una vez por navegador, la misma de `/gr/tablero`.
- **Q1 (35 contra 33 en Educación):** eran dos consultas distintas a HubSpot. Con un solo Pipeline los dos sitios muestran lo mismo.
- **Pruebas en una copia local:**
  - `?embed=pipeline` deja activa solo la pestaña Pipeline y oculta el menú.
  - `?tab=pipeline` abre Pipeline.
  - El portal muestra el marco del tablero en la pestaña Pipeline.
  - Los scripts de las dos páginas pasan `node --check`.
  - `scripts/candado_menus.js` sale sin hallazgos.

## Pendiente

- Verificar en vivo después de publicar, con la clave del tablero: los mismos números en los dos sitios.

## Aviso para la línea base

- **Compañía:** GR.
- **Tema:** el portal de WhatsApp usa el Pipeline del tablero, y Atracción cuenta como prospección en el catálogo común.
- **Qué cambia:** cambian la página del portal, la del tablero y la fase de una etapa en el catálogo que leen los flujos de n8n.
- No había acceso a `~/Motor-REA-Base`.
