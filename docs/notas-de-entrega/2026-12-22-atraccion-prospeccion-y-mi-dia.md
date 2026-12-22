# Atracción dentro de Prospección en el Pipeline y filtro Etapa en Mi día (22-dic-2026)

Pedido por Manuel.

## Hecho

- **Causa:** el filtro ya contaba Atracción en Prospección desde el 18-dic, pero el resumen de arriba y las columnas no separaban los grupos y Atracción salía en verde, el color de las etapas de venta.
- **Pipeline (`index.html`):** el resumen agrupa las etapas en Prospección, Ventas y Otras (Renovación), con total y porcentaje. Tocar el nombre del grupo filtra por él. Cada columna dice a qué grupo pertenece.
- **Color:** Atracción pasa de verde a amarillo, como En Conversación (`catalogos.json` y las tarjetas de la pestaña Prospección). El catálogo es común: cambia en todas las páginas que usan ese color.
- **Mi día (`midia.js`):** filtro Etapa con Prospección, Ventas y sus etapas, los mismos grupos y nombres del Pipeline. Se combina con «A cargo de» y «Cómo llegó», y el navegador lo recuerda.
- Los grupos salen de la fase del catálogo (`grGrupoEtapa`), sin listas escritas a mano.
- La tabla «Qué etiqueta rinde más» no cambia con los filtros de Mi día, igual que antes.

## Probado

- En una copia local con 23 oportunidades inventadas: los totales del resumen y del filtro coinciden, los filtros se combinan bien y en celular (375 px) no se desborda.

## Pendiente

- Verlo con los datos reales: el tablero pide su clave y en esta sesión no se tenía.
- El candado de menús sigue en rojo por tres listas anteriores a este cambio.
