# 2026-12-11 · Motivo de pérdida en texto libre (GR)

## Hecho
- Ventana de la oportunidad del tablero GR: al elegir Perdida aparece «¿Por qué se perdió?» (texto, obligatorio, mínimo 15 caracteres) en lugar de la lista.
- Manda `motivo_texto` a gr-deal; el proceso GR — Editar Deal (zQk78m1WLRgSnwLZ, versión 510fa71e) lo guarda en `closed_lost_reason` de HubSpot.
- La lista `gr_motivo_perdida` se queda para la pérdida automática de Open+3 y el proceso sigue aceptándola.
- Prueba del proceso en producción con oportunidad inexistente: sin motivo y motivo corto se rechazan; texto válido llega a HubSpot.

## Pendiente
- Ver la primera pérdida real escrita en HubSpot (no se probó con una oportunidad real).
- El tablero aún no muestra el texto guardado; se ve en HubSpot.

## Siguiente
- Decisión de Mike en GR_Reglas_Vigentes_vB (Q19).
