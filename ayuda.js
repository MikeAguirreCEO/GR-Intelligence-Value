// Ayuda «i» única del portal (17-dic-2026, Mike: «arreglar o unificar la ayuda»). Misma conducta que la «i» del tablero:
// se abre al pasar el mouse, al tocarla en el celular (otro toque o tocar fuera la cierra) y con el teclado
// (Tab la enfoca; Enter o Espacio la fijan; Esc la cierra). Funciona con <span class="ayuda" data-ayuda="texto">i</span>
// y con <span class="gr-i" data-ayuda="texto">i</span>. Sin dependencias; se carga una vez por página.
(function () {
  if (window.__grAyudaUnica) return; window.__grAyudaUnica = true;
  var SEL = '.gr-i[data-ayuda],span.ayuda[data-ayuda]';
  var css = document.createElement('style');
  css.textContent = '#gr-ayuda-pop{display:none;position:fixed;z-index:20000;max-width:min(320px,calc(100vw - 16px));box-sizing:border-box;font:400 14px/1.45 system-ui,-apple-system,sans-serif;color:#E5E7EB;background:#121726;border:1px solid #2A3142;border-radius:10px;padding:9px 12px;box-shadow:0 10px 30px rgba(0,0,0,.5);text-align:left;white-space:normal;pointer-events:none;text-transform:none;letter-spacing:0}';
  (document.head || document.documentElement).appendChild(css);
  var pop = null, el = null, fijo = false;
  function caja() { if (!pop) { pop = document.createElement('div'); pop.id = 'gr-ayuda-pop'; pop.setAttribute('role', 'tooltip'); document.body.appendChild(pop); } return pop; }
  function de(t) { return t && t.closest ? t.closest(SEL) : null; }
  function mostrar(x, fij) {
    var t = x.getAttribute('data-ayuda'); if (!t) return; var p = caja();
    if (el && el !== x) el.removeAttribute('aria-describedby');
    p.textContent = t; p.style.display = 'block'; p.style.left = '0px'; p.style.top = '0px'; el = x; fijo = !!fij; x.setAttribute('aria-describedby', 'gr-ayuda-pop');
    var r = x.getBoundingClientRect(), w = p.offsetWidth, h = p.offsetHeight, vw = document.documentElement.clientWidth, vh = window.innerHeight;
    var l = Math.max(8, Math.min(r.left + r.width / 2 - w / 2, vw - w - 8)), tp = r.bottom + 6; if (tp + h > vh - 8 && r.top - h - 6 > 8) tp = r.top - h - 6;
    p.style.left = l + 'px'; p.style.top = tp + 'px';
  }
  function ocultar() { if (pop) pop.style.display = 'none'; if (el) el.removeAttribute('aria-describedby'); el = null; fijo = false; }
  document.addEventListener('mouseover', function (e) { var x = de(e.target); if (x && x !== el && !fijo) mostrar(x, false); });
  document.addEventListener('mouseout', function (e) { var x = de(e.target); if (x && x === el && !fijo && !(e.relatedTarget && x.contains(e.relatedTarget))) ocultar(); });
  window.addEventListener('click', function (e) { var x = de(e.target); if (!x) { if (el) ocultar(); return; } e.preventDefault(); e.stopPropagation(); if (x === el && fijo) ocultar(); else mostrar(x, true); }, true);
  window.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (el) ocultar(); return; } var x = de(e.target); if (!x) return; if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); if (x === el && fijo) ocultar(); else mostrar(x, true); } }, true);
  document.addEventListener('focusin', function (e) { var x = de(e.target); if (x && x !== el) mostrar(x, false); });
  document.addEventListener('focusout', function (e) { if (de(e.target) && e.target === el && !fijo) ocultar(); });
  window.addEventListener('scroll', function () { if (el) ocultar(); }, true);
  window.addEventListener('resize', function () { if (el) ocultar(); });
})();
