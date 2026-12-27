/* Flexbox playground model. Browser: window.Flex. Node: require('./flex.js'). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Flex = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var CONTAINER = {
    'flex-direction': { def: 'row', values: ['row', 'row-reverse', 'column', 'column-reverse'] },
    'flex-wrap': { def: 'nowrap', values: ['nowrap', 'wrap', 'wrap-reverse'] },
    'justify-content': { def: 'flex-start', values: ['flex-start', 'flex-end', 'center', 'space-between', 'space-around', 'space-evenly'] },
    'align-items': { def: 'stretch', values: ['stretch', 'flex-start', 'flex-end', 'center', 'baseline'] },
    'align-content': { def: 'normal', values: ['normal', 'flex-start', 'flex-end', 'center', 'space-between', 'space-around', 'stretch'] },
    gap: { def: '0', values: ['0', '4px', '8px', '12px', '16px', '24px', '32px'] }
  };
  var ITEM = {
    order: { def: '0' }, 'flex-grow': { def: '0' }, 'flex-shrink': { def: '1' }, 'flex-basis': { def: 'auto' },
    'align-self': { def: 'auto', values: ['auto', 'flex-start', 'flex-end', 'center', 'baseline', 'stretch'] },
    'margin-inline-start': { def: '0', values: ['0', 'auto'] }
  };
  var HELP = {
    'flex-direction': { row: 'Items sit side by side, following the text direction (right to left in Arabic pages).', 'row-reverse': 'Side by side, in reverse order.', column: 'Items stack from top to bottom.', 'column-reverse': 'Items stack from bottom to top.' },
    'flex-wrap': { nowrap: 'All items stay on one line and may shrink.', wrap: 'Items move to a new line when there is no room.', 'wrap-reverse': 'Wrap, with new lines going the other way.' },
    'justify-content': { 'flex-start': 'Packed at the start of the main axis.', 'flex-end': 'Packed at the end.', center: 'Centred on the main axis.', 'space-between': 'First and last at the edges, equal space between.', 'space-around': 'Equal space around each item (half at the edges).', 'space-evenly': 'Exactly equal gaps, edges included.' },
    'align-items': { stretch: 'Items stretch to fill the cross axis.', 'flex-start': 'Aligned to the cross-axis start.', 'flex-end': 'Aligned to the cross-axis end.', center: 'Centred on the cross axis.', baseline: 'Text baselines line up.' },
    'align-content': { normal: 'Default packing of wrapped lines.', 'flex-start': 'Lines packed at the start.', 'flex-end': 'Lines packed at the end.', center: 'Lines centred.', 'space-between': 'Lines spread out, edges touching.', 'space-around': 'Equal space around lines.', stretch: 'Lines stretch to fill.' }
  };
  /** container + items -> CSS text with only non-default properties */
  function css(container, items, sel) {
    sel = sel || '.container';
    var lines = [sel + ' {', '  display: flex;'];
    Object.keys(CONTAINER).forEach(function (k) { var v = container[k]; if (v != null && String(v) !== CONTAINER[k].def) lines.push('  ' + k + ': ' + v + ';'); });
    lines.push('}');
    (items || []).forEach(function (it, i) {
      var props = Object.keys(ITEM).filter(function (k) { return it[k] != null && String(it[k]) !== ITEM[k].def; });
      if (!props.length) return;
      lines.push('', sel + ' > :nth-child(' + (i + 1) + ') {');
      props.forEach(function (k) { lines.push('  ' + k + ': ' + it[k] + ';'); });
      lines.push('}');
    });
    return lines.join('\n');
  }
  function shorthand(it) { var g = it['flex-grow'] || '0', s = it['flex-shrink'] || '1', b = it['flex-basis'] || 'auto'; return g + ' ' + s + ' ' + b; }
  function validBasis(v) { return /^(auto|content|0|\d+(\.\d+)?(px|%|rem|em|vw|ch))$/.test(String(v).trim()); }
  var RECIPES = {
    'Navigation bar': { container: { 'justify-content': 'space-between', 'align-items': 'center', gap: '16px' }, items: [{}, {}, {}], note: 'Logo at one end, links at the other.' },
    'Perfect centre': { container: { 'justify-content': 'center', 'align-items': 'center' }, items: [{}], note: 'One item centred both ways.' },
    'Card grid (wrap)': { container: { 'flex-wrap': 'wrap', gap: '16px' }, items: [{ 'flex-grow': '1', 'flex-basis': '200px' }, { 'flex-grow': '1', 'flex-basis': '200px' }, { 'flex-grow': '1', 'flex-basis': '200px' }, { 'flex-grow': '1', 'flex-basis': '200px' }, { 'flex-grow': '1', 'flex-basis': '200px' }], note: 'Cards at least 200px wide that wrap and fill the row.' },
    'Sidebar + content': { container: { gap: '16px' }, items: [{ 'flex-basis': '200px', 'flex-shrink': '0' }, { 'flex-grow': '1' }], note: 'Fixed sidebar, content takes the rest.' },
    'Push last item': { container: { gap: '8px' }, items: [{}, {}, { 'margin-inline-start': 'auto' }], note: 'margin-inline-start: auto pushes the last item to the end (works in right-to-left pages too).' },
    'Media object': { container: { 'align-items': 'flex-start', gap: '16px' }, items: [{ 'flex-shrink': '0', 'flex-basis': '64px' }, { 'flex-grow': '1' }], note: 'Picture beside text, like a comment or a product line.' },
    'Equal columns': { container: { gap: '16px' }, items: [{ 'flex-grow': '1', 'flex-basis': '0' }, { 'flex-grow': '1', 'flex-basis': '0' }, { 'flex-grow': '1', 'flex-basis': '0' }], note: 'flex: 1 1 0 gives columns of the same width whatever their content.' },
    'Chat bubbles': { container: { 'flex-direction': 'column', gap: '8px' }, items: [{ 'align-self': 'flex-start' }, { 'align-self': 'flex-end' }, { 'align-self': 'flex-start' }], note: 'Their messages on one side, yours on the other, using align-self.' },
    'Footer at bottom': { container: { 'flex-direction': 'column' }, items: [{}, { 'flex-grow': '1' }, {}], note: 'Header, growing main area, footer at the bottom.' }
  };

  /** Same as css(), but grow, shrink and basis are written as one `flex:` line where an item sets any of them. */
  function cssShort(container, items, sel) {
    var text = css(container, [], sel), s = sel || '.container', extra = [];
    (items || []).forEach(function (it, i) {
      var props = Object.keys(ITEM).filter(function (k) { return it[k] != null && String(it[k]) !== ITEM[k].def; });
      if (!props.length) return;
      var lines = [], flexy = props.some(function (k) { return /^flex-(grow|shrink|basis)$/.test(k); });
      if (flexy) lines.push('  flex: ' + shorthand(it) + ';');
      props.forEach(function (k) { if (!/^flex-(grow|shrink|basis)$/.test(k)) lines.push('  ' + k + ': ' + it[k] + ';'); });
      extra.push('', s + ' > :nth-child(' + (i + 1) + ') {', lines.join('\n'), '}');
    });
    return text + (extra.length ? '\n' + extra.join('\n') : '');
  }
  var TW = {
    'flex-direction': { row: '', 'row-reverse': 'flex-row-reverse', column: 'flex-col', 'column-reverse': 'flex-col-reverse' },
    'flex-wrap': { nowrap: '', wrap: 'flex-wrap', 'wrap-reverse': 'flex-wrap-reverse' },
    'justify-content': { 'flex-start': '', 'flex-end': 'justify-end', center: 'justify-center', 'space-between': 'justify-between', 'space-around': 'justify-around', 'space-evenly': 'justify-evenly' },
    'align-items': { stretch: '', 'flex-start': 'items-start', 'flex-end': 'items-end', center: 'items-center', baseline: 'items-baseline' },
    'align-content': { normal: '', 'flex-start': 'content-start', 'flex-end': 'content-end', center: 'content-center', 'space-between': 'content-between', 'space-around': 'content-around', stretch: 'content-stretch' },
    'align-self': { auto: '', 'flex-start': 'self-start', 'flex-end': 'self-end', center: 'self-center', baseline: 'self-baseline', stretch: 'self-stretch' }
  };
  /** Tailwind classes for the container and each item. */
  function tailwind(container, items) {
    var c = ['flex'];
    Object.keys(TW).forEach(function (k) { if (container[k] != null && TW[k][container[k]]) c.push(TW[k][container[k]]); });
    var gp = parseInt(container.gap, 10); if (gp) c.push(gp % 4 === 0 ? 'gap-' + gp / 4 : 'gap-[' + container.gap + ']');
    var out = { container: c.join(' '), items: [] };
    (items || []).forEach(function (it) {
      var k = [];
      if (it.order != null && String(it.order) !== '0') k.push(Number(it.order) < 0 ? '-order-' + Math.abs(it.order) : 'order-' + it.order);
      var g = String(it['flex-grow'] || '0'), sh = String(it['flex-shrink'] == null ? '1' : it['flex-shrink']), b = String(it['flex-basis'] || 'auto');
      if (g !== '0') k.push(g === '1' ? 'grow' : 'grow-[' + g + ']'); if (sh !== '1') k.push(sh === '0' ? 'shrink-0' : 'shrink-[' + sh + ']');
      if (b !== 'auto') k.push(b === '0' ? 'basis-0' : 'basis-[' + b + ']');
      if (it['align-self'] && TW['align-self'][it['align-self']]) k.push(TW['align-self'][it['align-self']]);
      if (it['margin-inline-start'] === 'auto') k.push('ms-auto');
      out.items.push(k.join(' '));
    });
    return out;
  }
  /** Matching HTML for n items. */
  function html(n, cls, tw) {
    var lines = ['<div class="' + (tw ? tw.container : (cls || 'container').replace(/^\./, '')) + '">'];
    for (var i = 0; i < n; i++) lines.push('  <div' + (tw && tw.items[i] ? ' class="' + tw.items[i] + '"' : '') + '>Item ' + (i + 1) + '</div>');
    lines.push('</div>');
    return lines.join('\n');
  }
  /** Small layout puzzles: reach the goal with container settings. */
  var CHALLENGES = [
    { name: 'Centre one box', items: 1, goal: { 'justify-content': 'center', 'align-items': 'center' }, hint: 'Centre on both axes.' },
    { name: 'Logo left, menu right', items: 2, goal: { 'justify-content': 'space-between' }, hint: 'Push the two items to the edges.' },
    { name: 'Stack from the bottom', items: 3, goal: { 'flex-direction': 'column-reverse' }, hint: 'A column, the other way up.' },
    { name: 'Equal gaps everywhere', items: 4, goal: { 'justify-content': 'space-evenly' }, hint: 'The space at the edges is the same as between items.' },
    { name: 'Wrap and centre lines', items: 12, goal: { 'flex-wrap': 'wrap', 'align-content': 'center' }, hint: 'Let items wrap, then move the lines.' }
  ];
  function check(container, goal) {
    var miss = Object.keys(goal).filter(function (k) { return String(container[k]) !== String(goal[k]); });
    return { done: !miss.length, left: miss.length };
  }
  function pack(container, items) {
    var c = {}; Object.keys(container).forEach(function (k) { if (CONTAINER[k] && String(container[k]) !== CONTAINER[k].def) c[k] = container[k]; });
    return encodeURIComponent(JSON.stringify({ c: c, i: items }));
  }
  function unpack(h) {
    try {
      var o = JSON.parse(decodeURIComponent(String(h).replace(/^#/, ''))), c = {}, items = [];
      Object.keys(o.c || {}).forEach(function (k) { if (CONTAINER[k] && CONTAINER[k].values.indexOf(o.c[k]) >= 0) c[k] = o.c[k]; });
      (Array.isArray(o.i) ? o.i : []).slice(0, 20).forEach(function (it) { var x = {}; Object.keys(it || {}).forEach(function (k) { if (!ITEM[k]) return; var v = String(it[k]); if (ITEM[k].values ? ITEM[k].values.indexOf(v) >= 0 : k === 'flex-basis' ? validBasis(v) : /^-?\d+$/.test(v)) x[k] = v; }); items.push(x); });
      return { container: c, items: items.length ? items : [{}] };
    } catch (e) { return null; }
  }

  return { cssShort: cssShort, tailwind: tailwind, html: html, CHALLENGES: CHALLENGES, check: check, pack: pack, unpack: unpack, CONTAINER: CONTAINER, ITEM: ITEM, HELP: HELP, css: css, shorthand: shorthand, validBasis: validBasis, RECIPES: RECIPES };
});
