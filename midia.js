/* Mi día y Cómo llegó (20-dic-2026, Mike).
   Lee lo que el tablero ya trae de cada oportunidad: Cómo llegó (gr_como_llego), Tipo de señal (gr_tipo_senal),
   Tipo de interés (gr_tipo_interes), Fecha de retomar, citas, semáforo y tareas de todo el equipo.
   Sin procesos nuevos, sin IA y sin refresco automático: se calcula en el navegador con la carga del botón Actualizar.
   Reglas de Mike:
   - Todos ven todo; los filtros son para todos.
   - La prospección la atiende Martha aunque la señal llegue a otro buzón o a otro responsable:
     en las fases de prospección «quién atiende» es Martha; en las de venta, el responsable.
   - Orden del día aprobado: 1 dinero de hoy, 2 Interested y Meeting booked, 3 Forwarded e Introduction,
     4 Circle back que toca retomar, 5 Open+3 maduro o reapertura, 6 Open+3 en curso, 7 lo demás que vence. */

var GR_PROSP_QUIEN = 'Martha';

// ---- Cómo llegó: una sola clasificación para filtros, Mi día y rendimiento ----
var GR_LLEGO_OPC = [
  ['interested', 'Interested'],
  ['meeting_booked', 'Meeting booked'],
  ['forwarded', 'Forwarded'],
  ['introduction', 'Introduction'],
  ['circle_back', 'Circle back'],
  ['open3:interes_maduro', 'Open+3 maduro'],
  ['open3:reapertura', 'Open+3 reapertura'],
  ['open3:interes_en_curso', 'Open+3 en curso'],
  ['open3:sin', 'Open+3 sin tipo de interés'],
  ['duo', 'Señal DUO'],
  ['reply_sin', 'Respuesta sin etiqueta'],
  ['otra', 'Otra etiqueta'],
  ['antes', 'Sin señal (cliente, referido, evento o anterior al motor)']
];
var GR_LLEGO_AYUDA = {
  interested: 'Contestó que le interesa. Nace en ReplyHS con tarea al siguiente día hábil.',
  meeting_booked: 'Agendó reunión. Nace en Atracción con tarea al siguiente día hábil.',
  forwarded: 'Nos pasó con la persona correcta. Nace en ReplyHS.',
  introduction: 'Nos presentó a otra persona. Nace en ReplyHS.',
  circle_back: 'Pidió que lo busquemos después. Queda aparcada hasta su fecha de retomar.',
  'open3:interes_maduro': 'Abrió 3 o más veces y su interés ya maduró.',
  'open3:reapertura': 'Volvió a abrir después de un tiempo.',
  'open3:interes_en_curso': 'Abrió 3 o más veces; los toques automáticos siguen.',
  'open3:sin': 'Open+3 sin tipo de interés en HubSpot.',
  duo: 'Señal de DUO de Amplemarket (publicación, ascenso u otra).',
  reply_sin: 'Vino de una respuesta, pero la oportunidad no tiene etiqueta guardada.',
  otra: 'Etiqueta que no crea oportunidad (fuera de oficina u otra).',
  antes: 'No vino de una señal de prospección: clientes, renovaciones, referidos, eventos o anteriores al motor.'
};
function grLlegoDe(d) {
  var c = (d && d.campos) || {}, ts = String(c.gr_tipo_senal || ''), cl = String(c.gr_como_llego || ''), og = String(c.gr_origen || '');
  if (ts === 'open3') return 'open3:' + (['interes_maduro', 'reapertura', 'interes_en_curso'].indexOf(c.gr_tipo_interes) >= 0 ? c.gr_tipo_interes : 'sin'); // candado-menus: regla
  var m = { interested: 'interested', meeting_booked: 'meeting_booked', forwarded_to_the_right_person: 'forwarded', introduction: 'introduction', asked_to_circle_back_later: 'circle_back' }; // candado-menus: regla
  if (cl) return m[cl] || 'otra';
  if (ts === 'reply') return 'reply_sin';   // 23-dic: quien contestó cuenta en ReplyAM, aunque la campaña fuera de DUO
  if (og === 'senal') return 'duo';
  if (og === 'respuesta') return 'reply_sin';
  return 'antes';
}
function grLlegoLabel(k) {
  for (var i = 0; i < GR_LLEGO_OPC.length; i++) if (GR_LLEGO_OPC[i][0] === k) return GR_LLEGO_OPC[i][1];
  return k;
}
function grLlegoCorto(k) { return k === 'antes' ? 'Sin señal' : grLlegoLabel(k); }
function grLlegoPasa(d, v) {
  if (!v || v === 'ALL') return true;
  var k = grLlegoDe(d);
  if (v === 'open3') return k.indexOf('open3:') === 0;
  if (v === 'senales') return k !== 'antes';
  if (v === 'reply') return ['antes', 'duo'].indexOf(k) < 0 && k.indexOf('open3:') !== 0;
  return k === v;
}
// Opciones de «Cómo llegó» para Pipeline y Mi día (23-dic-2026, Manuel): «Todas las señales», «ReplyAM» y «Open+3» son totales y traen sus partes debajo.
function grLlegoChips(cuenta, chip, actual) {
  var n = function (v) { return cuenta(function (d) { return grLlegoPasa(d, v); }); }, grupos = { reply: '', open3: '', duo: '' };
  GR_LLEGO_OPC.forEach(function (o) {
    if (o[0] === 'antes') return;
    var c = n(o[0]); if (c || actual === o[0]) grupos[o[0] === 'duo' ? 'duo' : o[0].indexOf('open3:') === 0 ? 'open3' : 'reply'] += chip(o[0], grLlegoCorto(o[0]), c, GR_LLEGO_AYUDA[o[0]]);
  });
  var partes = grGrupoChips(chip('reply', etqSenal('reply', 'ReplyAM'), n('reply'), 'Contestó una campaña de Amplemarket: total de las etiquetas que trae debajo.'), grupos.reply)
    + (grupos.open3 || actual === 'open3' ? grGrupoChips(chip('open3', 'Open+3', n('open3'), 'Total de los tipos de Open+3 que trae debajo.'), grupos.open3) : '') + grupos.duo;
  return chip('ALL', 'Todas', n('ALL'), 'Todas, vengan o no de una señal.') + grGrupoChips(chip('senales', 'Todas las señales', n('senales'), 'Total de las señales que trae debajo.'), partes, '#7D2AE4') + chip('antes', grLlegoCorto('antes'), n('antes'), GR_LLEGO_AYUDA.antes);
}
// Fila de filtro para el Pipeline (la llama grPipeFiltrosHTML con sus propias funciones de chip y conteo).
function grLlegoFila(cuenta, chip, fila) {
  var f = FILT.pipeline;
  return fila('Cómo llegó', 'pipeline.f.llego', grLlegoChips(function (p) { return cuenta('llego', p); }, function (v, l, n, a) { return chip('llego', v, l, n, grAyAttr(a)); }, f.llego), 'llego', f.llego && f.llego !== 'ALL');
}

