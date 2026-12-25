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
    'Footer at bottom': { container: { 'flex-direction': 'column' }, items: [{}, { 'flex-grow': '1' }, {}], note: 'Header, growing main area, footer at the bottom.' }
  };
  return { CONTAINER: CONTAINER, ITEM: ITEM, HELP: HELP, css: css, shorthand: shorthand, validBasis: validBasis, RECIPES: RECIPES };
});
