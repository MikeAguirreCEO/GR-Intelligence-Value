# GR Intelligence Value — sitio intelligence.greatrevenue.com

Páginas que sirve GitHub Pages desde `main` en **https://intelligence.greatrevenue.com** (archivo `CNAME`).
Las reglas de trabajo están en `CLAUDE.md`; las notas de entrega, en `docs/notas-de-entrega/`.

## Regla de una sola copia (C9, 15-dic-2026)

Cada página vive **una sola vez** en la raíz. Las rutas por compañía (`/<clave>/<pagina>`) son páginas cortas
que cargan la de la raíz sin cambiar la dirección, o las resuelve `ruta.js` (lo carga `404.html`).
Un cambio a una página se hace y se publica **solo en el archivo de la raíz**.

| Ruta | Archivo que se edita | Quién la usa |
| --- | --- | --- |
| `/<clave>/portal` | `compania.html` | Portal de configuración de cada compañía |
| `/<clave>/tablero` | `<clave>.html` (`gr.html`, `itera.html`, `konnen.html`) | Tablero del pipeline (lleva `?t=`) |
| `/<clave>/marca` | `marca.html` | Documento de marca |
| `/<clave>/conectar` | `conectar.html` + `conectar.js` | Alta de cuentas (Google, Zoho, Amplemarket) |
| `/<clave>/whatsapp` | `whatsapp.html` | Portal de conversaciones de WhatsApp (hoy GR; lleva `?k=`) |
| `/<clave>/conocimiento` | `conocimiento.html` | Base de conocimiento por línea (hoy GR) |
| `/<clave>/minuta` | `minuta.html` | Revisión de la minuta post-reunión (hoy Itera; lleva `?k=`) |
| `/<clave>/responder` | `responder.html` | Responder a un prospecto desde el aviso (hoy Itera) |
| `/<clave>/icp-aws`, `/<clave>/objetivo-aws` | `icp-aws.html`, `objetivo-aws.html` | ICP y lista objetivo de AWS (hoy Itera) |
| `/gr/alta`, `/gr/motor` | `alta.html`, `motor_funciones.js`, `motor_pedidos.js` | Motor de alta |
| `/icp/` | `icp/index.html` + `icp/ciclo.json` | ICP por producto |
| `/consumo/` | `consumo/index.html` | Semáforo de consumo |
| `/privacidad` | `privacidad.html` | Aviso de privacidad (lo revisa Meta; sí se indexa) |

## Datos que leen los procesos (rutas públicas: son contrato, no se mueven)

| Archivo | Quién lo escribe | Quién lo lee |
| --- | --- | --- |
| `catalogos.json` | n8n «GR — Catálogo único: Configuración a catalogos.json» | Tablero, portales y 14 procesos activos de n8n de GR, por `https://intelligence.greatrevenue.com/catalogos.json` |
| `catalogos_stil.json` | — | Procesos de STIL (hoy apagados) |
| `industrias.json` | — | ICP Tablero API y Catálogo Amplemarket (n8n) |
| `tipos_correo.json`, `correo_estilos.js` | `Motor-REA-Itera/scripts/generar_tipos_correo.py` | Portal y motor de correo |

## Cómo se publica

- Directo a `main` (sin rama ni PR). GitHub Pages tarda de 1 a 10 minutos y sirve con caché de 10 minutos.
- Después de publicar, se abre la ruta en vivo y se comprueba contra el sitio, no contra el archivo.
- Ninguna página de equipo lleva datos de clientes ni llaves: el repositorio y el sitio son públicos.
- Las páginas de equipo llevan `<meta name="robots" content="noindex">`.