// ---- Quién atiende ----
function grMdEsProsp(d) { return GR_ETAPAS_PROSP_().indexOf(String(d.stage)) >= 0; }
function grMdQuien(d) { if (grMdEsProsp(d)) return GR_PROSP_QUIEN; return grRespDe(d) || 'Sin responsable'; }

// ---- Tareas pendientes por oportunidad (de todo el equipo) ----
function grMdTareasIdx() {
  var g = (DATA && DATA.generadoEn) || '';
  if (window.__grMdTIdx && window.__grMdTIdxG === g) return window.__grMdTIdx;
  var idx = {}, por = (TASKS && TASKS.tareas) || {};
  Object.keys(por).forEach(function (p) {
    (por[p] || []).forEach(function (t) {
      if (t.isInternal) return;
      (t.matchedDealIds || []).forEach(function (id) { (idx[String(id)] = idx[String(id)] || []).push(t); });
    });
  });
  Object.keys(idx).forEach(function (k) { idx[k].sort(function (a, b) { return String(a.date || '9').localeCompare(String(b.date || '9')); }); });
  window.__grMdTIdx = idx; window.__grMdTIdxG = g; return idx;
}
function grMdHoy() { var n = new Date(); return n.getFullYear() + '-' + String(n.getMonth() + 1).padStart(2, '0') + '-' + String(n.getDate()).padStart(2, '0'); }
// Fechas de HubSpot: llegan como texto ISO o como número (segundos o milisegundos). Se vuelven día local AAAA-MM-DD.
function grMdDia(v) {
  var x = String(v == null ? '' : v).trim(); if (!x) return '';
  if (/^\d{9,13}$/.test(x)) { var n = Number(x); if (n < 1e11) n *= 1000; var dt = new Date(n); if (isNaN(dt)) return ''; return dt.getUTCFullYear() + '-' + String(dt.getUTCMonth() + 1).padStart(2, '0') + '-' + String(dt.getUTCDate()).padStart(2, '0'); }
  return x.slice(0, 10);
}
function grMdDias(a, b) { var x = new Date(a + 'T12:00:00'), y = new Date(b + 'T12:00:00'); return Math.round((y - x) / 86400000); }

