// Token assinado (HMAC-SHA256) no formato  base64url(payload).assinatura
const crypto = require('crypto');
const SEGREDO = process.env.TOKEN_SECRET || crypto.randomBytes(32).toString('hex');
const VALIDADE_MS = 8 * 60 * 60 * 1000; // 8h

const b64 = (s) => Buffer.from(s).toString('base64url');
const assina = (p) => crypto.createHmac('sha256', SEGREDO).update(p).digest('base64url');

function gerarToken(email) {
  const payload = b64(JSON.stringify({ email, exp: Date.now() + VALIDADE_MS }));
  return `${payload}.${assina(payload)}`;
}

function lerToken(token) {
  if (typeof token !== 'string') return null;
  const partes = token.split('.');
  if (partes.length !== 2) return null;
  const [payload, assinatura] = partes;
  if (!payload || !assinatura) return null;
  try {
    const esperado = Buffer.from(assina(payload));
    const recebido = Buffer.from(assinatura);
    if (recebido.length !== esperado.length ||
        !crypto.timingSafeEqual(recebido, esperado)) return null;
    const dados = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!dados || typeof dados.email !== 'string' ||
        !Number.isFinite(dados.exp) || dados.exp <= Date.now()) return null;
    return dados;
  } catch {
    return null; // token malformado nunca deve derrubar a API
  }
}

module.exports = { gerarToken, lerToken };
