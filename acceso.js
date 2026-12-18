// GR Intelligence: clave de los enlaces privados (?t=). vA, 17-dic-2026.
// Causa de raíz que corrige: un enlace sin clave (copiado de un chat, de un correo o escrito a mano) terminaba en
// «Enlace no valido» sin salida. Ahora la clave se recuerda en este navegador por compañía la primera vez que se abre
// el enlace completo; si no hay clave, la página pide pegar el enlace y explica qué hacer.
// La usan <clave>.html (tablero), icp-aws.html y objetivo-aws.html. No guarda nada fuera del navegador.
window.GRI_ACCESO = (function () {
  var LS = function (c) { return 'gri_t_' + String(c || '').toLowerCase(); };
  var deUrl = function () { var m = /[?&]t=([^&]+)/.exec(location.search); return m ? decodeURIComponent(m[1]) : ''; };
  var clave = function (c) {
    var t = deUrl(); if (t) return { t: t, guardada: false };
    try { t = localStorage.getItem(LS(c)) || ''; } catch (e) { t = ''; }
    return { t: t, guardada: !!t };
  };
  var recordar = function (c, t) { try { localStorage.setItem(LS(c), t); } catch (e) {} };
  var olvidar = function (c) { try { localStorage.removeItem(LS(c)); } catch (e) {} };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (x) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[x]; }); };
  var BTN = 'min-height:44px;padding:0 20px;font-size:16px;font-weight:700;border:0;border-radius:8px;background:#0c0c0c;color:#fff;cursor:pointer';
  function pedir(o, motivo, ir) {
    o.box.innerHTML = '<p style="font-size:16px;line-height:1.5;margin:0 0 14px">' + esc(motivo) + '</p>' +
      '<label for="gri-k" style="display:block;font-size:16px;font-weight:700;margin-bottom:6px">Pega aquí tu enlace completo</label>' +
      '<input id="gri-k" autocomplete="off" style="width:100%;box-sizing:border-box;font-size:16px;padding:11px;border:1px solid #8a8a8a;border-radius:8px" placeholder="https://intelligence.greatrevenue.com/…?t=…">' +
      '<button id="gri-b" type="button" style="margin-top:12px;' + BTN + '">Entrar</button>' +
      '<p id="gri-m" style="font-size:15px;color:#9b1c1c;min-height:20px;margin:8px 0 0"></p>' +
      '<p style="font-size:15px;line-height:1.5;color:#444;margin-top:14px">Solo se pide una vez: este navegador lo recuerda. ¿No tienes el enlace? Pídelo a Great Revenue.</p>';
    var inp = document.getElementById('gri-k'), m = document.getElementById('gri-m');
    var go = function () {
      var v = inp.value.trim(), x = /[?&]t=([^&\s#]+)/.exec(v), k = x ? decodeURIComponent(x[1]) : (/^[A-Za-z0-9_-]{12,}$/.test(v) ? v : '');
      if (!k) { m.textContent = 'Ese texto no trae la clave. Pega el enlace completo (lleva «?t=»).'; inp.focus(); return; }
      ir(k, false);
    };
    document.getElementById('gri-b').onclick = go;
    inp.onkeydown = function (e) { if (e.key === 'Enter') go(); };
    inp.focus();
  }
  function cargar(o) {
    var ir = function (t, guardada) {
      o.box.textContent = 'Cargando ' + o.nombre + '…';
      fetch(o.url(t), { cache: 'no-store' })
        .then(function (r) { return r.text().then(function (x) { return { ok: r.ok, h: x }; }); })
        .then(function (x) {
          if (!x.ok) {
            if (guardada) olvidar(o.cliente);
            pedir(o, guardada ? 'La clave que este navegador tenía guardada ya no es válida (pudo cambiar).' : 'Ese enlace no es válido o su clave cambió.', ir);
            return;
          }
          recordar(o.cliente, t);
          document.open(); document.write(x.h); document.close();
        })
        .catch(function () {
          o.box.innerHTML = '<p style="font-size:16px">No se pudo cargar ' + esc(o.nombre) + '. Revisa tu conexión.</p><button id="gri-r" type="button" style="' + BTN + '">Intentar de nuevo</button>';
          document.getElementById('gri-r').onclick = function () { ir(t, guardada); };
        });
    };
    var k = clave(o.cliente);
    if (!o.cliente) { o.box.textContent = 'La dirección no es válida. Revisa el enlace que te enviaron.'; return; }
    if (!k.t) { pedir(o, 'Para entrar necesitas tu enlace con clave.', ir); return; }
    ir(k.t, k.guardada);
  }
  return { cargar: cargar, clave: clave, recordar: recordar };
})();
