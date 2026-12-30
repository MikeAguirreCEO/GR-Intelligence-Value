// Candado de JavaScript (5 nov 2026): revisa que el JavaScript escrito dentro de cada pagina del sitio se pueda leer
// (sin errores de sintaxis). Un error de sintaxis deja la pagina entera sin funcionar: el 5 nov el portal de WhatsApp se
// quedo en «Cargando…» por un `else` fuera de lugar. Corre en cada PR y en cada push a main (candado-menus.yml).
const fs = require('fs');
const path = require('path');
const raiz = path.join(__dirname, '..');
const paginas = [];
(function buscar(dir) {
  for (const n of fs.readdirSync(dir)) {
    if (n.startsWith('.') || n === 'node_modules') continue;
    const p = path.join(dir, n);
    if (fs.statSync(p).isDirectory()) buscar(p);
    else if (n.endsWith('.html')) paginas.push(p);
  }
})(raiz);
const malas = [];
for (const p of paginas) {
  const html = fs.readFileSync(p, 'utf8');
  const re = /<script(\s[^>]*)?>([\s\S]*?)<\/script>/gi;
  let m, i = 0;
  while ((m = re.exec(html))) {
    i++;
    const attrs = m[1] || '';
    if (/\bsrc=/.test(attrs) || /type=["'](application\/(ld\+)?json|text\/template|module)["']/i.test(attrs) || !m[2].trim()) continue;
    try { new Function(m[2]); } catch (e) { malas.push(path.relative(raiz, p) + ' (script ' + i + '): ' + e.message); }
  }
}
if (malas.length) { console.log('Candado de JavaScript: estas paginas tienen errores de sintaxis y no funcionarian:\n' + malas.join('\n')); process.exit(1); }
console.log('Candado de JavaScript: ' + paginas.length + ' paginas sin errores de sintaxis.');

// Candado de relojes (23-dic-2026, Manuel): el portal y el tablero de Great Revenue solo se actualizan con el boton Actualizar.
// Permitido: kbEspera, que tras tocar «Preparar» pregunta si el documento ya esta listo, con limite de intentos.
const PORTAL = ['whatsapp.html', 'linkedin.html', 'index.html', 'midia.js'];
const RELOJ = [/setInterval\s*\(/, /http-equiv=["']?refresh/i, /visibilitychange/, /addEventListener\(\s*["'](focus|online|pageshow)["']/, /window\.on(focus|online|pageshow)\s*=/, /new\s+(EventSource|WebSocket)\b/,
  /setTimeout\(\s*(function\s*\(\)\s*\{\s*|\(\)\s*=>\s*\{?\s*)?(cargar|cargarOtros|cargarOpor|cargarRecientes|actualizar|loadData|revisar)\b/];
const relojes = [];
for (const f of PORTAL) fs.readFileSync(path.join(raiz, f), 'utf8').split('\n').forEach((l, i) => {
  if (/^\s*(\/\/|\*)/.test(l) || /kbEspera = setInterval\(/.test(l)) return;
  if (RELOJ.some(r => r.test(l))) relojes.push(f + ':' + (i + 1) + ': ' + l.trim().slice(0, 120));
});
if (relojes.length) { console.log('Candado de relojes: el portal solo se actualiza con el boton Actualizar. Quita esto:\n' + relojes.join('\n')); process.exit(1); }
// 29-dic-2026 (Manuel): ninguna pagina del sitio se actualiza sola. Fuera del portal se revisan los relojes que se repiten y las recargas;
// la lectura unica despues de guardar algo si se permite. Permitidos: la espera de «Preparar» en Conocimiento y el cronometro de Scania (no lee datos).
const PERMITIDO = [/espera = setInterval\(/, /E\.reloj=setInterval\(pintarCronometro/];
const SOLOS = RELOJ.slice(0, -1), otros = [];
(function buscarOtros(dir) {
  for (const n of fs.readdirSync(dir)) {
    if (n.startsWith('.') || n === 'node_modules' || n === 'scripts' || n === 'docs') continue;
    const p = path.join(dir, n), rel = path.relative(raiz, p);
    if (fs.statSync(p).isDirectory()) { buscarOtros(p); continue; }
    if (!/\.(html|js)$/.test(n) || PORTAL.includes(rel)) continue;
    fs.readFileSync(p, 'utf8').split('\n').forEach((l, i) => {
      if (/^\s*(\/\/|\*)/.test(l) || PERMITIDO.some(r => r.test(l))) return;
      if (SOLOS.some(r => r.test(l))) otros.push(rel + ':' + (i + 1) + ': ' + l.trim().slice(0, 120));
    });
  }
})(raiz);
if (otros.length) { console.log('Candado de relojes: ninguna pagina se actualiza sola. Quita esto:\n' + otros.join('\n')); process.exit(1); }
console.log('Candado de relojes: ninguna pagina del sitio se actualiza sola.');
