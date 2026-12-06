
/*
  detalhesMaterial.js
  MaterialAtípico - Integração com a API

  Consulta:
  GET http://localhost:3000/api/materiais/:id
*/

document.addEventListener("DOMContentLoaded", async () => {
  const API_URL = "http://localhost:3000/api";

  // Verifica se o usuário está logado
  const usuarioLogado = exigirLogin();

  if (!usuarioLogado) {
    return;
  }

  // Exibe o nome do usuário no menu
  const navNome = document.getElementById("nav-usuario-nome");

  if (navNome) {
    navNome.textContent =
      `${usuarioLogado.nome} · ${usuarioLogado.tipo}`;
  }

  // Elementos da página
  const tituloEl = document.getElementById("material-titulo");
  const tagsEl = document.getElementById("material-tags");
  const descricaoEl = document.getElementById("material-descricao");
  const downloadBtn = document.getElementById("download-btn");

  const autorNomeEl = document.getElementById("author-nome");
  const autorTipoEl = document.getElementById("author-tipo");
  const autorBioEl = document.getElementById("author-bio");
  const autorMateriaisEl = document.getElementById(
    "author-stat-materiais"
  );
  const autorAvaliacaoEl = document.getElementById(
    "author-stat-avaliacao"
  );
  const autorVisitarLink = document.getElementById(
    "author-visitar-link"
  );

  const ratingMediaEl = document.getElementById("rating-media");
  const ratingEstrelasEl = document.getElementById("rating-estrelas");
  const ratingContagemEl = document.getElementById(
    "rating-contagem"
  );
  const ratingBarsEl = document.getElementById("rating-bars");

  const listaComentarios = document.getElementById(
    "lista-comentarios"
  );

  const favoritoBtn = document.getElementById(
    "fav-btn-detalhe"
  );

  const adminCard = document.getElementById(
    "admin-acoes-card"
  );

  // Lê o ID do material pela URL
  const parametros = new URLSearchParams(
    window.location.search
  );

  const idMaterial = parametros.get("id") || "seed-1";

  // Rótulos das categorias
  const categorias = {
    tea: "TEA",
    tdah: "TDAH",
    dislexia: "Dislexia",
    outros: "Outros"
  };

  // Rótulos dos tipos
  const tipos = {
    atividade: "Atividade",
    apostila: "Apostila",
    jogo: "Jogo",
    video: "Vídeo",
    pdf: "PDF",
    outro: "Outro"
  };

  // Evita inserir HTML vindo da API
  function escaparHTML(valor) {
    return String(valor ?? "").replace(
      /[&<>"']/g,
      (caractere) => {
        const entidades = {
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;"
        };

        return entidades[caractere];
      }
    );
  }

  // Formata a data
  function formatarData(data) {
    if (!data) {
      return "Data não informada";
    }

    const objetoData = new Date(data);

    if (Number.isNaN(objetoData.getTime())) {
      return "Data não informada";
    }

    return objetoData.toLocaleDateString("pt-BR");
  }

  // Converte uma nota em estrelas
  function textoEstrelas(nota) {
    const valor = Number(nota);

    if (!Number.isFinite(valor)) {
      return "☆☆☆☆☆";
    }

    const quantidade = Math.max(
      0,
      Math.min(5, Math.round(valor))
    );

    return "★".repeat(quantidade) +
      "☆".repeat(5 - quantidade);
  }

  // Desativa funcionalidades ainda não integradas
  function desativarFuncionalidadesPendentes() {

    if (downloadBtn) {
      downloadBtn.disabled = true;
      downloadBtn.title =
        "Download ainda não integrado à API";
      downloadBtn.style.opacity = "0.5";
      downloadBtn.style.cursor = "not-allowed";
    }

    const reviewBox = document.getElementById(
      "review-box"
    );



    if (adminCard) adminCard.style.display = "none";

    if (autorVisitarLink) {
      autorVisitarLink.style.display = "none";
    }
  }

  // Exibe o material recebido da API
  function renderizarMaterial(material) {
    console.log("Material recebido da API:", material);

    // Título
    if (tituloEl) {
      tituloEl.textContent =
        material.titulo || "Material sem título";
    }

    document.title =
      `${material.titulo || "Material"} - MaterialAtípico`;

    // Categoria, tipo e data
    const categoria =
      categorias[material.categoria] ||
      material.categoria ||
      "Outros";

    const tipo =
      tipos[material.tipo] ||
      material.tipo ||
      "Material";

    const data = formatarData(material.criadoEm);

    if (tagsEl) {
      tagsEl.innerHTML = `
        <span class="tag purple">
          ${escaparHTML(categoria)}
        </span>

        <span class="tag purple">
          ${escaparHTML(tipo)}
        </span>

        <span class="tag gray">
          ${escaparHTML(data)}
        </span>
      `;
    }

    // Descrição
    if (descricaoEl) {
      descricaoEl.innerHTML = "";

      const paragrafo = document.createElement("p");
      paragrafo.className = "description";
      paragrafo.textContent =
        material.descricao ||
        "Este material ainda não possui descrição.";

      descricaoEl.appendChild(paragrafo);

      if (material.instrucoes) {
        const instrucoes = document.createElement("p");
        instrucoes.className = "description";

        const titulo = document.createElement("strong");
        titulo.textContent = "Instruções de uso: ";

        instrucoes.appendChild(titulo);
        instrucoes.appendChild(
          document.createTextNode(material.instrucoes)
        );

        descricaoEl.appendChild(instrucoes);
      }
    }

    // Botão de download
    if (downloadBtn) {
      downloadBtn.textContent = material.arquivoNome
        ? `⬇ Baixar Material (${material.arquivoNome})`
        : "⬇ Baixar Material (PDF)";
    }

    // Autor
    if (autorNomeEl) {
      autorNomeEl.textContent =
        material.autor || "Equipe MaterialAtípico";
    }

    if (autorTipoEl) {
      autorTipoEl.textContent =
        material.base ? "Equipe MaterialAtípico" : "Autor";
    }

    if (autorBioEl) {
      autorBioEl.textContent = material.base
        ? "Conteúdo oficial da plataforma MaterialAtípico."
        : "Material compartilhado na plataforma.";
    }

    // Estatísticas do autor não estão na resposta da API
    if (autorMateriaisEl) {
      autorMateriaisEl.textContent = "—";
    }

    if (autorAvaliacaoEl) {
      autorAvaliacaoEl.textContent = "—";
    }

    // Avaliação geral do material
    const nota = Number(material.avaliacao);

    const possuiNota =
      material.avaliacao !== null &&
      material.avaliacao !== undefined &&
      material.avaliacao !== "" &&
      Number.isFinite(nota);

    if (ratingMediaEl) {
      ratingMediaEl.textContent = possuiNota
        ? nota.toFixed(1).replace(".", ",")
        : "—";
    }

    if (ratingEstrelasEl) {
      ratingEstrelasEl.textContent = possuiNota
        ? textoEstrelas(nota)
        : "☆☆☆☆☆";
    }

    // A API não forneceu quantidade/distribuição
    // de avaliações individuais
    if (ratingContagemEl) {
      ratingContagemEl.textContent =
        "Quantidade de avaliações indisponível";
    }

    if (ratingBarsEl) {
      ratingBarsEl.innerHTML = "";
    }

    // Comentários individuais ainda não estão integrados
    if (listaComentarios) {
      listaComentarios.innerHTML = `
        <p class="comentario-vazio">
          Os comentários serão exibidos após
          a integração das avaliações com a API.
        </p>
      `;
    }

    desativarFuncionalidadesPendentes();
    if(downloadBtn && material.temArquivo){downloadBtn.disabled=false;downloadBtn.title="Baixar arquivo";downloadBtn.style.opacity="1";downloadBtn.style.cursor="pointer";downloadBtn.onclick=()=>MAApi.baixar(material).catch(e=>alert(e.message));}
    configurarFavoritos();
    configurarAvaliacoes();
  }

  // Esconde partes que não podem ser usadas sem material
  function ocultarConteudoIndisponivel() {
    if (tagsEl) {
      tagsEl.innerHTML = "";
    }

    if (downloadBtn) {
      downloadBtn.style.display = "none";
    }

    if (favoritoBtn) {
      favoritoBtn.style.display = "none";
    }

    const ratingCard = document.querySelector(
      ".rating-card"
    );

    if (ratingCard) {
      ratingCard.style.display = "none";
    }

    const commentsCard = document.querySelector(
      ".comments-card"
    );

    if (commentsCard) {
      commentsCard.style.display = "none";
    }

    const authorCard = document.querySelector(
      ".author-card"
    );

    if (authorCard) {
      authorCard.style.display = "none";
    }

    if (adminCard) adminCard.style.display = "none";
  }

  // Material não encontrado
  function mostrarNaoEncontrado() {
    if (tituloEl) {
      tituloEl.textContent = "Material não encontrado";
    }

    if (descricaoEl) {
      descricaoEl.textContent =
        "Este material não foi encontrado. " +
        "Ele pode ter sido removido ou o link está incorreto.";
    }

    ocultarConteudoIndisponivel();
  }

  // Erro de conexão
  function mostrarErroConexao() {
    if (tituloEl) {
      tituloEl.textContent = "Erro ao carregar material";
    }

    if (descricaoEl) {
      descricaoEl.textContent =
        "Não foi possível conectar ao servidor. " +
        "Verifique se o back-end está funcionando " +
        "em http://localhost:3000.";
    }

    ocultarConteudoIndisponivel();
  }


  async function configurarFavoritos() {
    if (!favoritoBtn) return;
    const icone = document.getElementById('fav-icon-detalhe');
    function pintar(ativo) {
      favoritoBtn.classList.toggle('is-active', ativo);
      if (icone) icone.className = ativo ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
      favoritoBtn.title = ativo ? 'Remover dos favoritos' : 'Favoritar material';
    }
    try { const salvos = await MAApi.get('/favoritos'); pintar(salvos.some(m => String(m.id) === idMaterial)); }
    catch (e) { console.warn(e.message); }
    favoritoBtn.onclick = async () => {
      favoritoBtn.disabled = true;
      try { const r = await MAApi.post('/favoritos/' + encodeURIComponent(idMaterial), {}); pintar(r.favorito); }
      catch (e) { alert(e.message); }
      finally { favoritoBtn.disabled = false; }
    };
  }

  async function configurarAvaliacoes() {
    const id = encodeURIComponent(idMaterial);
    const estrelas = document.getElementById('review-stars');
    const rotulo = document.getElementById('review-stars-label');
    const comentario = document.getElementById('avaliacao-comentario');
    const enviar = document.getElementById('btn-enviar-avaliacao');
    const aviso = document.getElementById('aviso-avaliacao');
    let nota = 0;
    function pintar(n) {
      if (!estrelas) return;
      estrelas.querySelectorAll('button').forEach((b,i) => b.classList.toggle('preenchida', i < n));
      if (rotulo) rotulo.textContent = n ? `Sua nota: ${n} estrela(s)` : 'Toque em uma estrela para avaliar';
    }
    if (estrelas) {
      estrelas.replaceChildren();
      for (let i=1;i<=5;i++) {
        const b = document.createElement('button'); b.type='button'; b.className='estrela-input'; b.textContent='★';
        b.setAttribute('aria-label', i+' estrelas');
        b.onclick=()=>{ nota=i; pintar(i); }; estrelas.appendChild(b);
      }
    }
    async function atualizar() {
      const resumo = await MAApi.get('/materiais/'+id+'/avaliacoes');
      if (ratingMediaEl) ratingMediaEl.textContent = resumo.total ? resumo.media.toFixed(1) : '—';
      if (ratingEstrelasEl) ratingEstrelasEl.textContent = textoEstrelas(resumo.media);
      if (ratingContagemEl) ratingContagemEl.textContent = resumo.total + ' avaliações';
      if (ratingBarsEl) ratingBarsEl.innerHTML = [5,4,3,2,1].map(v=>{
        const q=resumo.distribuicao[v]||0, pct=resumo.total?Math.round(q/resumo.total*100):0;
        return `<div class="bar-item"><span>${v} ★</span><div class="bar"><div class="fill" style="width:${pct}%"></div></div><span class="count">${q}</span></div>`;
      }).join('');
      if (listaComentarios) {
        listaComentarios.replaceChildren();
        if (!resumo.avaliacoes.length) listaComentarios.textContent='Ainda não há avaliações.';
        for (const a of resumo.avaliacoes) {
          const el=document.createElement('div'); el.className='comment';
          const h=document.createElement('div'); h.className='comment-user'; h.textContent=a.usuarioId || 'Usuário';
          const t=document.createElement('p'); t.className='comment-text'; t.textContent=`${textoEstrelas(a.estrelas)} ${a.comentario || ''}`;
          el.append(h,t); listaComentarios.appendChild(el);
        }
      }
      const meuEmail = usuarioLogado.email;
      const minha = resumo.avaliacoes.find(a=>a.usuarioId===meuEmail);
      if (minha) { nota=minha.estrelas; pintar(nota); if(comentario) comentario.value=minha.comentario||''; }
    }
    try { await atualizar(); } catch(e) { console.warn('Avaliações:',e.message); }
    if (enviar) enviar.onclick=async()=>{
      if (!nota) { alert('Selecione de 1 a 5 estrelas.'); return; }
      enviar.disabled=true;
      try {
        await MAApi.put('/materiais/'+id+'/avaliacoes', {estrelas:nota, comentario:comentario?.value||''});
        await atualizar();
        if (aviso) { aviso.hidden=false; aviso.textContent='Avaliação enviada!'; }
      } catch(e) { alert('Erro ao avaliar: '+e.message); }
      finally { enviar.disabled=false; }
    };
  }

  // Carrega o material pelo ID
  async function carregarMaterial() {
    if (tituloEl) {
      tituloEl.textContent = "Carregando material...";
    }

    if (descricaoEl) {
      descricaoEl.textContent =
        "Aguarde enquanto buscamos os dados na API.";
    }

    try {
      const resposta = await fetch(
        `${API_URL}/materiais/${encodeURIComponent(idMaterial)}`,
        {
          method: "GET",
          headers: {
            Accept: "application/json", Authorization: "Bearer "+sessionStorage.getItem("ma_api_token")
          },
          cache: "no-store"
        }
      );

      console.log(
        "Status da API de detalhes:",
        resposta.status
      );

      if (resposta.status === 404) {
        mostrarNaoEncontrado();
        return;
      }

      if (!resposta.ok) {
        throw new Error(
          `Erro HTTP ${resposta.status}`
        );
      }

      const material = await resposta.json();

      if (
        !material ||
        typeof material !== "object" ||
        Array.isArray(material) ||
        !material.id
      ) {
        throw new Error(
          "Resposta inválida da API de materiais."
        );
      }

      // Não exibe conteúdo que não está aprovado,
      // salvo quando o usuário é o autor ou administrador.
      // Essa verificação no navegador é apenas visual;
      // o back-end também deve controlar o acesso.
      const ehDono =
        material.autorEmail &&
        usuarioLogado.email &&
        material.autorEmail === usuarioLogado.email;

      const administrador =
        typeof ehAdmin === "function" && ehAdmin();

      if (
        material.status &&
        material.status !== "aprovado" &&
        !ehDono &&
        !administrador
      ) {
        if (tituloEl) {
          tituloEl.textContent =
            material.status === "bloqueado"
              ? "Material bloqueado"
              : "Material em análise";
        }

        if (descricaoEl) {
          descricaoEl.textContent =
            "Este material ainda não está disponível publicamente.";
        }

        ocultarConteudoIndisponivel();
        return;
      }

      renderizarMaterial(material);

      console.log(
        "Detalhes integrados com sucesso!"
      );

    } catch (erro) {
      console.error(
        "Erro ao carregar detalhes:",
        erro
      );

      mostrarErroConexao();
    }
  }

  // Inicia a consulta
  await carregarMaterial();
});
