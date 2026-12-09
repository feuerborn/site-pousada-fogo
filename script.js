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
