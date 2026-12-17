# Hostel Fogo — landing page

Landing page para um hostel fictício na Praia do Rosa (SC).

🔗 Ver o site: https://feuerborn.github.io/site-pousada-fogo

## Como foi feito
HTML, CSS e JavaScript, construído com o Claude Code e revisado por mim.

## O que deu errado e como resolvi

- **Commit misturado:** um `git add .` juntou o briefing e a seção dos quartos no mesmo commit → `git reset HEAD~1` desfez o commit sem perder nada, e refiz em dois commits separados.
- **Primeiro pedido vago** ("adequada para celular", "já deixei na espera", nomes diferentes dos do plano) → aprendi a estrutura em 5 blocos: objetivo, contexto, restrições, critério de pronto e modo de trabalho.
- **O JavaScript do menu era difícil de entender só lendo** → destravei fazendo experimentos no console (`definirMenu(true)`, o "bilhete" do `aria-expanded`).