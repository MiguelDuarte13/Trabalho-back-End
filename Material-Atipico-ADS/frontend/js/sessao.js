/*
  sessao.js
  Fonte única de verdade para usuários e sessão.
  Usado por: auth.js (login.html) e por toda página logada
  (home-logado, criar, meus-materiais, perfil, configuracoes, material,
  detalhesMaterial, materiais-salvos).
*/

const CHAVE_USUARIOS = 'ma_usuarios';
const CHAVE_LOGADO   = 'ma_usuario_logado';

// Lista completa de usuários cadastrados (localStorage = persiste entre sessões)
function getUsuarios() {
  return JSON.parse(localStorage.getItem(CHAVE_USUARIOS) || '[]');
}

function salvarUsuarios(lista) {
  localStorage.setItem(CHAVE_USUARIOS, JSON.stringify(lista));
}

// Usuário da aba atual (sessionStorage = some ao fechar a aba / trocar de conta)
function obterUsuarioLogado() {
  return JSON.parse(sessionStorage.getItem(CHAVE_LOGADO) || 'null');
}

function salvarUsuarioLogado(usuario) {
  sessionStorage.setItem(CHAVE_LOGADO, JSON.stringify(usuario));
}

// Bloqueia a página se não houver usuário logado; redireciona para login.
function exigirLogin() {
  const usuario = obterUsuarioLogado();
  if (!usuario || !sessionStorage.getItem("ma_api_token")) {
    window.location.href = 'login.html';
    return null;
  }
  return usuario;
}

// Atualiza campos do usuário logado tanto na sessão atual quanto na lista
// persistida (ma_usuarios), casando pelo email.
function atualizarUsuarioLogado(patch) {
  const atual = obterUsuarioLogado();
  if (!atual) return null;

  const usuarios = getUsuarios();
  const indice = usuarios.findIndex((u) => u.email === atual.email);
  if (indice !== -1) {
    usuarios[indice] = { ...usuarios[indice], ...patch };
    salvarUsuarios(usuarios);
  }

  const novoLogado = { ...atual, ...patch };
  delete novoLogado.senha; // sessão nunca guarda senha
  salvarUsuarioLogado(novoLogado);
  return novoLogado;
}

function logout() {
  sessionStorage.removeItem(CHAVE_LOGADO);
  sessionStorage.removeItem('ma_api_token');
  window.location.href = 'login.html';
}

function ehAdmin() {
  const usuario = obterUsuarioLogado();
  return !!usuario && usuario.tipo === 'Admin';
}

// A conta administrativa deve ser gerenciada no back-end.
// Não criar credenciais administrativas no navegador.

// Esconde o item "Admin" da sidebar pra quem não é admin (roda em toda página logada).
document.addEventListener('DOMContentLoaded', () => {
  const linkAdmin = document.getElementById('sidebar-admin-link');
  if (linkAdmin && !ehAdmin()) linkAdmin.remove();
});

document.addEventListener('DOMContentLoaded',()=>{document.querySelectorAll('.avatar-dropdown-item--danger').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();logout();}));});
