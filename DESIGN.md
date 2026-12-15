---
name: Atlas da Guerra do Açúcar
description: Caderno de estudo em forma de atlas holandês do século XVII aberto na mesa, prancha gravada à esquerda e comentário à direita.
colors:
  carmim: "#ad3b33"
  violeta: "#6c4a8c"
  verdete: "#3f7f4a"
  ocre: "#bf8526"
  laranja-orange: "#d4711f"
  anil: "#3d4f95"
  azul-turco: "#24767e"
  tinta-sepia: "#33231a"
  tinta-media: "#5e4a37"
  tinta-esmaecida: "#776350"
  fio-de-regua: "#b9a582"
  papel-de-trapo: "#f2e8cf"
  papel-fundo: "#e8dbbb"
  mar: "#ece2c6"
  terra: "#f5eddb"
  mesa: "#d9ccb0"
  capa-de-couro: "#5c2a1f"
  capa-borda: "#3d1a12"
  mesa-noite: "#100d0a"
  papel-queimado: "#2a2119"
  mar-noite: "#231b14"
  terra-noite: "#2f251b"
  tinta-vela: "#ecdfc2"
  carmim-vela: "#e0674f"
typography:
  display:
    fontFamily: "IM Fell English, EB Garamond, Georgia, serif"
    fontSize: "clamp(30px, 3vw, 44px)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.005em"
  headline:
    fontFamily: "IM Fell English, EB Garamond, Georgia, serif"
    fontSize: "28px"
    fontWeight: 400
    lineHeight: 1.2
  title:
    fontFamily: "IM Fell English, EB Garamond, Georgia, serif"
    fontSize: "clamp(16px, 1.7vw, 24px)"
    fontWeight: 400
    lineHeight: 1.12
  subtitle:
    fontFamily: "IM Fell English, EB Garamond, Georgia, serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.4
  body:
    fontFamily: "EB Garamond, Georgia, serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.62
  body-small:
    fontFamily: "EB Garamond, Georgia, serif"
    fontSize: "15.5px"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "IM Fell English SC, IM Fell English, Georgia, serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.04em"
  label-section:
    fontFamily: "IM Fell English SC, IM Fell English, Georgia, serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "0.07em"
  map-place:
    fontFamily: "IM Fell English, Georgia, serif"
    fontSize: "25px"
    fontWeight: 400
    lineHeight: 1
  map-sea:
    fontFamily: "IM Fell English, Georgia, serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.32em"
rounded:
  tinta: "2px"
  folha: "3px"
  folha-pe: "4px"
  capa: "6px"
  capa-pe: "8px"
spacing:
  fio: "6px"
  linha: "12px"
  bloco: "22px"
  secao: "30px"
  pagina-topo: "clamp(18px, 2.6vw, 40px)"
  pagina-lado: "clamp(18px, 3vw, 48px)"
  pagina-pe: "64px"
components:
  botao-virar-folha:
    textColor: "{colors.tinta-sepia}"
    typography: "{typography.subtitle}"
    padding: "4px 2px"
  botao-virar-folha-hover:
    textColor: "{colors.carmim}"
  barra-virar-folha:
    backgroundColor: "{colors.papel-de-trapo}"
    padding: "12px 8px 14px"
  cartela:
    backgroundColor: "{colors.papel-de-trapo}"
    textColor: "{colors.tinta-sepia}"
    typography: "{typography.title}"
    padding: "9px 16px 10px"
  dica:
    backgroundColor: "{colors.papel-de-trapo}"
    textColor: "{colors.tinta-sepia}"
    typography: "{typography.body-small}"
    padding: "10px 12px 11px"
    width: "300px"
  entrada-do-indice:
    textColor: "{colors.tinta-sepia}"
    rounded: "{rounded.tinta}"
    padding: "7px 4px"
  entrada-do-indice-atual:
    textColor: "{colors.carmim}"
  cabeca-corrida:
    textColor: "{colors.tinta-esmaecida}"
    typography: "{typography.label}"
  amostra-de-cor:
    width: "26px"
    height: "16px"
  amostra-de-ponto:
    rounded: "50%"
    size: "14px"
---

# Design System: Atlas da Guerra do Açúcar

## Overview

**Creative North Star: "O Atlas Aberto na Mesa"**

