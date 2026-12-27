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

test('shorthand css, tailwind and html', () => {
  const items = [{ 'flex-grow': '1', 'flex-basis': '200px' }, { 'align-self': 'center' }];
  assert.equal(F.cssShort({ gap: '8px' }, items, '.row'), '.row {\n  display: flex;\n  gap: 8px;\n}\n\n.row > :nth-child(1) {\n  flex: 1 1 200px;\n}\n\n.row > :nth-child(2) {\n  align-self: center;\n}');
  const tw = F.tailwind({ 'flex-direction': 'column', 'justify-content': 'space-between', gap: '16px' }, [{ 'flex-grow': '1' }, { 'flex-shrink': '0', 'flex-basis': '200px', 'margin-inline-start': 'auto' }, { order: '-1' }]);
  assert.equal(tw.container, 'flex flex-col justify-between gap-4');
  assert.deepEqual(tw.items, ['grow', 'shrink-0 basis-[200px] ms-auto', '-order-1']);
  assert.equal(F.tailwind({ gap: '6px' }, []).container, 'flex gap-[6px]');
  assert.equal(F.html(2, '.nav'), '<div class="nav">\n  <div>Item 1</div>\n  <div>Item 2</div>\n</div>');
  assert.match(F.html(2, '', tw), /<div class="flex flex-col/);
});

test('challenges and share links', () => {
  const ch = F.CHALLENGES[0];
  assert.deepEqual(F.check({ 'justify-content': 'center' }, ch.goal), { done: false, left: 1 });
  assert.deepEqual(F.check({ 'justify-content': 'center', 'align-items': 'center' }, ch.goal), { done: true, left: 0 });
  const back = F.unpack('#' + F.pack({ 'justify-content': 'center', 'flex-direction': 'row' }, [{ 'flex-grow': '2' }, { 'flex-basis': 'evil;}' }]));
  assert.deepEqual(back, { container: { 'justify-content': 'center' }, items: [{ 'flex-grow': '2' }, {}] });
  assert.equal(F.unpack('#nope'), null);
  assert.ok(Object.keys(F.RECIPES).length >= 9);
});
