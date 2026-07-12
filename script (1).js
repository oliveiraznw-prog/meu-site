// ---- Botão contador ----
let cliques = 0;
const botaoContador = document.getElementById("botaoContador");

botaoContador.addEventListener("click", function () {
  cliques = cliques + 1;
  botaoContador.textContent = "Cliquei " + cliques + " vezes";
});

// ---- Botão que muda a cor de fundo ----
const cores = ["#f2f2f2", "#dbeafe", "#fef3c7", "#dcfce7", "#fee2e2"];
let corAtual = 0;
const botaoCor = document.getElementById("botaoCor");

botaoCor.addEventListener("click", function () {
  corAtual = (corAtual + 1) % cores.length;
  document.body.style.backgroundColor = cores[corAtual];
});

// ---- Formulário de saudação ----
const botaoSaudacao = document.getElementById("botaoSaudacao");
const campoNome = document.getElementById("campoNome");
const saudacao = document.getElementById("saudacao");

botaoSaudacao.addEventListener("click", function () {
  const nome = campoNome.value.trim();
  if (nome === "") {
    saudacao.textContent = "Digite seu nome antes de enviar!";
  } else {
    saudacao.textContent = "Olá, " + nome + "! Bem-vindo ao site. 👋";
  }
});