O sistema é um atlas holandês do século XVII aberto sobre a mesa de estudo. A tela inteira é um objeto: uma mesa de papel envelhecido, sobre ela um livro encadernado em couro, e dentro dele uma folha dupla. A página da esquerda (verso) traz a prancha gravada, com moldura de esquadria, cartela, rosa dos ventos e mares letreados em latim; a página da direita (recto) traz o comentário, aberto por uma capitular em carmim. Virar a folha é a única navegação principal; o índice das pranchas fica abaixo do livro, numa folha solta.

A materialidade é de gravura colorida à mão: tinta sépia-ferro para tudo que é traço, papel de trapo creme com grão de ruído, e cor só em aguadas transparentes sobre a terra, reforçadas por uma faixa mais forte por dentro da fronteira, como o contorno pintado à mão dos atlas de Blaeu. A densidade é de livro, não de painel: uma coluna de leitura de 62ch, ritmo vertical de 22px, nenhum cartão, nenhum ícone de interface. No escuro é a mesma prancha à luz de vela: papel queimado, tinta clara, aguadas mais luminosas.

O mundo recusa o painel de aplicativo com cartões e o artigo de blog com mapa embutido. Todo elemento novo precisa existir num atlas impresso antes de existir aqui.

**Key Characteristics:**
- Folha dupla: mapa à esquerda (1.08fr), comentário à direita (.92fr), dobra marcada por sombra interna; empilhado abaixo de 900px.
- Cor só como aguada de território; a interface em si é tinta e papel.
- Duas famílias: IM Fell English (gravada, títulos e rótulos) e EB Garamond (comentário).
- Peças de atlas como componentes: cabeça corrida, fólio, cartela, esquadria de graus, rosa dos ventos, capitular, fio de régua.
- Movimento só para virar a folha e abrir a dica; tudo some com redução de movimento.

## Colors

Papel creme e tinta sépia-ferro carregam a página; sete aguadas de iluminador pintam os territórios e nada mais.

