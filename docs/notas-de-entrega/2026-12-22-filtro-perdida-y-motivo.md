# Filtro Perdida y explicación del cierre en Conversaciones (22-dic-2026)

Pedido de Manuel: agregar la etapa Perdida al filtro de Conversaciones de `/gr/whatsapp`, explicar qué es «Sin oportunidad» y
decir qué pasó con cada conversación perdida.

## Causa

El portal solo leía las oportunidades abiertas. Una conversación con su oportunidad perdida salía como «Sin oportunidad»: 135 de 393.

## Qué se hizo

- n8n, `GR — Portal WhatsApp HubSpot` (`GHvHZCQ9JeIKCdVe`): `gr-portal-oportunidades` acepta `perdidas: true` y entrega las
  perdidas (200 por página, con `after`), su motivo, la fecha de cierre y las etapas por las que pasó. Sin ese dato responde lo
  mismo que antes (comparado). Solo lee HubSpot.
- `whatsapp.html`: filtro Etapa > Perdida, etiqueta gris «Perdida» en la lista y bloque «Perdida el … · …» arriba del chat.
- Si la persona tiene una oportunidad abierta, manda la abierta; si no, la perdida más reciente.
- «Sin oportunidad» ahora es solo quien no está en ninguna abierta ni perdida.
- La explicación sale de reglas fijas, sin IA: motivo guardado en HubSpot, último mensaje de la persona, si le contestamos,
  entregas y lecturas de WhatsApp, y recorrido de etapas. Si nadie escribió el motivo dice «Falta el motivo».
- Avisos «Revisar»: escribió después de cerrada, su último mensaje quedó sin respuesta, o consta la entrega de menos de 3 WhatsApp.

## Lo que salió al revisar las 135

- 41 «No contestó» (las cerró el sistema), 11 «Dijo que no», 37 con motivo escrito, 1 con motivo de la lista y 45 sin motivo.
- 27 llevan al menos un aviso «Revisar». En 7 cerradas como «no contestó» no consta la entrega de los 3 WhatsApp.

## Pendiente

- Manuel debe decir si las justificaciones le hacen sentido.
- Los 45 cierres sin motivo siguen así en HubSpot; no se escribió nada allá.
- El flujo de toques (`exJBvMc2sUURDps8`) no se cambió: sigue cerrando al día hábil 10 aunque no conste la entrega de los 3.
- Las ganadas no se leen: un cliente ganado sin otra oportunidad sale en «Sin oportunidad».

## Aviso para la línea base

El portal de Great Revenue ya distingue Perdida de Sin oportunidad y explica el cierre. Para qué: revisar si el cierre se justifica.
