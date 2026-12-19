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

## Publicación

- **La lista de señales (E-3) ya está publicada.** La sincronización del catálogo, ejecución 209015 de n8n, publicó `comoLlego` en el orden nuevo y con Unclassified.
- **El resto de este commit no está publicado.** Incluye el portal, el tablero, Atracción en Prospección y la ayuda de Unclassified. La cuenta de GitHub ManuelMercadillo tiene permiso de lectura en este repositorio, pero no de escritura (403 al hacer push). Falta que Mike le dé acceso de escritura o que alguien con acceso haga push de este commit.

## Pendiente

- Dar acceso de escritura a ManuelMercadillo (o hacer push desde otra cuenta). Después hay que verificar en vivo, con la clave del tablero, que los dos sitios muestren los mismos números.
- **Efecto de E-2 en las alertas (lo encontró la revisión de los flujos de n8n).** En «GR Dashboard - Datos en Vivo v15», nodo «Procesar Todo», `ADVANCED_STAGES` usa `fase === 'venta'`. Con Atracción en Prospección, sus oportunidades dejan de recibir tres alertas:
  - tarea vencida con monto de 10,000 o más;
  - definir monto;
  - definir fecha de cierre.

  **Resuelto (Mike: «Sí, consérvalas»).** El filtro pasó a `s.prioridad >= 5 && s.prioridad <= 8`, publicado en la versión `cdcfe3cd-598c-4dfb-af13-41900d9db486`. El borrador se comparó carácter por carácter con el código previsto antes de publicar. Con el catálogo actual el resultado es idéntico, y cuando Atracción pase a Prospección conserva las tres alertas.

## Aviso para la línea base

- **Compañía:** GR.
- **Tema:** el portal de WhatsApp usa el Pipeline del tablero, y Atracción cuenta como prospección en el catálogo común.
- **Qué cambia:** cambian la página del portal, la del tablero y la fase de una etapa en el catálogo que leen los flujos de n8n.
- No había acceso a `~/Motor-REA-Base`.

## Publicado y verificado en vivo (18-dic, noche)

- Mike dio acceso de escritura a ManuelMercadillo. Se publicaron los commits 5d83bd7, aea043b y f523e4c en main (`c989bc9..f523e4c`), y GitHub Pages los sirvió en unos 2 minutos.
- **En vivo (`/gr/whatsapp`):**
  - Las pestañas son Conversaciones, **Pipeline**, LinkedIn, Respuestas correo, Correo y Configuración.
  - El filtro Etapa queda: Prospección, Señal, Reply, Contactado, En Conv. y Atracción; luego Ventas, Educación, Propuesta Env., Aprob. Verbal, Contract Sent, Renovación y Sin oportunidad. Prospección (27) = Señal 2 + Contactado 24 + Atracción 1.
  - El filtro Señal queda: Open+3, Interested, Meeting booked, Introduction, Asked to circle back later, Forwarded to the right person, Not the right person, Not interested, Hard no, Out of the office y Unclassified, sin «Reply (todos)».
  - La pestaña Pipeline carga `/?embed=pipeline`: panel `p-pipeline`, sin las pestañas del tablero. Pide la clave del tablero una vez por navegador.
- En `catalogos.json` en vivo, Atracción ya tiene `fase: prospeccion`.
- La ejecución 209302 de «GR — Portal WhatsApp HubSpot», ya con el catálogo nuevo, terminó bien.
- «GR Dashboard - Datos en Vivo v15» todavía no corre con la versión nueva, porque nadie ha abierto el tablero desde que se publicó. Hay que confirmarlo en la siguiente carga.

