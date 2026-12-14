// ===== Menu hambúrguer (celular) =====

// Pega o botão ☰ e a lista de links do menu
const menuBotao = document.querySelector(".menu-botao");
const menuLista = document.querySelector(".menu-lista");

// Abre ou fecha o menu.
// "aberto" = true abre, "aberto" = false fecha.
function definirMenu(aberto) {
  // Mostra ou esconde a lista (a classe "aberto" está no style.css)
  menuLista.classList.toggle("aberto", aberto);

  // aria-expanded avisa aos leitores de tela se o menu está aberto
  menuBotao.setAttribute("aria-expanded", aberto);

  // Troca o nome do botão para quem usa leitor de tela
  menuBotao.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
}

// Ao tocar no ☰: se estava fechado, abre; se estava aberto, fecha
menuBotao.addEventListener("click", function () {
  const estaAberto = menuBotao.getAttribute("aria-expanded") === "true";
  definirMenu(!estaAberto);
});

// Ao tocar num link do menu: a página vai até a seção e o menu fecha
menuLista.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    definirMenu(false);
  });
});


// ===== Calculadora "Simule sua estadia" (seção 5) =====

// Número do WhatsApp num lugar só: para trocar pelo número real, mude só aqui.
// (55 = Brasil, 90 = DDD. Atenção: o DDD 90 não existe, o número é fictício.)
const WHATSAPP_NUMERO = "5590998923333";

// Pega os elementos da calculadora
const simForm = document.querySelector("#simulador-form");
const campoQuarto = document.querySelector("#sim-quarto");
const campoHospedes = document.querySelector("#sim-hospedes");
const campoNoites = document.querySelector("#sim-noites");
const simResultado = document.querySelector("#sim-resultado");
const simReservar = document.querySelector("#sim-reservar");

// Guarda o link original do botão (o que está escrito no HTML, com a mensagem padrão).
// Assim a mensagem padrão não precisa ser repetida aqui no JavaScript.
const linkPadrao = simReservar.getAttribute("href");

// Monta o link do WhatsApp com uma mensagem.
// encodeURIComponent troca espaços, acentos e "!" por códigos que funcionam num link.
function linkWhatsApp(mensagem) {
  return "https://wa.me/" + WHATSAPP_NUMERO + "?text=" + encodeURIComponent(mensagem);
}

// Lê a diária de um quarto direto do cartão dele no HTML (atributo data-preco).
// Exemplo: lerDiaria("misto") procura <p class="quarto-preco" data-quarto="misto" data-preco="80">
function lerDiaria(quarto) {
  const cartaoPreco = document.querySelector('.quarto-preco[data-quarto="' + quarto + '"]');
  return Number(cartaoPreco.dataset.preco);
}

// A ÚNICA função de cálculo, serve para os 4 quartos.
// - Compartilhado: a diária é por pessoa, então multiplica pelos hóspedes.
// - Privativo: a diária é do quarto inteiro, então os hóspedes não mudam o valor.
// - A partir de 7 noites: 10% de desconto (paga 90% do total).
function calcularEstadia(diaria, tipo, hospedes, noites) {
  let total;
  if (tipo === "compartilhado") {
    total = diaria * hospedes * noites;
  } else {
    total = diaria * noites;
  }

  const temDesconto = noites >= 7;
  if (temDesconto) {
    total = total * 0.9;
  }

  // Devolve as duas informações juntas, num objeto
  return { total: total, temDesconto: temDesconto };
}

// Formata um número como dinheiro: 960 vira "R$ 960,00"
function formatarReais(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// Refaz as opções de hóspedes conforme o quarto escolhido.
// Compartilhado: de 1 até o máximo (data-max). Privativo: só "Até 2 pessoas".
function atualizarHospedes() {
  const opcaoQuarto = campoQuarto.selectedOptions[0];

  // Apaga as opções antigas
  campoHospedes.innerHTML = "";

  if (opcaoQuarto.dataset.tipo === "compartilhado") {
    const maximo = Number(opcaoQuarto.dataset.max);
    for (let i = 1; i <= maximo; i++) {
      // new Option(texto, valor) cria um <option>
      campoHospedes.add(new Option(String(i), String(i)));
    }
  } else {
    // Uma única opção, que fica selecionada por ser a única
    campoHospedes.add(new Option("Até 2 pessoas", "2"));
  }
}

// Apaga o resultado e volta o botão para a mensagem padrão.
// Usada quando a pessoa muda algum campo depois de calcular.
function limparResultado() {
  simResultado.textContent = "";
  simReservar.setAttribute("href", linkPadrao);
}

// Escreve "1 noite" ou "4 noites", "1 hóspede" ou "3 hóspedes"
function plural(quantidade, singular, pluralTexto) {
  return quantidade + " " + (quantidade === 1 ? singular : pluralTexto);
}

// Ao enviar o formulário (clicar em "Calcular" ou apertar Enter)
simForm.addEventListener("submit", function (evento) {
  // Impede a página de recarregar (o comportamento normal de um formulário)
  evento.preventDefault();

  // Noites: se estiver vazio, não for número ou for menor que 1, vira 1
  let noites = parseInt(campoNoites.value, 10);
  if (isNaN(noites) || noites < 1) {
    noites = 1;
  }
  campoNoites.value = noites; // mostra no campo o valor que foi usado

  const opcaoQuarto = campoQuarto.selectedOptions[0];
  const tipo = opcaoQuarto.dataset.tipo;
  const hospedes = Number(campoHospedes.value);
  const diaria = lerDiaria(campoQuarto.value);

  const resultado = calcularEstadia(diaria, tipo, hospedes, noites);
  const valorFormatado = formatarReais(resultado.total);

  // Mostra o resultado na tela (o aria-live faz o leitor de tela anunciar)
  let textoResultado = "Total estimado: " + valorFormatado;
  if (resultado.temDesconto) {
    textoResultado += " (desconto de 10% aplicado)";
  }
  simResultado.textContent = textoResultado;

  // Monta a mensagem do WhatsApp com os dados da simulação
  const textoHospedes = tipo === "privativo"
    ? "até 2 pessoas"
    : plural(hospedes, "hóspede", "hóspedes");
  const textoValor = resultado.temDesconto
    ? "valor estimado com 10% de desconto: " + valorFormatado
    : "valor estimado: " + valorFormatado;

  const mensagem = "Olá! Gostaria de reservar o quarto " + opcaoQuarto.dataset.nome +
    " para " + textoHospedes +
    ", por " + plural(noites, "noite", "noites") +
    " (" + textoValor + ").";

  simReservar.setAttribute("href", linkWhatsApp(mensagem));
});

// Resultado desatualizado: qualquer mudança num campo apaga o resultado.
// O evento "input" dispara ao digitar nas noites e ao trocar uma opção nos selects.
simForm.addEventListener("input", limparResultado);

// Ao trocar o tipo de quarto, as opções de hóspedes mudam
campoQuarto.addEventListener("change", atualizarHospedes);

// Monta as opções de hóspedes certas logo ao abrir a página
// (caso o navegador lembre um quarto escolhido antes de recarregar)
atualizarHospedes();