// ---- Los 7 grupos del día ----
var GR_MD_GRUPOS = [
  { k: 'dinero', t: 'Se juega dinero hoy', s: 'Reunión hoy, o propuesta y aprobación que cierran en 7 días o ya vencieron.' },
  { k: 'interes', t: 'Interested y Meeting booked', s: 'Levantaron la mano: cada día de espera los enfría.' },
  { k: 'referido', t: 'Forwarded e Introduction', s: 'Hay una persona nueva a quien escribir, con recomendación.' },
  { k: 'retomar', t: 'Circle back que toca retomar', s: 'Pidieron que los buscáramos en esta fecha.' },
  { k: 'o3fuerte', t: 'Open+3 maduro o reapertura', s: 'Interés sin respuesta en una cuenta que vale la pena.' },
  { k: 'o3curso', t: 'Open+3 en curso', s: 'Señal más débil; los toques automáticos siguen.' },
  { k: 'resto', t: 'Lo demás que vence hoy', s: 'Clientes, renovaciones, referidos y otras con tarea vencida o de hoy.' }
];
function grMdItem(d, hoy, tIdx) {
  var ts = tIdx[String(d.id)] || [], t = ts[0] || null, k = grLlegoDe(d), st = String(d.stage);
  var tdia = t ? grMdDia(t.date) : '', vence = !!(tdia && tdia <= hoy);
  var rojo = d.semaforo === 'rojo';
  var pendiente = vence || rojo;
  var citaHoy = grCitasDe(d).some(function (c) { return c.estado === 'agendada' && c.dia === hoy; });
  var cierre = grMdDia(d.closedate);
  var cierraYa = ['presentationscheduled', 'decisionmakerboughtin', 'contractsent'].indexOf(st) >= 0 && cierre && grMdDias(hoy, cierre) <= 7; // candado-menus: regla
  var retomar = grMdDia(d.fechaRetomar || (d.campos || {}).gr_fecha_retomar || '');
  var g = null;
  if (citaHoy || cierraYa) g = 'dinero';
  else if (k === 'interested' || k === 'meeting_booked') g = (pendiente || !t) ? 'interes' : null;
  else if (k === 'forwarded' || k === 'introduction') g = (pendiente || !t) ? 'referido' : null;
  else if (k === 'circle_back') g = ((retomar && retomar <= hoy) || (d.semaforo !== 'aparcada' && pendiente)) ? 'retomar' : null;
  else if (k === 'open3:interes_maduro' || k === 'open3:reapertura') g = pendiente ? 'o3fuerte' : null;
  else if (k.indexOf('open3:') === 0) g = pendiente ? 'o3curso' : null;
  else g = pendiente ? 'resto' : null;
  if (!g) return null;
  var motivo = citaHoy ? 'Reunión hoy' : cierraYa ? (grMdDias(hoy, cierre) < 0 ? 'Cierre vencido el ' + fmtFecha(cierre) : 'Cierra el ' + fmtFecha(cierre))
    : (g === 'retomar' && retomar) ? 'Retomar desde el ' + fmtFecha(retomar)
    : !t ? 'Sin tarea: créale su siguiente paso'
    : vence ? (tdia === hoy ? 'Tarea de hoy' : 'Tarea vencida hace ' + grMdDias(tdia, hoy) + (grMdDias(tdia, hoy) === 1 ? ' día' : ' días'))
    : 'Fuera del plazo de su fase';
  return { d: d, g: g, k: k, t: t, motivo: motivo, quien: grMdQuien(d), urg: (citaHoy || cierraYa || (t && vence)) ? 0 : 1 };
}
function grMdItems() {
  var hoy = grMdHoy(), tIdx = grMdTareasIdx();
  return ((DATA && DATA.deals) || []).filter(function (d) { return d.stage !== 'closedwon' && !esStagePerdida(d.stage) && !grEsInterna(d); })
    .map(function (d) { return grMdItem(d, hoy, tIdx); }).filter(Boolean);
}

