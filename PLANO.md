# Plano — Versão mínima da landing page do Hostel Fogo

## Contexto
O projeto só tem `BRIEFING.md` e `CLAUDE.md`. A estrutura completa tem 11 seções. O Pedro decidiu começar por uma **versão mínima** com 6 delas: 1, 2, 4, 5, 9 (sem mapa) e 11. Todo botão "Reservar" abre o WhatsApp com uma mensagem pronta. A seção 5 ganha uma calculadora "Simule sua estadia" que reaproveita a lógica do projeto `orcamento-pousada`.

**Status:** plano aprovado, nenhum código escrito ainda. As seções serão construídas **uma por vez**, quando o Pedro pedir.

## Regras gerais desta versão
- Escrever sempre **"hostel"** nos textos do site (nunca "pousada"). O `<title>` fica "Hostel Fogo – Praia do Rosa".
- Arquivos: `index.html`, `style.css`, `script.js` e a pasta `img/`. HTML, CSS e JS puros, CSS em rem e mobile first, JS comentado.
- Dados que faltarem entram como `[PREENCHER: descrição]`.

## WhatsApp (todos os botões "Reservar")
- Número do BRIEFING: `(90) 99892-3333` → no link fica `5590998923333` (55 = Brasil, 90 = DDD). **Atenção:** o DDD 90 não existe, ou seja, o número é fictício. Ele fica guardado num único lugar (uma constante no `script.js`) para ser trocado facilmente pelo número real.
- Formato do link: `https://wa.me/5590998923333?text=<mensagem codificada>`.
- Mensagem padrão: "Olá! Vim pelo site e quero reservar no Hostel Fogo. 🔥"
- Cada cartão de quarto manda uma mensagem própria, por exemplo: "Olá! Quero reservar o quarto compartilhado misto."
- **Por que o link vem pronto no HTML:** assim o botão funciona mesmo sem JavaScript. O JS só monta a mensagem da simulação, que muda conforme o que o visitante escolhe.
- Os links abrem em nova aba (`target="_blank" rel="noopener"`).

## Seções (em ordem)

### 1. Cabeçalho + menu — `<header>`, `<nav>`
- **Objetivo:** mostrar a marca e deixar a reserva sempre a um clique.
- **Conteúdo:** logo ou nome "Hostel Fogo", links âncora (Diferenciais, Quartos, Localização, Contato) e o botão "Reservar".
- **No celular:** menu hambúrguer, o primeiro JS do projeto (um botão com `aria-expanded` que abre e fecha a lista).

### 2. Abertura (hero) — `<section>` com o único `<h1>`
- **Objetivo:** dizer em 3 segundos o que é, onde fica e para quem.
- **Conteúdo:** título com a ideia de "hostel na Praia do Rosa para quem gosta de gente", subtítulo sobre conexões reais e alto-astral, botão "Reservar" e imagem de fundo `[PREENCHER: foto principal]`.

### 4. Diferenciais — `<section>`
- **Objetivo:** mostrar por que escolher o Fogo.
- **Conteúdo:** 3 cartões: **Bar no hostel**, **Festas e eventos culturais** (dança, capoeira, oficinas de arte) e **Pet friendly**.

### 5. Quartos + "Simule sua estadia" — `<section>`
- **Cartões de quarto**, cada um com "a partir de `[PREENCHER: preço]`" e o botão "Reservar este quarto":
  - Compartilhado misto: 2 quartos, 8 camas cada
  - Compartilhado feminino: 10 camas
  - Privativo casal com banheiro próprio: 3 quartos
  - Privativo casal com banheiro compartilhado: 2 quartos
- **Calculadora** (`<form>` com `<label>` em todos os campos):
  - Campos: tipo de quarto (`<select>`), noites (`<input type="number" min="1">`) e hóspedes (`<input type="number" min="1">`).
  - O resultado aparece num `<p aria-live="polite">`, para que leitores de tela anunciem o valor.
  - Embaixo, o botão **"Reservar esta simulação"** abre o WhatsApp com quarto, noites, hóspedes e valor estimado na mensagem.
- **Lógica**, adaptada de `orcamento-pousada/script.js` (função `calcularTotal`):
  - As diárias ficam num objeto no `script.js`, uma por tipo de quarto. Todas começam como `null` com o comentário `// [PREENCHER: diária do ...]`.
  - **Compartilhados:** total = diária por pessoa × hóspedes × noites.
  - **Privativos:** mesma lógica original. Cada hóspede acima de 2 soma R$ 40 por noite.
  - **Desconto:** 10% a partir de 7 noites, para todos os tipos.
  - **Validação** igual à original: se algum valor for ≤ 0, mostra "Preencha as noites e os hóspedes."
  - Se a diária ainda for `null`, mostra "Preço em breve — fale com a gente no WhatsApp".
  - Valor formatado com `toLocaleString("pt-BR", { style: "currency", currency: "BRL" })`, como no projeto antigo.
  - **Melhoria em relação ao original:** o cálculo roda no `submit` do formulário, e não só no clique do botão. Assim a tecla Enter também calcula. O `preventDefault()` impede que a página recarregue.
- **Confirmar com a cliente:** a taxa de R$ 40 por hóspede extra e o desconto de 10% vieram do projeto de estudo, não dela. No código, os dois ficam como constantes marcadas "confirmar com a cliente".

### 9. Localização (sem mapa) — `<section>`
- **Objetivo:** responder "onde fica e como chego".
- **Conteúdo:** "Praia do Rosa – Imbituba, SC", `[PREENCHER: endereço completo]`, `[PREENCHER: distância a pé até a praia]` e `[PREENCHER: como chegar]`, usando `<address>`.

### 11. Chamada final + rodapé — `<section>`, `<footer>`
- **Objetivo:** última chance de converter e mostrar os contatos.
- **Conteúdo:** frase final, botão "Reservar", WhatsApp, `[PREENCHER: Instagram]`, `[PREENCHER: e-mail]` e © Hostel Fogo.

## Ordem dos títulos
- `h1`: no hero.
- `h2`: um por seção.
- `h3`: em cada cartão.

## O que pedir à cliente agora
- Número real do WhatsApp
- Logo e foto principal
- Diária de cada tipo de quarto e se o compartilhado cobra por pessoa
- Se ela cobra hóspede extra no privativo, quanto, e quantas pessoas cabem no máximo
- Se ela dá desconto para estadias longas, de quanto e a partir de quantas noites
- Endereço, distância até a praia e como chegar
- Instagram e e-mail

## Ordem de construção (uma por vez, quando o Pedro pedir)
1. Seção 1 (cria `index.html`, `style.css`, `script.js` e `img/`)
2. Seção 2
3. Seção 4
4. Seção 5 (cartões, depois a calculadora)
5. Seção 9
6. Seção 11

## Verificação (a cada seção)
- Abrir o `index.html` no navegador e testar no modo celular (F12 → ícone de celular).
- Clicar em cada "Reservar" e conferir se o WhatsApp abre com a mensagem certa.
- Testar a calculadora:
  - 6 noites, 2 hóspedes, privativo → sem desconto
  - 7 noites → aplica 10%
  - 3 hóspedes no privativo → soma R$ 40 por noite
  - Campos vazios → mostra a mensagem de erro
- Navegar só com Tab. Conferir o `alt` das imagens, os labels dos campos e a ordem h1 → h2 → h3.