### Primary
- **Carmim** (#ad3b33; à luz de vela #e0674f): a única cor que também atua na interface. Capitular do comentário, links, contorno de foco, seleção de texto (28% sobre transparente), hover dos botões de virar a folha e a entrada atual do índice. No mapa é a aguada da coroa espanhola.

### Secondary
As aguadas do iluminador. Cada uma é uma potência histórica, não um papel de interface. No mapa entram como aguada sobre a terra (mistura de 32% no claro, 30% no escuro; 13%/12% quando o país atual é só parcialmente o território) e como faixa interna de fronteira (11px a 62% de opacidade no claro, 70% no escuro; 7px a 30%/35% para o parcial).
- **Violeta** (#6c4a8c): ramo austríaco dos Habsburgo.
- **Verdete** (#3f7f4a): protestantes.
- **Ocre** (#bf8526): católicos e Sacro Império (o token do Império usa o mesmo valor).
- **Laranja-Orange** (#d4711f): Províncias Unidas.
- **Anil** (#3d4f95): França.
- **Azul-turco** (#24767e): Império Otomano.

### Neutral
- **Tinta Sépia** (#33231a; à luz de vela #ecdfc2): texto, costas, esquadria, rosa dos ventos, anéis dos pontos, bordas de cartela, dica e amostras.
- **Tinta Média** (#5e4a37): data e ano, títulos de seção em versalete, fronteiras pontilhadas, nomes dos mares, graus da esquadria, notas em itálico.
- **Tinta Esmaecida** (#776350): cabeça corrida, fólio, ornamento, marcadores de lista, números do índice, créditos.
- **Fio de Régua** (#b9a582): fios horizontais de 1px que separam cabeça corrida, "Para pensar", explicação das cores e barra de virar a folha; pontilhado de guia do índice; separador "·".
- **Papel de Trapo** (#f2e8cf; queimado #2a2119): fundo das páginas, sempre com o grão de ruído fractal; fundo da cartela, da dica e da barra fixa.
- **Papel Fundo** (#e8dbbb): fundo provisório de retrato na dica.
- **Mar** (#ece2c6; noite #231b14) e **Terra** (#f5eddb; noite #2f251b): o mar é ligeiramente mais escuro que a terra, como no papel gravado; a terra sem território fica em terra pura.
- **Mesa** (#d9ccb0; noite #100d0a): o fundo da janela, a mesa onde o livro está.
- **Capa de Couro** (#5c2a1f; noite #3a1a13) e **Capa Borda** (#3d1a12; noite #1f0d09): a encadernação que envolve a folha dupla.

### Named Rules
**A Regra da Aguada.** As cores de território nunca preenchem botões, fundos ou texto. Elas existem como aguada transparente sobre a terra mais faixa interna de fronteira, e nas amostras da explicação das cores. Um território parcial usa a mesma cor, mais fraca, nunca outra cor.

**A Regra do Carmim Único.** Só o carmim cruza do mapa para a interface. Qualquer estado interativo novo (hover, foco, atual) usa carmim; nenhuma outra aguada vira cor de interface.

**A Regra da Vela.** O tema escuro não inverte o mundo: troca papel por papel queimado e tinta por tinta clara, e clareia as aguadas. Ativado por `prefers-color-scheme` ou por `data-theme="dark"`; `data-theme="light"` força o claro.

## Typography

**Display Font:** IM Fell English (com EB Garamond e Georgia)
**Small caps:** IM Fell English SC, versalete verdadeiro
**Body Font:** EB Garamond (com Georgia)

**Character:** IM Fell English é tipo de chumbo do século XVII, irregular e gravado; carrega títulos, rótulos do mapa, cartela, fólio e botões. EB Garamond é o texto de leitura contínua, calmo e legível em 19px. Os dois são da mesma família histórica, então o contraste é de textura, não de época.

### Hierarchy
- **Display** (400, clamp(30px, 3vw, 44px), 1.08): título da prancha no recto, com `text-wrap: balance`.
- **Headline** (400, 28px): título do índice das pranchas, centralizado.
- **Title** (400, clamp(16px, 1.7vw, 24px), 1.12): título curto na cartela; 14px no celular. O ano em algarismos romanos vai abaixo, em itálico 14px (11.5px no celular), tinta média, prefixado por "Anno".
- **Subtitle** (400 itálico, 19px): linha de data e número da prancha ("1520 a 1555 · Prancha V"); também o tamanho dos botões de virar a folha (18px, romano).
- **Body** (400, 19px, 1.62; 18px abaixo de 900px): comentário, limitado a 62ch, hifenizado. Negrito em 600 só para termos-chave.
- **Body Small** (15.5px, 1.45): dica do mapa; nota da prancha em itálico 14px; créditos em itálico 12.5px.
- **Label** (versalete, 14px, 0.04em): cabeça corrida. Em 16px com 0.07em para os títulos de seção "Para pensar" e "Explicação das cores".
- **Map Place** (itálico, 25px no viewBox de 1000; 38px no celular): nomes de cidade e lugar, com halo da cor do mar de 5px (6px no celular).
- **Map Sea** (itálico, 17px, 0.32em, caixa alta latina, tinta média a 62%; 24px no celular): nomes de mares e oceanos.

### Named Rules
**A Regra da Capitular.** Todo comentário abre com capitular de IM Fell English em carmim, 4.1em, flutuando à esquerda. Só o primeiro parágrafo, só uma por prancha.

**A Regra do Algarismo Romano.** Prancha numera em romano (cartela, data, índice, título da aba); fólio da página em arábico, verso par e recto ímpar (2n e 2n+1); ano da cartela em romano.

**A Regra do Versalete.** Caixa alta espaçada é só para o que um atlas letreia assim: versalete da cabeça corrida e dos títulos de seção, nomes de mar em latim. Não serve para criar rótulos-chamariz acima de títulos.

## Layout

Uma mesa (`max-width: 1440px`, centralizada, margem clamp(12px, 2.4vw, 36px) em cima e 56px embaixo) com um livro de 12px de capa ao redor de uma grade de duas colunas, 1.08fr e .92fr, com a dobra em 54%. Cada página tem padding de clamp(18px, 2.6vw, 40px) no topo, clamp(18px, 3vw, 48px) nos lados e 64px no pé, onde fica o fólio centralizado a 22px do fundo.

No verso, prancha, explicação das cores e nota ficam juntas e fixas (`sticky`, 16px do topo) enquanto o comentário corre. No recto, a barra "Folha anterior / Folha seguinte" é fixa no rodapé da tela no desktop, com fundo de papel e fio no topo. O índice das pranchas vem depois do livro, numa folha de 820px, seguido do colofão.

Abaixo de 900px a folha dupla empilha: verso em cima, recto embaixo, a dobra vira sombra horizontal, a capa cai para 7px, o verso perde quase todo o padding lateral (10px) para dar largura ao mapa, a prancha deixa de ser fixa e a barra de virar a folha volta ao fluxo.

O ritmo vertical gira em torno de 22px (título e ornamento, abertura de "Para pensar"), com 6px e 12px para fios e respiros internos e 30px antes da barra de virar.

## Elevation & Depth

A profundidade é a de um objeto físico sobre a mesa, nunca a de camadas de interface. O livro projeta uma sombra difusa na mesa; as páginas têm sombra interna na dobra; a folha do índice tem uma sombra curta. Dentro das páginas tudo é plano: separação por fio de régua, não por sombra. A dica é a única peça que flutua e usa sombra suave curta.

### Shadow Vocabulary
- **Livro sobre a mesa** (`box-shadow: 0 22px 48px -18px rgba(20,10,4,.55), 0 6px 14px -6px rgba(20,10,4,.35)`): só a encadernação.
- **Dobra do verso** (`box-shadow: inset -34px 0 30px -26px rgba(60,35,15,.32)`) e **dobra do recto** (`inset 34px 0 30px -26px ...`); no celular viram `inset 0 ∓30px 28px -26px rgba(60,35,15,.3)`.
- **Folha solta** (`box-shadow: 0 14px 30px -18px rgba(20,10,4,.5)`): folha do índice.
- **Dica** (`box-shadow: 0 10px 24px -10px rgba(30,15,5,.45)`): a dica sobre o mapa.

### Named Rules
**A Regra do Objeto.** Sombra só para coisa que teria sombra na mesa real: livro, dobra, folha solta, papel solto sobre a prancha. Nada dentro da página ganha sombra para "destacar".

## Shapes

Quase reto. A capa tem cantos de 6px em cima e 8px embaixo, com borda inferior de 3px mais escura, como couro gasto. As páginas têm 3px nos cantos externos e 4px no pé, e zero na dobra. Foco e entradas do índice têm 2px. Todo o resto (cartela, dica, amostras, barra) é canto vivo.

A linguagem de forma é a de gravura: fio simples de 1px em tinta ou em fio de régua; moldura dupla na cartela (borda de 1.5px, contorno de 1px afastado 3px e um anel de papel de 6px que a separa do mapa); moldura tripla e esquadria de graus em teclas pretas alternadas ao redor do mapa; fronteiras pontilhadas (1.6/2.2) que viram traço contínuo no hover. Os únicos círculos são os pontos do mapa (anel de 10px com miolo de 3.8px), as amostras de ponto e a rosa dos ventos.

## Components

### Botões de virar a folha
Tipográficos, sem caixa: palavra de atlas com seta gravada.
- **Forma:** sem fundo, sem borda além de um sublinhado de 1px em fio de régua; padding 4px 2px; seta SVG de 22×12 com traço de 1.2px.
- **Texto:** IM Fell English 18px, tinta sépia; "Folha anterior" e "Folha seguinte".
- **Hover / Foco:** sublinhado passa a tinta e o texto a carmim, em 0.2s; foco com contorno de 2px em carmim afastado 3px.
- **Barra:** fundo papel, fio de régua no topo, fixa no rodapé da tela no desktop, em fluxo no celular. Setas do teclado também viram a folha.

### Cartela
O título da prancha como um atlas o gravaria: só título curto e ano.
- **Posição:** canto superior esquerdo do mapa (6.2% / 7.6%, máx. 44% da largura; 5% / 6% no celular).
- **Fundo e moldura:** papel, borda de 1.5px em tinta, contorno de 1px afastado 3px, anel de papel de 6px (4px no celular).
- **Conteúdo:** título curto em IM Fell English e "Anno" + ano romano em itálico. Nada acima do título.

### Prancha (mapa)
Peça-assinatura, desenhada em D3 num viewBox de 1000×780 com margem de 30px.
- **Mar** em retângulo cheio; **costas** com quatro anéis de ondulação (22, 16, 11, 6.5px em tinta a 22%, cada um vazado por um anel da cor do mar 1.1px menor) e a costa em tinta de 0.9px por cima.
- **Terra** com aguada e faixa interna de fronteira (ver Colors); fronteiras pontilhadas em tinta média.
- **Graticule** de 5° em tinta a 20%.
- **Mares letreados** em latim, filtrados para não colidir com a cartela nem com a rosa dos ventos.
- **Moldura:** fio externo de 2.2px, fio de 0.6px, faixa de esquadria de 9px com teclas alternadas a cada 1°, 2° ou 5° conforme a extensão, graus rotulados em 15px, cantos cheios.
- **Rosa dos ventos** de 32 rumos no canto inferior direito, disco de papel a 72%, "N" em IM Fell English 19px.
- **Pontos:** anel de 10px (papel, ou cor da potência quando o ponto pertence a um lado) com miolo de 3.8px, área de toque de 18px; rótulo à direita ou à esquerda, deslocável no eixo vertical.

### Dica
O papel solto que aparece sobre a prancha.
- **Estilo:** papel, borda de 1px em tinta, padding 10px 12px 11px, máx. 300px, sombra "Dica".
- **Conteúdo:** título em IM Fell English 18px, texto em EB Garamond 15.5px, retrato opcional de 76×96 com borda de tinta e crédito em itálico 12.5px.
- **Estado:** surge em 0.14s subindo 4px; segue o cursor e se espelha perto das bordas; toque abre, toque no mapa fecha.

### Explicação das cores
A legenda, logo abaixo da prancha, aberta por fio de régua e título em versalete. Amostras retangulares de 26×16 com borda de tinta para territórios, circulares de 14px para tipos de ponto; texto em 17px.

### Cabeça corrida e fólio
Cabeça corrida em versalete 14px, tinta esmaecida, com fio de régua embaixo: no verso "Atlas de estudo" e a data da prancha; no recto "A Guerra do Açúcar · Cap. N" e "Carlos Daróz". Fólio em IM Fell English 16px centralizado no pé de cada página.

### Índice das pranchas
Folha solta abaixo do livro. Cada entrada é uma linha de grade: número romano em versalete alinhado à direita, título em IM Fell English com a data em itálico, guia pontilhada em fio de régua, fólio em algarismos de estilo antigo. Hover e entrada atual pintam título (e número, na atual) de carmim.

### Ornamento
Fio de 120×14 com losango e três pontos, em tinta esmaecida, entre a linha de data e o comentário.

### Virar a folha (movimento)
Mapa, legenda e comentário saem em 0.14s ease-in (opacidade 0, 10px para a esquerda, desfoque de 2px) e entram em 0.34s com `cubic-bezier(.16,1,.3,1)`. Com `prefers-reduced-motion` a troca é instantânea.

## Do's and Don'ts

### Do:
- **Do** começar cada peça nova perguntando qual objeto de um atlas impresso ela seria (cartela, fólio, fio, legenda, nota) e desenhá-la com tinta, papel e fio.
- **Do** usar carmim (#ad3b33) para todo estado interativo: hover, foco (contorno de 2px afastado 3px), item atual, link, capitular.
- **Do** pintar território como aguada (32%/13%) mais faixa interna de fronteira (11px/7px), e dizer na nota que as fronteiras são as de hoje.
- **Do** manter o comentário em EB Garamond 19px/1.62 com no máximo 62ch.
- **Do** separar blocos por fio de régua de 1px, nunca por caixa.
- **Do** ler toda cor do mapa das propriedades CSS em tempo de desenho e redesenhar quando o tema muda.
- **Do** manter mares em latim, em itálico espaçado de caixa alta, e lugares em itálico com halo da cor do mar.

### Don't:
- **Don't** usar cartões, pílulas, badges ou caixas com fundo para agrupar conteúdo dentro das páginas.
- **Don't** usar as cores de território como cor de interface (fundo de botão, texto, destaque).
- **Don't** pôr sombra em elementos dentro da página; sombra é só do livro, da dobra, da folha solta e da dica.
- **Don't** pôr rótulo-chamariz em versalete ou caixa alta acima de títulos (cartela, recto ou índice); o título fala sozinho.
- **Don't** usar ícones de interface ou glifos; as únicas figuras são setas gravadas, ornamento, rosa dos ventos e pontos do mapa, desenhados em SVG com traço fino.
- **Don't** trocar IM Fell English por uma serifa do sistema ou sans-serif em títulos e rótulos.
- **Don't** arredondar cantos além dos 2 a 8px registrados.
