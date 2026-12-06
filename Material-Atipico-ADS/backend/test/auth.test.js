const test = require('node:test');
const assert = require('node:assert/strict');
const { gerarToken, lerToken } = require('../src/auth');

test('token válido pode ser verificado', () => {
  const token = gerarToken('teste@exemplo.com');
  assert.equal(lerToken(token).email, 'teste@exemplo.com');
});

test('tokens inválidos ou adulterados são rejeitados sem exceção', () => {
  const token = gerarToken('teste@exemplo.com');
  for (const invalido of [null, '', 'abc', 'a.b.c', '!!!.!!!',
    token + 'x', 'eyJleHAiOiIxIn0.invalid']) {
    assert.equal(lerToken(invalido), null);
  }
});
