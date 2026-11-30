// GR Intelligence: gráficas compartidas (29-nov-2026). Una sola pieza para el pastel de gasto por cliente (/consumo/) y el 80/20 de
// facturación por cliente (tablero, pestaña Ganadas). SVG sin librerías, sin red y sin guardar nada. Sigue «Optimizacion de consumo y
// experiencia vB»: color siempre con texto, la lista completa como alternativa al dibujo, contraste en tema oscuro y celular primero.
(function () {
  var COL = ['#7C3AED', '#06B6D4', '#10B981', '#F59E0B', '#EC4899', '#3B82F6', '#EF4444', '#A3E635'];
  var GRIS = '#6B7280';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pct(x) { return (Math.round(x * 10) / 10).toLocaleString('es-MX') + '%'; }
  var CSS = '<style>.grg{display:flex;flex-wrap:wrap;gap:16px;align-items:center;margin:4px 0 14px}.grg svg{flex:0 0 auto;max-width:100%}'
    + '.grg-l{flex:1 1 220px;display:grid;gap:6px;min-width:0}.grg-l div{display:flex;gap:8px;align-items:center;min-height:24px}'
    + '.grg-l i{flex:0 0 12px;height:12px;border-radius:3px}.grg-l span{flex:1 1 auto;min-width:0;overflow-wrap:anywhere}.grg-l em{font-style:normal;font-weight:700;white-space:nowrap}'
    + '.grp{margin:4px 0 14px}.grp-p{margin:0 0 10px}.grp-r{display:grid;grid-template-columns:minmax(90px,34%) 1fr auto;gap:8px;align-items:center;min-height:28px;padding:2px 0}'
    + '.grp-r span{overflow-wrap:anywhere}.grp-t{position:relative;height:14px;border-radius:7px;background:rgba(128,128,128,.18)}.grp-t b{position:absolute;left:0;top:0;bottom:0;border-radius:7px}'
    + '.grp-r em{font-style:normal;white-space:nowrap;text-align:right}.grp-r.c80 span{font-weight:700}.grp-lin{border-top:2px dashed #F59E0B;margin:6px 0;padding-top:4px;color:#F59E0B;font-size:13px}'
    + '.grp-n{opacity:.8;font-size:13px}</style>';
  // Pastel de dona: items [{nombre, valor}] ordenados de mayor a menor; muestra los 7 mayores y junta el resto en «Otros».
  function pastel(items, opc) {
    opc = opc || {}; var fmt = opc.fmt || function (v) { return String(v); };
    var lista = (items || []).filter(function (x) { return x.valor > 0; }).sort(function (a, b) { return b.valor - a.valor; });
    var tot = lista.reduce(function (s, x) { return s + x.valor; }, 0);
    if (!tot) return '<div class="grg"><p class="grp-n">Sin gasto registrado en este periodo.</p></div>';
    var top = lista.slice(0, 7), resto = lista.slice(7);
    if (resto.length) top.push({ nombre: 'Otros (' + resto.length + ')', valor: resto.reduce(function (s, x) { return s + x.valor; }, 0), otros: true });
    var R = 54, C = 2 * Math.PI * R, acc = 0, arcos = '';
    top.forEach(function (x, i) { var l = x.valor / tot * C; var c = x.otros ? GRIS : COL[i % COL.length];
      arcos += '<circle r="' + R + '" cx="75" cy="75" fill="none" stroke="' + c + '" stroke-width="26" stroke-dasharray="' + l + ' ' + (C - l) + '" stroke-dashoffset="' + (-acc) + '" transform="rotate(-90 75 75)"><title>' + esc(x.nombre) + ': ' + esc(fmt(x.valor)) + ' (' + pct(x.valor / tot * 100) + ')</title></circle>'; acc += l; });
    var desc = top.map(function (x) { return x.nombre + ' ' + pct(x.valor / tot * 100); }).join(', ');
    var svg = '<svg viewBox="0 0 150 150" width="160" height="160" role="img" aria-label="' + esc((opc.titulo || 'Reparto') + ': ' + desc) + '">' + arcos
      + '<text x="75" y="72" text-anchor="middle" fill="currentColor" font-size="15" font-weight="800">' + esc(fmt(tot)) + '</text><text x="75" y="90" text-anchor="middle" fill="currentColor" opacity=".7" font-size="10">' + esc(opc.centro || 'total') + '</text></svg>';
    var lg = top.map(function (x, i) { return '<div><i style="background:' + (x.otros ? GRIS : COL[i % COL.length]) + '"></i><span>' + esc(x.nombre) + '</span><em>' + pct(x.valor / tot * 100) + '</em></div>'; }).join('');
    return CSS + '<div class="grg">' + svg + '<div class="grg-l">' + lg + '</div></div>';
  }
  // 80/20: items [{nombre, valor}]. Ordena de mayor a menor, acumula y marca dónde se llega al 80 %.
  function pareto(items, opc) {
    opc = opc || {}; var fmt = opc.fmt || function (v) { return String(v); };
    var lista = (items || []).filter(function (x) { return x.valor > 0; }).sort(function (a, b) { return b.valor - a.valor; });
    var tot = lista.reduce(function (s, x) { return s + x.valor; }, 0);
    if (!tot) return '<div class="grp"><p class="grp-n">Todavía no hay facturación registrada para calcular el 80/20.</p></div>';
    var acc = 0, corte = -1, max = lista[0].valor;
    var filas = lista.map(function (x, i) { var antes = acc; acc += x.valor; var pa = acc / tot * 100; if (corte < 0 && pa >= 80 - 1e-9) corte = i;
      return { x: x, p: x.valor / tot * 100, pa: pa, en80: antes / tot * 100 < 80 }; });
    var n80 = corte + 1, pc = n80 / lista.length * 100;
    var h = CSS + '<div class="grp"><p class="grp-p"><b>' + n80 + ' de ' + lista.length + ' clientes (' + pct(pc) + ') generan el ' + pct(filas[corte].pa) + ' de la facturación.</b> ' + esc(opc.nota || '') + '</p>';
    filas.forEach(function (f, i) {
      h += '<div class="grp-r' + (f.en80 ? ' c80' : '') + '"><span>' + esc(f.x.nombre) + '</span><div class="grp-t" title="' + esc(f.x.nombre + ': ' + fmt(f.x.valor)) + '"><b style="width:' + (f.x.valor / max * 100) + '%;background:' + (f.en80 ? '#7C3AED' : GRIS) + '"></b></div>'
        + '<em>' + esc(fmt(f.x.valor)) + ' · ' + pct(f.p) + ' · acum. ' + pct(f.pa) + '</em></div>';
      if (i === corte && i < filas.length - 1) h += '<div class="grp-lin">Aquí se llega al 80 % de la facturación. Abajo, el ' + pct(100 - filas[corte].pa) + ' restante.</div>';
    });
    return h + '</div>';
  }
  window.GRGraficas = { pastel: pastel, pareto: pareto };
})();