FILT.midia = { etapa: 'ALL', quien: 'Todos', llego: 'ALL' };
try { var _fm = JSON.parse(localStorage.getItem('gr_filt_midia_v1') || 'null'); if (_fm && typeof _fm === 'object') { if (_fm.etapa) FILT.midia.etapa = _fm.etapa === 'Reply' ? 'ReplyHS' : _fm.etapa; if (_fm.quien) FILT.midia.quien = _fm.quien; if (_fm.llego) FILT.midia.llego = _fm.llego; } } catch (e) {}
document.addEventListener('click', function (ev) {
  var b = ev.target.closest ? ev.target.closest('[data-md]') : null; if (!b) return;
  FILT.midia[b.getAttribute('data-md')] = b.getAttribute('data-v');
  try { localStorage.setItem('gr_filt_midia_v1', JSON.stringify(FILT.midia)); } catch (e) {}
  renderMiDia();
});

function grMdChip(k, v, label, n, title) {
  var on = String(FILT.midia[k]) === String(v);
  return '<button class="chip md-chip' + (on ? ' active' : '') + '" data-md="' + k + '" data-v="' + grEsc(v) + '"' + grAyAttr(title || '') + ' aria-pressed="' + on + '">' + grEsc(label) + (n === null || n === undefined ? '' : ' ' + n) + '</button>';
}
function grMdSem(d) {
  var c = ({ rojo: '#DB0540', amarillo: '#FFCD00', verde: '#62D175', gris: '#9CA3AF', aparcada: '#7C93B8' })[d.semaforo] || '#9CA3AF';
  var t = ({ rojo: 'Fuera de plazo', amarillo: 'Por vencer', verde: 'En plazo', gris: 'Sin fecha', aparcada: 'Aparcada' })[d.semaforo] || 'Sin dato';
  return '<span class="md-sem"><span style="background:' + c + '"></span>' + t + '</span>';
}
function grMdUrlHs(d) { var u = String(((pipeCfg() || {}).urlOportunidad) || ''); return u ? (u.indexOf('{id}') >= 0 ? u.replace('{id}', d.id) : u + d.id) : ''; }
function grMdFila(it) {
  var d = it.d, c = d.contacto || {}, url = grMdUrlHs(d);
  return '<div class="md-row' + (it.urg === 0 ? ' md-urg' : '') + '">'
    + '<div class="md-main"><div class="md-name">' + grEsc(d.cliente || d.name) + '</div>'
    + '<div class="md-sub">' + (c.nombre ? grEsc(c.nombre) + (c.puesto ? ' · ' + grEsc(c.puesto) : '') : grEsc(d.name)) + '</div>'
    + '<div class="md-tags"><span class="md-tag md-tag-l" title="' + grEsc(GR_LLEGO_AYUDA[it.k] || '') + '">' + grEsc(grLlegoCorto(it.k)) + '</span>'
    + '<span class="md-tag">' + grEsc(grStageLabel(d)) + '</span>' + grMdSem(d)
    + '<span class="md-tag md-tag-q" title="A cargo de">' + grEsc(it.quien) + '</span>'
    + (d.amount ? '<span class="md-tag">' + fmtK(d.amount) + '</span>' : '') + '</div>'
    + '<div class="md-why">' + grEsc(it.motivo) + (it.t && it.t.title ? ' · ' + grEsc(String(it.t.title).slice(0, 90)) : '') + '</div></div>'
    + '<div class="md-acc"><button class="md-btn-p" onclick="abrirEditarDealGR(\'' + d.id + '\')">Abrir</button>'
    + (url ? '<a class="md-btn-s" href="' + grEsc(url) + '" target="_blank" rel="noopener">HubSpot ↗</a>' : '') + '</div></div>';
}

