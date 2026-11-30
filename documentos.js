// GR Intelligence: Documentos por producto (29-nov-2026, vB: prácticas de experiencia de «Optimizacion de consumo y experiencia vB»). Una sola pieza para Configuración (/gr/portal, pestaña Productos)
// y Conocimiento (/gr/conocimiento, pestaña Documentos). Lee y decide en GR — Documentos API (webhook gr-documentos), que sale
// del catálogo de Configuración y de la revisión diaria sin IA (GR — Documentos Revisión Diaria, 05:20). No guarda nada en el navegador.
(function () {
  var URL = 'https://mikea.app.n8n.cloud/webhook/gr-documentos';
  var REVISAR = 'https://mikea.app.n8n.cloud/webhook/gr-documentos-revisar';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fecha(s) { if (!s) return ''; var d = new Date(s); return isNaN(d) ? '' : d.toLocaleString('es-MX', { timeZone: 'America/Mexico_City', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); }
  function num(n) { return n == null ? '—' : Number(n).toLocaleString('es-MX'); }
  function nombrePersona(e) { e = String(e || ''); return e.indexOf('@') > 0 ? e.split('@')[0].split('.')[0].replace(/^./, function (c) { return c.toUpperCase(); }) : (e || 'Por definir'); }
  var ESTILO = '<style>.gd{font-size:14px;line-height:1.5;min-height:120px}.gd *{box-sizing:border-box}.gd-top{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;margin:0 0 10px}'
    + '.gd select,.gd button{font:inherit;font-size:14px;border-radius:8px;border:1px solid rgba(128,128,128,.55);background:transparent;color:inherit;padding:8px 12px;min-height:44px;min-width:44px;cursor:pointer}.gd button:focus-visible,.gd select:focus-visible,.gd a:focus-visible,.gd summary:focus-visible{outline:3px solid #7C3AED;outline-offset:2px}.gd-prod summary{min-height:44px}'
    + '.gd button.p{background:#7C3AED;border-color:#7C3AED;color:#fff}.gd button:disabled{opacity:.5;cursor:default}'
    + '.gd-res{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}.gd-chip{border-radius:999px;padding:2px 10px;background:rgba(128,128,128,.14);white-space:nowrap}.gd-chip b{font-weight:700}'
    + '.gd-prod{border:1px solid rgba(128,128,128,.35);border-radius:10px;margin:0 0 12px;padding:0 12px 8px}.gd-prod summary{cursor:pointer;padding:10px 0;font-size:15px}'
    + '.gd-n{display:inline-block;min-width:22px;text-align:center;border-radius:999px;padding:0 7px;margin-left:6px;font-size:13px;background:#F59E0B;color:#111}.gd-n.ok{background:#10B981;color:#fff}'
    + '.gd-mot{margin:0 0 8px;padding:8px 10px;border-radius:8px;background:rgba(128,128,128,.10)}'
    + '.gd-doc{border-top:1px solid rgba(128,128,128,.25);padding:8px 0}.gd-doc h5{margin:0 0 2px;font-size:14px}.gd-doc a{color:inherit;text-decoration:underline;overflow-wrap:anywhere}'
    + '.gd-dim{opacity:.75}.gd-met{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:6px}.gd-met div{border-radius:8px;padding:6px 8px;background:rgba(128,128,128,.10)}.gd-met b{display:block;font-size:16px}'
    + '.gd-av{border-left:4px solid #F59E0B;border-radius:8px;padding:8px 10px;margin:8px 0;background:rgba(245,158,11,.10)}.gd-av.pedido{border-left-color:#06B6D4;background:rgba(6,182,212,.10)}.gd-av.decidido,.gd-av.en_proceso{border-left-color:#10B981;background:rgba(16,185,129,.08)}'
    + '.gd-av .t{font-weight:700}.gd-bt{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.gd-sub{margin:0 0 8px}.gd-vacio{padding:16px;border-radius:8px;background:rgba(128,128,128,.10)}.gd-hist{margin-top:6px}.gd-hist summary{cursor:pointer;min-height:44px;display:flex;align-items:center}.gd-msg{margin-left:6px}.gd-regla{margin:0 0 10px}.gd-regla summary{cursor:pointer}'
    + '.gd-err{color:#EF4444}</style>';
  function metricas(d, t) {
    t = Object.assign({}, t, { volumen: String(t.volumen || '').replace(' en el mes', ' en los últimos 3 meses') });
    var m = d.metricas || {};
    var conv = m.conversion == null ? (m.inconsistente ? 'Dato inconsistente' : '—') : m.conversion + '%';
    return '<div class="gd-dim" style="margin-top:4px">Etapa: ' + esc(t.etapa || '') + ' · Objetivo: ' + esc(t.objetivo || '') + '</div>'
      + '<div class="gd-met"><div title="' + esc(t.volumen) + '">Volumen<b>' + num(m.volumen) + '</b><span class="gd-dim">' + esc(t.volumen || '') + '</span></div>'
      + '<div title="' + esc(t.conversion) + '">Conversión<b>' + esc(conv) + '</b><span class="gd-dim">' + esc(t.conversion || '') + '</span></div>'
      + '<div title="' + esc(t.tiempo) + '">Tiempo<b>' + (m.tiempo_mediana == null ? '—' : m.tiempo_mediana + ' días') + '</b><span class="gd-dim">' + esc(t.tiempo || '') + (m.en_etapa ? ' · ' + m.en_etapa + ' hoy' : '') + '</span></div></div>';
  }
  function aviso(a) {
    var est = a.estado === 'pedido' ? 'Pedido' : a.estado === 'decidido' ? 'Decidido' : a.estado === 'en_proceso' ? 'Aplicándose' : 'Por decidir';
    var bot = a.estado === 'abierto' || a.estado === 'pedido' ? '<div class="gd-bt">' + (a.opciones || []).map(function (o) { return '<button data-gd-clave="' + esc(a.clave) + '" data-gd-op="' + esc(o.id) + '"' + (o.id === 'ligar' || o.id === 'motor_al_dia' ? ' class="p"' : '') + '>' + esc(o.texto) + '</button>'; }).join('') + '<span class="gd-msg" role="status" aria-live="polite"></span></div>' : '';
    var abrir = a.nueva && a.nueva.url ? ' <a href="' + esc(a.nueva.url) + '" target="_blank" rel="noopener">Abrir la nueva</a>' : '';
    return '<div class="gd-av ' + esc(a.estado) + '"><div class="t">' + esc(a.aviso) + '. ' + esc(a.titulo) + (est ? ' · ' + est : '') + '</div><div>' + esc(a.detalle) + abrir + '</div>'
      + (a.decidido_por ? '<div class="gd-dim">' + esc(a.decidido_por) + ' · ' + esc(fecha(a.decidido_en)) + '</div>' : '') + bot + '</div>';
  }
  // Solo se muestran abiertos los avisos que piden una decisión; lo ya decidido queda en un desplegable (prácticas vB, 5.2 y 6).
  function pide(a) { return a.estado === 'abierto' || a.estado === 'pedido'; }
  function producto(p, tipos, abierto) {
    var T = {}; tipos.forEach(function (t) { T[t.tipo] = t; });
    var ab = p.avisos.filter(function (a) { return a.estado === 'abierto'; }).length;
    var mot = p.motor && p.motor.usa === 'si' ? 'El motor de mensajes usa <b>' + esc(p.motor.base) + '</b>' + (p.motor.armada_con ? ', armada con ' + esc(p.motor.armada_con) : '') : 'El motor de mensajes todavía no usa una base propia de esta línea' + (p.motor && p.motor.texto ? ' (' + esc(p.motor.texto) + ')' : '');
    var bot = p.bot ? '<br>La ficha del bot de WhatsApp sale de <b>' + esc(p.bot.base) + '</b>' : '';
    var docs = (p.docs || []).map(function (d) {
      var t = T[d.tipo] || {}; var avs = p.avisos.filter(function (a) { return a.tipo_doc === d.tipo; });
      var nom = d.url ? '<a href="' + esc(d.url) + '" target="_blank" rel="noopener">' + esc(d.drive_nombre || d.nombre) + '</a>' : '<span class="gd-dim">Sin documento</span>';
      var ver = d.version ? 'Versión vigente: ' + esc(d.version) : (d.sin_version ? 'El nombre no sigue la regla de versión' : '');
      var dep = d.depende_de ? 'Depende de: ' + esc(d.dep_vigente || (T[d.depende_de] || {}).nombre || d.depende_de) + (d.usa_dep ? ' · se armó con la versión ' + esc(String(d.usa_dep).split('|')[1]) : ' · el documento no dice con qué versión se armó') : '';
      var due = d.dueno ? 'Dueño: ' + esc(d.dueno) : '';
      return '<div class="gd-doc"><h5>' + esc(d.etiqueta || t.nombre || d.tipo) + '</h5><div>' + nom + '</div><div class="gd-dim">' + [ver, dep, due].filter(Boolean).join(' · ') + '</div>'
        + (d.url || avs.length ? metricas(d, t) : '') + avs.filter(pide).map(aviso).join('')
        + (avs.filter(function (a) { return !pide(a); }).length ? '<details class="gd-hist"><summary>Ya decididos (' + avs.filter(function (a) { return !pide(a); }).length + ')</summary>' + avs.filter(function (a) { return !pide(a); }).map(aviso).join('') + '</details>' : '') + '</div>';
    }).join('');
    return '<details class="gd-prod"' + (abierto ? ' open' : '') + '><summary><b>' + esc(p.codigo) + '</b> · ' + esc(p.nombre) + ' <span class="gd-dim">· lidera ' + esc(nombrePersona(p.lidera)) + '</span>'
      + '<span class="gd-n' + (ab ? '' : ' ok') + '">' + (ab || '0') + '</span></summary><div class="gd-mot">' + mot + bot + '</div>' + docs + '</details>';
  }
  function montar(el, opc) {
    opc = opc || {}; var datos = null, filtro = opc.producto || 'todos';
    function cuerpo(extra) { return JSON.stringify(Object.assign({}, opc.sesion ? { sesion: opc.sesion } : {}, opc.k ? { k: opc.k } : {}, opc.quien ? { quien: typeof opc.quien === 'function' ? opc.quien() : opc.quien } : {}, extra || {})); }
    function llamar(extra) { return fetch(URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: cuerpo(extra) }).then(function (r) { return r.json(); }); }
    function pintar() {
      if (!datos) { el.innerHTML = ESTILO + '<div class="gd">Cargando documentos…</div>'; return; }
      if (datos.error) { el.innerHTML = ESTILO + '<div class="gd gd-err">' + esc(datos.error) + '</div>'; return; }
      var ps = datos.productos || [], tipos = datos.tipos || [], r = datos.resumen || {};
      if (filtro !== 'todos' && !ps.some(function (p) { return p.codigo === filtro; })) filtro = 'todos';
      var lista = filtro === 'todos' ? ps : ps.filter(function (p) { return p.codigo === filtro; });
      var cuenta = {}; ps.forEach(function (p) { p.avisos.forEach(function (a) { if (a.estado === 'abierto') cuenta[a.aviso] = (cuenta[a.aviso] || 0) + 1; }); });
      var NOM = { 1: 'Versión más nueva sin ligar', 2: 'El motor usa otra versión', 3: 'Armado con versión anterior', 4: 'Falta el documento', 5: 'Otro dueño o no se puede leer' };
      var regla = datos.regla_nombres || {};
      el.innerHTML = ESTILO + '<div class="gd"><div class="gd-top"><div>Revisado ' + esc(fecha(datos.revisado)) + ' · ' + num(r.archivos_drive) + ' archivos de Drive</div>'
        + '<div><select data-gd-f>' + '<option value="todos">Todos los productos</option>' + ps.map(function (p) { return '<option value="' + esc(p.codigo) + '"' + (filtro === p.codigo ? ' selected' : '') + '>' + esc(p.codigo + ' · ' + p.nombre) + '</option>'; }).join('') + '</select> <button data-gd-rev>Revisar ahora</button></div></div>'
        + '<p class="gd-sub"><b>¿Cada producto trabaja con la versión vigente de sus documentos?</b> Aquí ves qué usa el motor, de qué depende cada documento, cómo va su etapa y decides lo pendiente.</p>'
        + '<div class="gd-res" role="status">' + [1, 2, 3, 4, 5].map(function (n) { return '<span class="gd-chip">' + n + '. ' + NOM[n] + ': <b>' + (cuenta[n] || 0) + '</b></span>'; }).join('') + '</div>'
        + '<details class="gd-regla"><summary>Regla de nombres de versión</summary><p>' + esc(regla.regla || '') + '</p><p class="gd-dim">Ejemplos: ' + esc((regla.ejemplos || []).join(' · ')) + '</p></details>'
        + (lista.length ? lista.map(function (p) { return producto(p, tipos, filtro !== 'todos'); }).join('') : '<div class="gd-vacio">No hay productos con ese filtro.</div>') + '<div class="gd-msg" data-gd-aviso role="status" aria-live="polite"></div></div>';
    }
    function cargar() { llamar({ accion: 'leer' }).then(function (j) { datos = j; pintar(); }).catch(function () { datos = { error: 'No se pudieron cargar los documentos. Vuelve a intentar.' }; pintar(); }); }
    el.addEventListener('change', function (ev) { if (ev.target.hasAttribute('data-gd-f')) { filtro = ev.target.value; pintar(); } });
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest && ev.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-gd-rev')) { b.disabled = true; b.textContent = 'Revisando… se actualiza en 45 s'; fetch(REVISAR, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"desde":"sitio"}' }).catch(function () {}); setTimeout(cargar, 45000); return; }
      var clave = b.getAttribute('data-gd-clave'); if (!clave) return;
      var opId = b.getAttribute('data-gd-op');
      var CONF = { ligar: 'Se cambiará la liga en el catálogo de Configuración y desde mañana los motores usarán la versión nueva. ¿Ligarla?', motor_al_dia: 'Se anotará en el catálogo que el motor ya usa la base vigente. Hazlo solo si ya la copiaste. ¿Continuar?' };
      if (CONF[opId] && !window.confirm(CONF[opId])) return;
      var caja = b.parentNode, msg = caja.querySelector('.gd-msg'); Array.prototype.forEach.call(caja.querySelectorAll('button'), function (x) { x.disabled = true; }); msg.textContent = 'Guardando…';
      llamar({ accion: 'decidir', clave: clave, opcion: b.getAttribute('data-gd-op') }).then(function (j) {
        if (j.error) { msg.textContent = j.error; Array.prototype.forEach.call(caja.querySelectorAll('button'), function (x) { x.disabled = false; }); return; }
        msg.textContent = (j.mensaje || 'Listo.') + (/ligar|motor_al_dia/.test(opId) ? ' La pantalla se actualiza en 45 segundos.' : ''); setTimeout(cargar, /ligar|motor_al_dia/.test(opId) ? 45000 : 1500);
      }).catch(function () { msg.textContent = 'No se pudo guardar. Intenta otra vez.'; Array.prototype.forEach.call(caja.querySelectorAll('button'), function (x) { x.disabled = false; }); });
    });
    pintar(); cargar();
  }
  window.GRDocumentos = { montar: montar };
})();
