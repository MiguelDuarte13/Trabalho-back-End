// Integração inicial: autenticação com a API Node.js.
// As demais páginas ainda usam armazenamento local e serão migradas separadamente.
const API_BASE = 'http://localhost:3000/api';
sessionStorage.removeItem(CHAVE_LOGADO);
sessionStorage.removeItem('ma_api_token');
function mostrarMsg(id, texto, tipo) {
  const el = document.getElementById(id);
  el.textContent = texto;
  el.className = 'form-msg ' + tipo;
  el.hidden = false;
}
async function enviar(caminho, dados) {
  let resposta;
  try {
    resposta = await fetch(API_BASE + caminho, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados)
    });
  } catch (_) {
    throw new Error('Não foi possível conectar à API. Inicie o back-end com npm start.');
  }
  const json = await resposta.json().catch(() => ({}));
  if (!resposta.ok) throw new Error(json.erro || (json.erros || []).join(', ') || 'Erro na requisição.');
  return json;
}
document.getElementById('btn-cadastro').addEventListener('click', async function () {
  const nome = document.getElementById('cad-nome').value.trim();
  const email = document.getElementById('cad-email').value.trim();
  const senha = document.getElementById('cad-senha').value;
  const confirma = document.getElementById('cad-confirma').value;
  const tipo = document.getElementById('cad-tipo').value;
  const termos = document.getElementById('termos').checked;
  if (!nome || !email || !senha || !tipo) return mostrarMsg('msg-cadastro', 'Preencha todos os campos.', 'erro');
  if (!document.getElementById('cad-email').checkValidity()) return mostrarMsg('msg-cadastro', 'Digite um email válido.', 'erro');
  if (senha !== confirma) return mostrarMsg('msg-cadastro', 'As senhas não coincidem.', 'erro');
  if (senha.length < 6) return mostrarMsg('msg-cadastro', 'Senha deve ter pelo menos 6 caracteres.', 'erro');
  if (!termos) return mostrarMsg('msg-cadastro', 'Aceite os termos para continuar.', 'erro');
  this.disabled = true;
  try {
    await enviar('/auth/cadastro', { nome, email, senha, tipo });
    mostrarMsg('msg-cadastro', 'Conta criada na API! Faça login.', 'sucesso');
    document.getElementById('radio-login').checked = true;
  } catch (erro) { mostrarMsg('msg-cadastro', erro.message, 'erro'); }
  finally { this.disabled = false; }
});
document.getElementById('btn-login').addEventListener('click', async function () {
  const email = document.getElementById('login-email').value.trim();
  const senha = document.getElementById('login-senha').value;
  if (!email || !senha) return mostrarMsg('msg-login', 'Preencha email e senha.', 'erro');
  if (!document.getElementById('login-email').checkValidity()) return mostrarMsg('msg-login', 'Digite um email válido.', 'erro');
  this.disabled = true;
  try {
    const { token, usuario } = await enviar('/auth/login', { email, senha });
    sessionStorage.setItem('ma_api_token', token);
    salvarUsuarioLogado(usuario);
    window.location.href = 'home-logado.html';
  } catch (erro) { mostrarMsg('msg-login', erro.message, 'erro'); }
  finally { this.disabled = false; }
});