function renderMiDia() {
  var box = document.getElementById('p-midia'); if (!box) return;
  var todos = grMdItems(), f = FILT.midia;
  var pasaQ = function (it) { return f.quien === 'Todos' || it.quien === f.quien; };
  var pasaL = function (it) { return grLlegoPasa(it.d, f.llego); };
  // 22-dic-2026 (Manuel): Etapa agrupada en Prospección y Ventas, igual que en el Pipeline (mismos grupos y nombres).
  var esEtapa = function (it, v) { return v === 'ALL' || (v.indexOf('G:') === 0 ? grGrupoEtapa(it.d.stage) === v : grStageLabel(it.d) === v); };
  var pasaE = function (it) { return esEtapa(it, f.etapa); };
  var vis = todos.filter(function (it) { return pasaE(it) && pasaQ(it) && pasaL(it); });
  var de = function (a, b) { var l = todos.filter(function (it) { return a(it) && b(it); }); return function (p) { return l.filter(function (it) { return p(it.d); }).length; }; };
  var cE = de(pasaQ, pasaL), cQ = de(pasaE, pasaL), cL = de(pasaE, pasaQ), si = function () { return true; };
  var es = grEtapaChips(todos.map(function (it) { return it.d; }), cE, function (v, l, n) { return grMdChip('etapa', v, l, n, v === 'ALL' ? 'Todo lo que toca atender hoy, de prospección y de ventas.' : catAyuda('stage', v) || grAyudaOpcion('stage', v)); }, f.etapa);
  var hoyTxt = new Date().toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' });
  // Quién atiende: Martha primero (toda la prospección), luego el equipo del portal.
  var nombres = {}; nombres[GR_PROSP_QUIEN] = 1; (((pipeCfg() || {}).equipo) || []).forEach(function (p) { if (p && p.nombre) nombres[p.nombre] = 1; }); todos.forEach(function (it) { nombres[it.quien] = 1; });
  var qs = grMdChip('quien', 'Todos', 'Todo el equipo', todos.filter(function (it) { return pasaE(it) && pasaL(it); }).length);
  Object.keys(nombres).sort(function (a, b) { return a === GR_PROSP_QUIEN ? -1 : b === GR_PROSP_QUIEN ? 1 : a.localeCompare(b); }).forEach(function (n) {
    var k = todos.filter(function (it) { return it.quien === n && pasaE(it) && pasaL(it); }).length;
    if (k || f.quien === n) qs += grMdChip('quien', n, n === GR_PROSP_QUIEN ? n + ' (prospección)' : n, k);
  });
  var ls = grLlegoChips(cL, function (v, l, n, a) { return grMdChip('llego', v, l, n, a); }, f.llego);
  var urg = vis.filter(function (it) { return it.urg === 0; }).length;
  var h = '<div class="section md-wrap">'
    + '<div class="md-head"><div><div class="md-h1">Mi día</div><div class="md-h2">' + grEsc(hoyTxt.charAt(0).toUpperCase() + hoyTxt.slice(1)) + ' · ' + vis.length + (vis.length === 1 ? ' oportunidad por atender' : ' oportunidades por atender') + (urg ? ' · ' + urg + ' vencen hoy o antes' : '') + '</div></div>'
    + '<div class="md-h3">De arriba hacia abajo: lo primero es lo que más dinero arriesga. La prospección la atiende ' + GR_PROSP_QUIEN + ', aunque la señal haya llegado a otro buzón; la venta, su responsable.</div></div>'
    + '<div class="md-filt"><span class="md-fl">Etapa</span>' + es + grSuma(f.etapa !== 'ALL', vis.length, cE(si)) + '</div>'
    + '<div class="md-filt"><span class="md-fl">A cargo de</span>' + qs + grSuma(f.quien !== 'Todos', vis.length, cQ(si)) + '</div>'
    + '<div class="md-filt"><span class="md-fl">Cómo llegó</span>' + ls + grSuma(f.llego !== 'ALL', vis.length, cL(si)) + '</div>';
  if (!vis.length) {
    h += '<div class="md-empty">' + (todos.length ? 'Con estos filtros no hay nada pendiente hoy. Elige «Todas» en Etapa y en Cómo llegó, y «Todo el equipo», para ver el día completo.' : 'Nada pendiente hoy: ninguna oportunidad tiene tarea vencida, cita hoy ni cierre en 7 días. Aprieta «Actualizar» si acabas de cambiar algo en HubSpot.') + '</div>';
  }
  GR_MD_GRUPOS.forEach(function (g, i) {
    var arr = vis.filter(function (it) { return it.g === g.k; });
    if (!arr.length) return;
    var ordS = { rojo: 0, amarillo: 1, verde: 2, aparcada: 3, gris: 4 };
    arr.sort(function (a, b) { return a.urg - b.urg || (ordS[a.d.semaforo] === undefined ? 5 : ordS[a.d.semaforo]) - (ordS[b.d.semaforo] === undefined ? 5 : ordS[b.d.semaforo]) || (b.d.amount || 0) - (a.d.amount || 0); });
    var abierto = !!(window.__grMdAbiertos || {})[g.k], lim = abierto ? arr.length : 15;
    h += '<div class="md-grupo"><div class="md-gt"><span class="md-gn">' + (i + 1) + '</span><div><div class="md-gtt">' + grEsc(g.t) + ' <span class="md-gc">' + arr.length + '</span></div><div class="md-gs">' + grEsc(g.s) + '</div></div></div>'
      + arr.slice(0, lim).map(grMdFila).join('')
      + (arr.length > 15 ? '<button class="chip md-mas" onclick="window.__grMdAbiertos=window.__grMdAbiertos||{};window.__grMdAbiertos[\'' + g.k + '\']=' + (abierto ? 0 : 1) + ';renderMiDia()">' + (abierto ? 'Ver menos' : 'Ver todas (+' + (arr.length - 15) + ')') + '</button>' : '')
      + '</div>';
  });
  h += grMdRendimientoHTML();
  h += '</div>';
  box.innerHTML = h;
}

