
/*
  material.js
  MaterialAtípico - Biblioteca de materiais
  Integração com API REST
*/

document.addEventListener("DOMContentLoaded", () => {
  const usuarioLogado = exigirLogin();
  if (!usuarioLogado) return;

  const API_URL = "http://localhost:3000/api";

  const Store = window.MaterialAtipicoStore;

  if (!Store) {
    console.error(
      "materiais-store.js precisa ser carregado antes de material.js"
    );
    return;
  }

  const grid = document.getElementById("materials-grid");
  const resultadosTexto = document.getElementById("resultados-texto");
  const campoBusca = document.getElementById("campo-busca");
  const filtroCategoria = document.getElementById("filtro-categoria");
  const filtroTipo = document.getElementById("filtro-tipo");
  const cartoesCategoria = document.querySelectorAll(".category-card");

  if (!grid) {
    console.error("Elemento #materials-grid não encontrado.");
    return;
  }

  let materiaisDaAPI = [];
  let favoritosAPI = new Set();

  const estado = {
    busca: "",
    categoria: "",
    tipo: ""
  };

  const ROTULOS_CATEGORIA = Store.ROTULOS_CATEGORIA || {};
  const ROTULOS_TIPO = Store.ROTULOS_TIPO || {};

  function escaparHTML(valor) {
    return Store.escapeHtml(String(valor ?? ""));
  }

  function obterNomeCategoria(categoria) {
    return ROTULOS_CATEGORIA[categoria] || categoria || "Outros";
  }

  function obterNomeTipo(tipo) {
    return ROTULOS_TIPO[tipo] || tipo || "Material";
  }

  function obterMateriaisFiltrados() {
    const busca = estado.busca.toLowerCase().trim();

    return materiaisDaAPI.filter((material) => {
      const correspondeCategoria =
        !estado.categoria ||
        material.categoria === estado.categoria;

      const correspondeTipo =
        !estado.tipo ||
        material.tipo === estado.tipo;

      const textoPesquisa = [
        material.titulo,
        material.descricao,
        material.autor,
        material.categoria,
        material.tipo,
        ...(Array.isArray(material.tags) ? material.tags : [])
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const correspondeBusca =
        !busca || textoPesquisa.includes(busca);

      return (
        correspondeCategoria &&
        correspondeTipo &&
        correspondeBusca
      );
    });
  }

  function atualizarContadoresCategorias() {
    cartoesCategoria.forEach((cartao) => {
      const categoria = cartao.dataset.categoria;

      if (!categoria) return;

      const quantidade = materiaisDaAPI.filter(
        (material) => material.categoria === categoria
      ).length;

      const contador = cartao.querySelector(
        "[data-count], .category-count, .category-card-count"
      );

      if (contador) {
        contador.textContent = quantidade;
      }

      cartao.classList.toggle(
        "active",
        estado.categoria === categoria
      );
    });
  }

  function criarCartaoMaterial(material) {
    const id = String(material.id ?? "");
    const titulo = material.titulo || "Material sem título";
    const descricao = material.descricao || "Sem descrição disponível.";
    const categoria = obterNomeCategoria(material.categoria);
    const tipo = obterNomeTipo(material.tipo);

    const avaliacao = Number(material.avaliacao);
    const possuiAvaliacao =
      material.avaliacao !== null &&
      material.avaliacao !== undefined &&
      material.avaliacao !== "" &&
      Number.isFinite(avaliacao);

    const nota = possuiAvaliacao
      ? avaliacao.toFixed(1).replace(".", ",")
      : "Sem avaliação";

    const downloads = Number(material.downloads) || 0;

    const favoritado = favoritosAPI.has(id);

    const classeCoracao = favoritado
      ? "fa-solid fa-heart"
      : "fa-regular fa-heart";

    const data = material.criadoEm
      ? new Date(material.criadoEm)
      : null;

    const dataValida =
      data && !Number.isNaN(data.getTime());

    const tempo = dataValida
      ? Store.tempoRelativo(material.criadoEm)
      : "Data não informada";

    const cartao = document.createElement("article");
    cartao.className = "material-card";

    cartao.innerHTML = `
      <div class="material-card-content">

        <div class="material-card-header">
          <span class="material-category">
            ${escaparHTML(categoria)}
          </span>

          <button
            type="button"
            class="favorite-btn"
            data-favorito="${escaparHTML(id)}"
            aria-label="${
              favoritado
                ? "Remover dos favoritos"
                : "Favoritar material"
            }"
            title="${
              favoritado
                ? "Remover dos favoritos"
                : "Favoritar material"
            }"
          >
            <i class="${classeCoracao}"></i>
          </button>
        </div>

        <h3 class="material-title">
          ${escaparHTML(titulo)}
        </h3>

        <p class="material-description">
          ${escaparHTML(descricao)}
        </p>

        <div class="material-tags">
          <span class="material-type">
            ${escaparHTML(tipo)}
          </span>
        </div>

        <div class="material-info">
          <span>⭐ ${escaparHTML(nota)}</span>
          <span>⬇ ${downloads} downloads</span>
        </div>

        <div class="material-author">
          ${escaparHTML(material.autor || "Equipe MaterialAtípico")}
        </div>

        <div class="material-date">
          ${escaparHTML(tempo)}
        </div>

        <a
          class="material-view-btn"
          href="detalhesMaterial.html?id=${encodeURIComponent(id)}"
        >
          Ver mais →
        </a>

      </div>
    `;

    return cartao;
  }

  function renderizar() {
    const materiais = obterMateriaisFiltrados();

    grid.innerHTML = "";

    if (resultadosTexto) {
      resultadosTexto.textContent =
        `${materiais.length} ${
          materiais.length === 1
            ? "material encontrado"
            : "materiais encontrados"
        }`;
    }

    atualizarContadoresCategorias();

    if (materiais.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <p>Nenhum material encontrado.</p>
          <p>Tente alterar a pesquisa ou os filtros.</p>
        </div>
      `;
      return;
    }

    const fragmento = document.createDocumentFragment();

    materiais.forEach((material) => {
      fragmento.appendChild(criarCartaoMaterial(material));
    });

    grid.appendChild(fragmento);
  }

  function configurarFavoritos() {
    grid.addEventListener("click", async (evento) => {
      const botao = evento.target.closest(
        "[data-favorito]"
      );

      if (!botao) return;

      const id = botao.dataset.favorito;

      botao.disabled = true;
      let favoritado;
      try {
        const resultado = await MAApi.post('/favoritos/' + encodeURIComponent(id), {});
        favoritado = resultado.favorito;
        if (favoritado) favoritosAPI.add(id); else favoritosAPI.delete(id);
      } catch (erro) { alert('Erro ao favoritar: ' + erro.message); botao.disabled = false; return; }
      botao.disabled = false;

      const icone = botao.querySelector("i");

      if (icone) {
        icone.className = favoritado
          ? "fa-solid fa-heart"
          : "fa-regular fa-heart";
      }

      botao.setAttribute(
        "aria-label",
        favoritado
          ? "Remover dos favoritos"
          : "Favoritar material"
      );

      botao.title = favoritado
        ? "Remover dos favoritos"
        : "Favoritar material";
    });
  }

  function configurarBusca() {
    if (!campoBusca) return;

    campoBusca.addEventListener("input", () => {
      estado.busca = campoBusca.value;
      renderizar();
    });
  }

  function configurarFiltroCategoria() {
    if (filtroCategoria) {
      filtroCategoria.addEventListener("change", () => {
        estado.categoria = filtroCategoria.value;

        renderizar();
      });
    }

    cartoesCategoria.forEach((cartao) => {
      cartao.addEventListener("click", () => {
        const categoria = cartao.dataset.categoria;

        if (!categoria) return;

        estado.categoria =
          estado.categoria === categoria
            ? ""
            : categoria;

        if (filtroCategoria) {
          filtroCategoria.value = estado.categoria;
        }

        renderizar();
      });
    });
  }

  function configurarFiltroTipo() {
    if (!filtroTipo) return;

    filtroTipo.addEventListener("change", () => {
      estado.tipo = filtroTipo.value;
      renderizar();
    });
  }

  async function carregarMateriais() {
    grid.innerHTML = `
      <div class="empty-state">
        <p>Carregando materiais...</p>
      </div>
    `;

    try {
      const resposta = await fetch(
        `${API_URL}/materiais`,
        {
          method: "GET",
          headers: {
            Accept: "application/json"
          },
          cache: "no-store"
        }
      );

      console.log(
        "Status da API de materiais:",
        resposta.status
      );

      if (!resposta.ok) {
        throw new Error(
          `Erro HTTP ${resposta.status}`
        );
      }

      const dados = await resposta.json();

      if (!Array.isArray(dados)) {
        throw new Error(
          "A API não retornou uma lista de materiais."
        );
      }

      try {
        const salvos = await MAApi.get('/favoritos');
        favoritosAPI = new Set(salvos.map(m => String(m.id)));
      } catch (erro) { console.warn('Favoritos indisponíveis:', erro.message); }
      materiaisDaAPI = dados.filter(
        (material) =>
          material &&
          typeof material === "object" &&
          material.id !== undefined &&
          (!material.status || material.status === "aprovado")
      );

      console.log(
        "Materiais carregados da API:",
        materiaisDaAPI
      );

      renderizar();

    } catch (erro) {
      console.error(
        "Erro ao carregar materiais:",
        erro
      );

      materiaisDaAPI = [];

      if (resultadosTexto) {
        resultadosTexto.textContent =
          "Não foi possível carregar os materiais.";
      }

      grid.innerHTML = `
        <div class="empty-state">
          <p>Não foi possível conectar à API.</p>
          <p>
            Verifique se o back-end está funcionando
            em http://localhost:3000.
          </p>
        </div>
      `;
    }
  }

  configurarBusca();
  configurarFiltroCategoria();
  configurarFiltroTipo();
  configurarFavoritos();

  carregarMateriais();


});
