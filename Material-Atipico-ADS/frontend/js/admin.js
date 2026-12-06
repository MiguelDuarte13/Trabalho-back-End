/* MaterialAtípico — painel administrativo integrado ao backend. */
document.addEventListener('DOMContentLoaded', () => {
  const usuario = exigirLogin();
  if (!usuario) return;
  if (!ehAdmin()) {
    alert('Essa página é restrita a administradores.');
    location.href = 'home-logado.html';
    return;
  }
  const API = window.MAApi;
  if (!API) { alert('api.js não foi carregado.'); return; }
  const Store = window.MaterialAtipicoStore;
  const $ = (id) => document.getElementById(id);
  const escape = (v) => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const data = (v) => v && !Number.isNaN(Date.parse(v)) ? new Date(v).toLocaleDateString('pt-BR') : '—';
  const erro = (e) => { console.error(e); alert(e.message || 'Erro ao acessar a API.'); };
  let materiais = [], mensagens = [], usuarios = [];
  if ($('nav-usuario-nome')) $('nav-usuario-nome').textContent = `${usuario.nome} · ${usuario.tipo}`;
  const abas = ['materiais','mensagens','usuarios'];
  function mostrarAba(nome) {
    abas.forEach(a => {
      if ($('aba-'+a)) $('aba-'+a).hidden = a !== nome;
      if ($('aba-btn-'+a)) $('aba-btn-'+a).classList.toggle('active', a === nome);
    });
  }
  abas.forEach(a => $('aba-btn-'+a)?.addEventListener('click', () => {
    mostrarAba(a);
    if (a === 'materiais') carregarMateriais();
    if (a === 'mensagens') carregarMensagens();
    if (a === 'usuarios') carregarUsuarios();
  }));
  const statusNome = {pendente:'Pendente', aprovado:'Aprovado', rejeitado:'Rejeitado', bloqueado:'Bloqueado'};
  const statusAcao = {aprovar:'aprovado', rejeitar:'rejeitado', bloquear:'bloqueado', desbloquear:'aprovado'};
  function atualizarContadores() {
    const counts = {pendente:0, aprovado:0, rejeitado:0};
    materiais.forEach(m => { if (counts[m.status] !== undefined) counts[m.status]++; });
    const campos = {
      'label-filtroTodos':`Todos (${materiais.length})`,
      'label-filtroPendentes':`Pendentes (${counts.pendente})`,
      'label-filtroAprovados':`Aprovados (${counts.aprovado})`,
      'label-filtroRejeitados':`Rejeitados (${counts.rejeitado})`,
      'topo-pendentes-count':counts.pendente,
      'status-total':materiais.length,
      'status-pendentes':counts.pendente,
      'status-aprovados':counts.aprovado,
      'status-rejeitados':counts.rejeitado
    };
    Object.entries(campos).forEach(([id,valor]) => { if ($(id)) $(id).textContent = valor; });
  }
  function linhaMaterial(m) {
    const s = m.status || 'pendente';
    const botoes = [];
    if (s === 'pendente') botoes.push(['aprovar','fa-check'],['rejeitar','fa-xmark']);
    if (s === 'aprovado') botoes.push(['bloquear','fa-lock']);
    if (s === 'bloqueado') botoes.push(['desbloquear','fa-lock-open']);
    botoes.push(['excluir','fa-trash']);
    const classe = {aprovar:'aprovar',rejeitar:'rejeitar',bloquear:'bloquear',desbloquear:'desbloquear',excluir:'excluir'};
    return `<tr class="row row${escape(s.charAt(0).toUpperCase()+s.slice(1))}">
      <td><div class="materialInfo"><div class="materialIcone"></div><span>${escape(m.titulo)}</span></div></td>
      <td data-label="Autor"><i class="fa-regular fa-user iconAutor"></i> ${escape(m.autor || 'Desconhecido')}</td>
      <td data-label="Categoria">${escape(Store?.ROTULOS_CATEGORIA?.[m.categoria] || m.categoria)}</td>
      <td data-label="Tipo">${escape(Store?.ROTULOS_TIPO?.[m.tipo] || m.tipo)}</td>
      <td data-label="Data"><i class="fa-regular fa-calendar iconData"></i> ${escape(data(m.criadoEm))}</td>
      <td data-label="Status"><span class="status ${escape(s)}">${escape(statusNome[s] || s)}</span></td>
      <td data-label="Ações"><div class="acoes">
        <a href="adminrevisao.html?id=${encodeURIComponent(m.id)}" title="Visualizar"><button type="button" class="visualizar" title="Visualizar"><i class="fa-regular fa-eye"></i></button></a>
        ${botoes.map(([acao,icone]) => `<button type="button" class="${classe[acao]}" data-acao="${acao}" data-id="${escape(m.id)}" title="${acao}"><i class="fa-solid ${icone}"></i></button>`).join('')}
      </div></td></tr>`;
  }
  function renderMateriais() {
    const tbody = $('tbody-materiais'); if (!tbody) return;
    tbody.innerHTML = materiais.length ? materiais.map(linhaMaterial).join('') : '<tr class="row"><td colspan="7" style="text-align:center;color:#888;padding:24px">Nenhum material enviado ainda.</td></tr>';
    atualizarContadores();
  }
  async function carregarMateriais() {
    try {
      if ($('tbody-materiais')) $('tbody-materiais').innerHTML = '<tr><td colspan="7">Carregando materiais...</td></tr>';
      materiais = await API.get('/admin/materiais');
      if (!Array.isArray(materiais)) throw new Error('Resposta inválida da API de materiais.');
      renderMateriais();
    } catch (e) {
      if ($('tbody-materiais')) $('tbody-materiais').innerHTML = `<tr><td colspan="7">${escape(e.message)}</td></tr>`;
      erro(e);
    }
  }
  $('tbody-materiais')?.addEventListener('click', async e => {
    const botao = e.target.closest('button[data-acao]'); if (!botao) return;
    const {id,acao} = botao.dataset;
    const m = materiais.find(x => String(x.id) === id);
    if (!m) return;
    if (acao === 'excluir' && !confirm(`Excluir "${m.titulo}" definitivamente? Essa ação não pode ser desfeita.`)) return;
    botao.disabled = true;
    try {
      if (acao === 'excluir') await API.del('/materiais/'+encodeURIComponent(id));
      else await API.patch('/materiais/'+encodeURIComponent(id)+'/status', {status:statusAcao[acao]});
      await carregarMateriais();
    } catch (e) { botao.disabled = false; erro(e); }
  });
  function linhaMensagem(m) {
    return `<tr class="row"><td data-label="De"><strong>${escape(m.nome)}</strong><br><small>${escape(m.email)}</small></td>
      <td data-label="Assunto">${escape(m.assunto || '—')}</td><td data-label="Mensagem">${escape(m.mensagem)}</td>
      <td data-label="Data"><i class="fa-regular fa-calendar iconData"></i> ${escape(data(m.criadoEm))}</td>
      <td data-label="Status"><span class="status ${m.lida?'aprovado':'pendente'}">${m.lida?'Lida':'Não lida'}</span></td>
      <td data-label="Ações"><div class="acoes">${m.lida?'':`<button type="button" class="aprovar" data-mensagem-id="${escape(m.id)}" title="Marcar como lida"><i class="fa-solid fa-check"></i></button>`}</div></td></tr>`;
  }
  async function carregarMensagens() {
    try {
      mensagens = await API.get('/admin/mensagens');
      $('tbody-mensagens').innerHTML = mensagens.length ? mensagens.map(linhaMensagem).join('') : '<tr class="row"><td colspan="6" style="text-align:center;padding:24px">Nenhuma mensagem recebida ainda.</td></tr>';
      const badge = $('badge-mensagens-nao-lidas');
      if (badge) { const n = mensagens.filter(m => !m.lida).length; badge.textContent=n; badge.hidden=n===0; }
    } catch (e) { erro(e); }
  }
  $('tbody-mensagens')?.addEventListener('click', async e => {
    const btn=e.target.closest('[data-mensagem-id]'); if(!btn)return;
    btn.disabled=true;
    try { await API.patch('/admin/mensagens/'+encodeURIComponent(btn.dataset.mensagemId)+'/lida',{}); await carregarMensagens(); }
    catch(e) {btn.disabled=false; erro(e);}
  });
  const iniciais = nome => String(nome||'?').split(' ').slice(0,2).map(p=>p[0]?.toUpperCase()||'').join('');
  function abrirPerfil(u) {
    const modal=$('modal-perfil-usuario'); if(!modal)return;
    const campos={'modal-perfil-iniciais':iniciais(u.nome),'modal-perfil-nome':u.nome,'modal-perfil-tipo':u.tipo||'','modal-perfil-email':u.email,'modal-perfil-bio':u.biografia||'Sem bio.','modal-perfil-materiais':u.totalMateriais??0,'modal-perfil-cadastro':data(u.criadoEm)};
    Object.entries(campos).forEach(([id,v])=>{if($(id))$(id).textContent=v;});
    modal.style.display='flex';
  }
  async function carregarUsuarios() {
    try {
      usuarios=await API.get('/admin/usuarios');
      const badge=$('badge-usuarios-count'); if(badge){badge.textContent=usuarios.length;badge.hidden=!usuarios.length;}
      $('tbody-usuarios').innerHTML=usuarios.length?usuarios.map(u=>`<tr class="row">
        <td><div class="usuario-info"><div class="usuario-avatar">${escape(iniciais(u.nome))}</div><span>${escape(u.nome)}</span></div></td>
        <td data-label="Email">${escape(u.email)}</td><td data-label="Tipo">${escape(u.tipo||'—')}</td>
        <td data-label="Cadastro"><i class="fa-regular fa-calendar iconData"></i> ${escape(data(u.criadoEm))}</td>
        <td data-label="Status"><span class="status ${u.bloqueada?'conta-bloqueada':'conta-ativa'}">${u.bloqueada?'Bloqueado':'Ativo'}</span></td>
        <td data-label="Materiais">${Number(u.totalMateriais)||0}</td>
        <td data-label="Ações"><div class="acoes">
          <button class="ver-perfil" data-user-acao="ver" data-email="${escape(u.email)}" title="Ver perfil"><i class="fa-regular fa-eye"></i></button>
          <button class="${u.bloqueada?'desbloquear':'bloquear'}" data-user-acao="bloqueio" data-email="${escape(u.email)}" title="${u.bloqueada?'Desbloquear':'Bloquear'}"><i class="fa-solid fa-${u.bloqueada?'lock-open':'lock'}"></i></button>
          <button class="excluir" data-user-acao="excluir" data-email="${escape(u.email)}" title="Excluir"><i class="fa-solid fa-trash"></i></button>
        </div></td></tr>`).join(''):'<tr class="row"><td colspan="7">Nenhum usuário cadastrado ainda.</td></tr>';
    } catch(e){erro(e);}
  }
  $('tbody-usuarios')?.addEventListener('click',async e=>{
    const btn=e.target.closest('[data-user-acao]');if(!btn)return;
    const u=usuarios.find(x=>x.email===btn.dataset.email);if(!u)return;
    const acao=btn.dataset.userAcao;
    if(acao==='ver'){abrirPerfil(u);return;}
    if(acao==='excluir'&&!confirm(`Excluir a conta de "${u.nome}" definitivamente?`))return;
    btn.disabled=true;
    try {
      const path='/admin/usuarios/'+encodeURIComponent(u.email);
      if(acao==='excluir')await API.del(path);
      else await API.patch(path+'/bloqueio',{bloqueada:!u.bloqueada});
      await carregarUsuarios();
    }catch(e){btn.disabled=false;erro(e);}
  });
  $('modal-perfil-fechar')?.addEventListener('click',()=>{if($('modal-perfil-usuario'))$('modal-perfil-usuario').style.display='none';});
  $('modal-perfil-usuario')?.addEventListener('click',e=>{if(e.target===$('modal-perfil-usuario'))e.target.style.display='none';});
  carregarMateriais();
  carregarMensagens();
});