// ---- Qué etiqueta rinde más: oportunidades, citas y ventas por Cómo llegó ----
window.__grMdPer = window.__grMdPer || 'todo';
function grMdRendimientoHTML() {
  var per = window.__grMdPer, hoy = grMdHoy(), anio = hoy.slice(0, 4);
  var desde = per === 'anio' ? anio + '-01-01' : per === 'd90' ? (function () { var x = new Date(); x.setDate(x.getDate() - 90); return x.toISOString().slice(0, 10); })() : '';
  var pool = ((DATA && DATA.deals) || []).concat((DATA && DATA.won) || [], (DATA && DATA.perdidas) || [])
    .filter(function (d) { return !grEsInterna(d) && String((d.campos || {}).gr_prueba) !== 'true' && (!desde || grMdDia(d.createdate) >= desde); });
  var R = {};
  pool.forEach(function (d) {
    var k = grLlegoDe(d); var r = R[k] = R[k] || { n: 0, abiertas: 0, cita: 0, ganadas: 0, monto: 0, perdidas: 0 };
    r.n++;
    if (d.stage === 'closedwon') { r.ganadas++; r.monto += (d.amount || 0); } else if (esStagePerdida(d.stage)) r.perdidas++; else r.abiertas++;
    if (grCitasDe(d).some(function (c) { return c.estado === 'realizada'; })) r.cita++;
  });
  var pct = function (a, b) { return b ? Math.round(100 * a / b) + '%' : '—'; };
  var filas = GR_LLEGO_OPC.filter(function (o) { return R[o[0]]; }).map(function (o) { return [o[0], R[o[0]]]; });
  var perB = function (v, l) { return '<button class="chip md-chip' + (per === v ? ' active' : '') + '" aria-pressed="' + (per === v) + '" onclick="window.__grMdPer=\'' + v + '\';renderMiDia()">' + l + '</button>'; };
  var h = '<div class="md-grupo md-rend"><div class="md-gt"><div><div class="md-gtt">Qué etiqueta rinde más</div><div class="md-gs">Oportunidades por cómo llegaron, cuántas tuvieron cita realizada y cuántas se ganaron. Cuenta abiertas, ganadas y perdidas de HubSpot; las oportunidades borradas aún no entran.</div></div></div>'
    + '<div class="md-filt"><span class="md-fl">Creadas</span>' + perB('todo', 'Desde siempre') + perB('anio', 'Este año') + perB('d90', 'Últimos 90 días') + '</div>';
  if (!filas.length) return h + '<div class="md-empty">No hay oportunidades creadas en este periodo.</div></div>';
  h += '<div class="md-tbl-wrap"><table class="tbl md-tbl"><thead><tr><th>Cómo llegó</th><th class="num">Oportunidades</th><th class="num">Abiertas</th><th class="num">Con cita realizada</th><th class="num">% a cita</th><th class="num">Ganadas</th><th class="num">% a venta</th><th class="num">Monto ganado</th><th class="num">Perdidas</th></tr></thead><tbody>'
    + filas.map(function (x) { var r = x[1]; return '<tr><td title="' + grEsc(GR_LLEGO_AYUDA[x[0]] || '') + '">' + grEsc(grLlegoLabel(x[0])) + '</td><td class="num">' + r.n + '</td><td class="num">' + r.abiertas + '</td><td class="num">' + r.cita + '</td><td class="num">' + pct(r.cita, r.n) + '</td><td class="num">' + r.ganadas + '</td><td class="num">' + pct(r.ganadas, r.n) + '</td><td class="num">' + (r.monto ? fmtK(r.monto) : '—') + '</td><td class="num">' + r.perdidas + '</td></tr>'; }).join('')
    + '</tbody></table></div><div class="md-gs" style="margin-top:8px">Con pocas ventas por etiqueta, el porcentaje todavía no alcanza para decidir; sirve para ver la tendencia.</div></div>';
  return h;
}

