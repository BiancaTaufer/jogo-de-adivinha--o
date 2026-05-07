// ===== CONFIG INICIAL =====
let numeroSecreto;
let maxTentativas = 10;
let tentativasRestantes;
let jogoAtivo = true;

// Ranking
let rankingElemento = document.getElementById("ranking");

// Elementos
let mensagem = document.getElementById("mensagem");
let tentativas = document.getElementById("tentativas");
let input = document.getElementById("palpite");
let botaoChutar = document.querySelector("button");

// ===== ESCOLHER DIFICULDADE =====
function iniciarJogo(dificuldade = "medio") {
  if (dificuldade === "facil") {
    maxTentativas = 15;
  } else if (dificuldade === "dificil") {
    maxTentativas = 5;
  } else {
    maxTentativas = 10;
  }

  numeroSecreto = Math.floor(Math.random() * 100) + 1;
  tentativasRestantes = maxTentativas;
  jogoAtivo = true;

  mensagem.textContent = "Jogo iniciado!";
  tentativas.textContent = "Tentativas restantes: " + tentativasRestantes;

  input.disabled = false;
  input.value = "";
  botaoChutar.disabled = false;
}

// ===== FUNÇÃO DE CHUTE =====
function chutar() {
  if (!jogoAtivo) return;

  let palpite = parseInt(input.value);

  if (isNaN(palpite) || palpite < 1 || palpite > 100) {
    mensagem.textContent = "Digite um número válido entre 1 e 100!";
    return;
  }

  let diferenca = Math.abs(palpite - numeroSecreto);
  

  tentativasRestantes--;

tentativas.textContent = "Tentativas restantes: " + tentativasRestantes;

  // ===== ACERTO =====
  if (palpite === numeroSecreto) {
    mensagem.textContent = "🎉 Você acertou!";
    document.getElementById("somAcerto").play();
    finalizarJogo(true);
    return;
  }

  // ===== DICAS INTELIGENTES =====
  let dica = "";

  if (diferenca <= 5) {
    dica = "🔥 Muito quente!";
  } else if (diferenca <= 15) {
    dica = "🌡️ Quente";
  } else {
    dica = "❄️ Frio";
  }

  if (palpite < numeroSecreto) {
    mensagem.textContent = "🔼 É maior! " + dica;
  } else {
    mensagem.textContent = "🔽 É menor! " + dica;
  }

  document.getElementById("somErro").play();

  tentativas.textContent = "Tentativas restantes: " + (maxTentativas - 1);

  // ===== DERROTA =====
  if (tentativasRestantes === 0) {
    mensagem.textContent = "❌ Você perdeu! O número era " + numeroSecreto;
    finalizarJogo(false);
  }

  input.value = "";
}

// ===== FINALIZAR JOGO =====
function finalizarJogo(vitoria) {
  jogoAtivo = false;
  input.disabled = true;
  botaoChutar.disabled = true;

  if (vitoria) {
    let nome = prompt("Digite seu nome para o ranking:");

    let tentativasUsadas = maxTentativas - tentativasRestantes;

    let melhor = JSON.parse(localStorage.getItem("ranking")) || [];

    melhor.push({ nome: nome || "Anônimo", tentativas: tentativasUsadas });

    // Ordenar ranking
    melhor.sort((a, b) => a.tentativas - b.tentativas);

    // Salvar apenas top 5
    melhor = melhor.slice(0, 5);

    localStorage.setItem("ranking", JSON.stringify(melhor));

    mostrarRanking();
  }
}

// ===== MOSTRAR RANKING =====
function mostrarRanking() {
  let ranking = JSON.parse(localStorage.getItem("ranking")) || [];

  if (ranking.length === 0) {
    rankingElemento.textContent = "🏆 Nenhum recorde ainda";
    return;
  }

  rankingElemento.innerHTML = "🏆 Ranking:<br>";

  ranking.forEach((jogador, index) => {
    rankingElemento.innerHTML += `${index + 1}. ${jogador.nome} - ${jogador.tentativas} tentativas<br>`;
  });
}

// ===== REINICIAR =====
function reiniciarJogo() {
  iniciarJogo("medio");
}

// ===== INICIAR AO CARREGAR =====
window.onload = function () {
  iniciarJogo("medio");
  mostrarRanking();
};