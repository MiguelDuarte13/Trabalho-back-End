// ── PÁGINA DE CONTATO ──────────────────────────────────────────
// Salva a mensagem pra fila de revisão do admin (aba "Mensagens" em admin.html).

const CHAVE_MENSAGENS = "ma_mensagens_contato";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form-contato");
  if (!form) return;

  form.addEventListener("submit", async function (evento) {
    evento.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const assunto = document.getElementById("assunto").value;
    const mensagem = document.getElementById("mensagem").value.trim();

    if (!nome || !email || !mensagem) {
      mostrarMsg("Preencha nome, email e mensagem.", "erro");
      return;
    }

    try {
      await MAApi.post('/contato', { nome, email, assunto: assunto === 'Selecione um assunto' ? '' : assunto, mensagem });
    } catch (erro) { mostrarMsg(erro.message, 'erro'); return; }

    mostrarMsg("Mensagem enviada! Nossa equipe vai responder em breve.", "sucesso");
    form.reset();
  });

  function mostrarMsg(texto, tipo) {
    const el = document.getElementById("msg-contato");
    if (!el) return;
    el.textContent = texto;
    el.style.color = tipo === "erro" ? "#dc2626" : "#16a34a";
    el.style.fontWeight = "600";
    el.hidden = false;
  }
});
