(function () {
  'use strict';
  var F = window.Flex, $ = function (id) { return document.getElementById(id); };
  var container = {}, items = [], sel = 0;
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function reset() { container = {}; Object.keys(F.CONTAINER).forEach(function (k) { container[k] = F.CONTAINER[k].def; }); items = []; for (var i = 0; i < 5; i++) items.push({}); sel = 0; $('count').value = 5; }
  function buildControls() {
    var cc = $('containerCtrls'); cc.textContent = '';
    Object.keys(F.CONTAINER).forEach(function (k) {
      var lab = el('label', null, k), s = el('select'), help = el('div', 'help'); s.id = 'c-' + k;
      F.CONTAINER[k].values.forEach(function (v) { var o = el('option', null, v); s.appendChild(o); });
      s.value = container[k]; s.onchange = function () { container[k] = s.value; render(); };
      lab.appendChild(s); cc.appendChild(lab); help.id = 'h-' + k; cc.appendChild(help);
    });
    var ic = $('itemCtrls'); ic.textContent = '';
    Object.keys(F.ITEM).forEach(function (k) {
      var lab = el('label', null, k), inp;
      if (F.ITEM[k].values) { inp = el('select'); F.ITEM[k].values.forEach(function (v) { inp.appendChild(el('option', null, v)); }); }
      else { inp = el('input'); inp.type = k === 'flex-basis' ? 'text' : 'number'; if (k !== 'flex-basis') { inp.min = k === 'order' ? -10 : 0; inp.step = 1; } }
      inp.id = 'i-' + k;
      inp.addEventListener(F.ITEM[k].values ? 'change' : 'input', function () {
        if (k === 'flex-basis' && !F.validBasis(inp.value)) { inp.setAttribute('aria-invalid', 'true'); return; }
        inp.removeAttribute('aria-invalid'); items[sel][k] = inp.value === '' ? F.ITEM[k].def : inp.value; render();
      });
      lab.appendChild(inp); ic.appendChild(lab);
    });
  }
  function syncControls() {
    Object.keys(F.CONTAINER).forEach(function (k) { $('c-' + k).value = container[k]; var h = F.HELP[k]; $('h-' + k).textContent = h ? (h[container[k]] || '') : ''; });
    var it = items[sel] || {}; $('selName').textContent = sel + 1;
    Object.keys(F.ITEM).forEach(function (k) { $('i-' + k).value = it[k] != null ? it[k] : F.ITEM[k].def; });
  }
  function render() {
    var box = $('box'); box.textContent = ''; box.dir = $('rtl').checked ? 'rtl' : 'ltr';
    Object.keys(F.CONTAINER).forEach(function (k) { box.style.setProperty(k, container[k]); });
    items.forEach(function (it, i) {
      var d = el('div', 'item' + (i === sel ? ' sel' : ''), String(i + 1)); d.tabIndex = 0; d.setAttribute('role', 'button'); d.setAttribute('aria-label', 'Item ' + (i + 1));
      Object.keys(F.ITEM).forEach(function (k) { if (it[k] != null) d.style.setProperty(k, it[k]); });
      d.onclick = function () { sel = i; render(); }; d.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sel = i; render(); } };
      box.appendChild(d);
    });
    syncControls();
    $('css').textContent = F.css(container, items);
  }
  $('count').addEventListener('input', function () { var n = Math.min(20, Math.max(1, Number($('count').value) || 1)); while (items.length < n) items.push({}); items.length = n; if (sel >= n) sel = n - 1; render(); });
  $('rtl').addEventListener('change', render);
  Object.keys(F.RECIPES).forEach(function (name) {
    var b = el('button', null, name); b.type = 'button';
    b.onclick = function () { var r = F.RECIPES[name]; reset(); Object.assign(container, r.container); items = r.items.map(function (x) { return Object.assign({}, x); }); $('count').value = items.length; $('recipeNote').textContent = name + ': ' + r.note; render(); };
    $('recipes').appendChild(b);
  });
  $('copy').onclick = function () { if (navigator.clipboard) navigator.clipboard.writeText($('css').textContent); };
  $('reset').onclick = function () { reset(); $('recipeNote').textContent = ''; render(); };
  reset(); buildControls(); render();
})();
