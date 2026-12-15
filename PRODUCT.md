# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Uma pessoa só: quem está lendo *A Guerra do Açúcar*, de Carlos Daróz, e usa a página para estudar e revisar. Lê devagar, trecho por trecho; uma única página do livro pode render várias pranchas.

## Product Purpose

Caderno de estudo visual do livro. Cada trecho estudado vira uma prancha: um mapa histórico com o que o trecho descreve, e ao lado os comentários, aprofundamentos e perguntas. Sucesso é a pessoa entender e lembrar a cadeia de causas que leva das guerras europeias às invasões holandesas no Brasil.

## Positioning

Não reproduz o livro (que não está no projeto): reúne as anotações do próprio leitor, aprofundadas na conversa, sempre presas a um lugar no mapa.

## Operating Context

Aberto no navegador do computador durante a leitura, e às vezes no celular. Publicado na Vercel (projeto `estudo-a-guerra-do-acucar`) a partir do repositório público MichelCF/estudo-a-guerra-do-acucar; cada push na `main` publica.

## Capabilities and Constraints

- Página estática: um `index.html`, D3 e topojson pela CDN, contornos de países do `world-atlas` (fronteiras atuais, usadas como aproximação e avisadas como tal).
- Etapas (pranchas) navegáveis; resumos e retratos aparecem ao passar o mouse ou tocar em países e pontos.
- Cresce como um só atlas, com novas pranchas a cada trecho estudado. A organização por capítulo ainda não está decidida.

## Evidence on Hand

- Retratos e gravuras de época da Wikimedia Commons, em domínio público, ligados por URL.
- Nenhum texto do livro. Não inventar citações de Daróz.

## Product Principles

1. O ritmo é o do leitor: uma prancha por trecho, sem adiantar o livro.
2. Todo comentário se prende a um lugar e a uma data no mapa.
3. Exatidão histórica acima de enfeite: aproximações são ditas como aproximações.
4. Fácil de reler: o essencial de cada prancha cabe numa olhada.
