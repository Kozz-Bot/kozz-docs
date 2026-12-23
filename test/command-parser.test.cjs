const assert = require('node:assert/strict');
const {test} = require('node:test');
const {parse} = require('../src/components/CommandPlayground/gatewayParser.ts');

const cases = [
  ['!agenda criar Café da equipe --sala Sala Azul --vagas 007 --avisar', 'criar', 'Café da equipe', 'criar Café da equipe', {sala: 'Sala Azul', vagas: 7, avisar: true}],
  ['!agenda create Team coffee --room Blue Room --seats 007 --notify', 'create', 'Team coffee', 'create Team coffee', {room: 'Blue Room', seats: 7, notify: true}],
  ['!agenda', 'default', null, '', null],
  ['/agenda default Café da equipe', 'default', 'Café da equipe', 'Café da equipe', null],
  ['/agenda default Team coffee', 'default', 'Team coffee', 'Team coffee', null],
  ['!agenda --avisar false', 'default', null, '', {avisar: false}],
  ['!agenda --notify false', 'default', null, '', {notify: false}],
  ['!agenda --avisar', 'default', null, '', {avisar: true}],
  ['!agenda 20', '20', null, '20', null],
  ['!agenda default 20', 'default', '20', '20', null],
  ['!agenda --vagas 20', 'default', null, '', {vagas: 20}],
  ['!agenda --sala=Azul', 'default', null, '', {'sala=Azul': true}],
  ['!agenda --sala "Sala Azul"', 'default', null, '', {sala: '"Sala Azul"'}],
  ['!agenda --vagas Infinity', 'default', null, '', {vagas: Infinity}],
];

for (const [input, method, immediateArg, query, namedArgs] of cases) {
  test(`parses ${input}`, () => {
    const parsed = parse(input);
    assert.equal(parsed.isError, false);
    assert.equal(parsed.index, Buffer.byteLength(input));
    assert.deepEqual(parsed.result, {module: 'agenda', method, immediateArg, query, namedArgs});
  });
}

test('does not parse ordinary text or a prefix without a module', () => {
  for (const input of ['', 'agenda', ' !agenda', '!', '/ ']) {
    assert.equal(parse(input).isError, true, input);
  }
});

test('reports unparsed input using a UTF-8 byte offset', () => {
  const input = '!agenda criar Café ☕ --';
  const parsed = parse(input);
  assert.equal(parsed.isError, false);
  assert.equal(parsed.result.immediateArg, 'Café ☕');
  assert.equal(Buffer.from(input).subarray(parsed.index).toString(), '--');
});