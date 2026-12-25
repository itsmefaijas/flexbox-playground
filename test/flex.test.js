const test = require('node:test');
const assert = require('node:assert/strict');
const F = require('../flex.js');

test('css omits defaults', () => {
  assert.equal(F.css({ 'flex-direction': 'row', gap: '0' }, [{}]), '.container {\n  display: flex;\n}');
  assert.equal(F.css({ 'justify-content': 'center', gap: '8px' }, [{ 'flex-grow': '1' }, {}], '.nav'),
    '.nav {\n  display: flex;\n  justify-content: center;\n  gap: 8px;\n}\n\n.nav > :nth-child(1) {\n  flex-grow: 1;\n}');
});

test('helpers', () => {
  assert.equal(F.shorthand({ 'flex-grow': '1' }), '1 1 auto');
  assert.ok(F.validBasis('200px') && F.validBasis('33.3%') && F.validBasis('auto'));
  assert.ok(!F.validBasis('big'));
  for (const k of Object.keys(F.HELP)) for (const v of F.CONTAINER[k].values) assert.ok(F.HELP[k][v], k + ':' + v);
});

test('recipes produce css', () => {
  for (const [name, r] of Object.entries(F.RECIPES)) assert.match(F.css(r.container, r.items), /display: flex/, name);
});

test('push recipe emits margin', () => {
  const r = F.RECIPES['Push last item'];
  assert.match(F.css(r.container, r.items), /:nth-child\(3\) \{\n  margin-inline-start: auto;/);
});