// ---- Estilos de Mi día (celular primero: 390 px, texto de 14 px o más, botones de 40 px) ----
(function () {
  var css = ''
    + '.md-wrap{font-size:14px}'
    + '.md-head{display:flex;flex-wrap:wrap;gap:8px 20px;align-items:flex-end;justify-content:space-between;margin-bottom:12px}'
    + '.md-h1{font-size:22px;font-weight:800;color:var(--text,#F3F4F6)}'
    + '.md-h2{font-size:14px;color:var(--text-dim,#9CA3AF);margin-top:2px}'
    + '.md-h3{font-size:14px;color:var(--text-dim,#9CA3AF);max-width:560px;line-height:1.45}'
    + '.md-filt{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:0 0 8px}'
    + '.md-fl{font-size:14px;text-transform:uppercase;letter-spacing:.05em;color:var(--text-dim,#9CA3AF);font-weight:700;margin-right:4px;min-width:96px}'
    + '.md-chip{min-height:40px;font-size:14px}'
    + '.md-grupo{margin-top:18px;border:1px solid var(--border,#2A3142);border-radius:12px;padding:12px;background:rgba(255,255,255,.015)}'
    + '.md-gt{display:flex;gap:10px;align-items:flex-start;margin-bottom:8px}'
    + '.md-gn{flex:0 0 28px;height:28px;border-radius:50%;background:#7D2AE4;color:#fff;font-weight:800;display:flex;align-items:center;justify-content:center;font-size:14px}'
    + '.md-gtt{font-size:16px;font-weight:800;color:var(--text,#F3F4F6)}'
    + '.md-gc{font-size:14px;font-weight:700;color:#C4A5F0;margin-left:4px}'
    + '.md-gs{font-size:14px;color:var(--text-dim,#9CA3AF);line-height:1.4}'
    + '.md-row{display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;align-items:center;padding:10px;border-top:1px solid var(--border,#2A3142)}'
    + '.md-row.md-urg{border-left:3px solid #DB0540;padding-left:9px}'
    + '.md-main{flex:1 1 260px;min-width:0}'
    + '.md-name{font-size:15px;font-weight:700;color:var(--text,#F3F4F6);overflow-wrap:anywhere}'
    + '.md-sub{font-size:14px;color:var(--text-dim,#9CA3AF);overflow-wrap:anywhere}'
    + '.md-tags{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px}'
    + '.md-tag{font-size:14px;padding:2px 9px;border-radius:999px;border:1px solid #374151;color:#D1D5DB}'
    + '.md-tag-l{border-color:#7D2AE480;color:#C4A5F0}'
    + '.md-tag-q{border-color:#02ADBA80;color:#5EEAD4}'
    + '.md-sem{display:inline-flex;align-items:center;gap:5px;font-size:14px;color:#D1D5DB}'
    + '.md-sem span{width:9px;height:9px;border-radius:50%;display:inline-block}'
    + '.md-why{font-size:14px;color:#FDE68A;margin-top:6px;overflow-wrap:anywhere}'
    + '.md-acc{display:flex;gap:6px;flex:0 0 auto}'
    + '.md-btn-p{min-height:40px;padding:0 16px;border-radius:9px;border:0;background:#7D2AE4;color:#fff;font-weight:700;font-size:14px;cursor:pointer}'
    + '.md-btn-s{min-height:40px;display:inline-flex;align-items:center;padding:0 12px;border-radius:9px;border:1px solid #374151;color:#D1D5DB;font-size:14px;text-decoration:none}'
    + '.md-mas{width:100%;margin-top:8px;min-height:40px;font-size:14px}'
    + '.md-empty{padding:18px;border:1px dashed #374151;border-radius:12px;color:var(--text-dim,#9CA3AF);font-size:14px;margin-top:12px}'
    + '.md-tbl-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch}'
    + '.md-tbl{font-size:14px;min-width:760px}.md-tbl th,.md-tbl td{font-size:14px}'
    + '@media (max-width:600px){.md-acc{width:100%}.md-btn-p{flex:1}.md-fl{min-width:100%}}';
  var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
})();
