# Contexto completo — Cancelaram o Fim do Mundo

Este arquivo é gerado automaticamente. Ele reúne as instruções do projeto, a documentação, todos os posts e todos os arquivos Markdown do cânone.

## Instruções para a IA

Leia todo este arquivo antes de continuar. Os posts são o histórico da narrativa; os arquivos de canon são a fonte definitiva dos fatos. Preserve o cânone e não invente fatos importantes. Se houver contradições ou faltar uma decisão necessária, pergunte ao usuário.

Se não puder editar o repositório, entregue o post completo em Markdown, pronto para ser salvo em `posts/<nome>.md`, e não afirme que criou ou publicou um arquivo. Após criar ou editar arquivos Markdown em `posts/` ou `canon/`, atualize este bundle com `npm run generate:raw`.

## Arquivos incluídos

Os posts aparecem em ordem de criação. Os arquivos de cânone são descobertos recursivamente, sem uma lista mantida à mão.

<!-- BEGIN SOURCE: README.md -->
## Arquivo: `README.md`

# Cancelaram o Fim do Mundo

Um feed contínuo de textos escritos em Markdown, feito em Next.js com JavaScript.
O site importa todos os arquivos `.md` que estiverem diretamente em `posts/`;
para incluir ou corrigir publicações, basta editar esses arquivos.
O [INDEX_RAW.md](./INDEX_RAW.md) aponta para um contexto raw consolidado, gerado
automaticamente a partir de todos os arquivos Markdown em `posts/` e `canon/`.

## Rodar localmente

```sh
npm install
npm run dev
```

Para verificar e servir a versão de produção:

```sh
npm run build
npm start
```

## Criar uma publicação

Crie um arquivo `.md` diretamente em `posts/`, por exemplo `posts/primeiro-capitulo.md`:

```md
---
title: "O primeiro capítulo"
created: "2026-12-16T09:00:00-03:00"
updated: "2026-12-16T09:00:00-03:00"
---

O conteúdo abaixo é **Markdown** e sua formatação aparece no site.
```

Use datas ISO 8601 com fuso horário. Atualize `updated` sempre que editar o texto;
`created` registra quando o post foi escrito pela primeira vez. O feed exibe as duas
datas e permite ordenar pelas mais recentes em cada categoria. Arquivos sem título
ou com datas inválidas mostram um aviso no feed em vez de serem ignorados.

## Contexto raw para outras IAs

`raw/CONTEXT.md` agrega as instruções do projeto, o README e todos os arquivos `.md`
de `posts/` e `canon/`, inclusive em subpastas. Gere novamente após alterar ou criar
esses arquivos com `npm run generate:raw`; os comandos `npm run dev`, `npm run build`
e `npm start` também atualizam o contexto automaticamente.

Compartilhe o link raw de `raw/CONTEXT.md` para fornecer o contexto completo com um
único arquivo. `INDEX_RAW.md` é um ponto de entrada alternativo que leva a esse
bundle. Os links do GitHub refletem a versão publicada no branch `main`.

## Cânone da história

Registre os fatos permanentes em arquivos Markdown dentro de `canon/`, separando os
fatos de cada personagem em `canon/personagens/<nome>.md`. As instruções em
`.github/copilot-instructions.md` pedem ao Copilot para consultar todo o cânone ao
escrever ou revisar a história. A pasta `canon/` fica fora de `posts/`, portanto seus
arquivos nunca aparecem no feed; ela não é ignorada pelo Git e deve ser versionada
para que a base de fatos permaneça disponível.

<!-- END SOURCE: README.md -->

<!-- BEGIN SOURCE: .github/copilot-instructions.md -->
## Arquivo: `.github/copilot-instructions.md`

# Regras da história

- Antes de escrever ou revisar trechos da história, leia todos os arquivos Markdown em `canon/` e trate-os como fonte de verdade.
- Cada fato estabelecido no cânone deve continuar verdadeiro em toda a história até que o usuário determine explicitamente uma mudança.
- Nunca altere, contradiga ou complete um fato do cânone por suposição. Se houver conflito entre fatos ou faltar uma informação importante, pergunte ao usuário antes de continuar.
- Mantenha os fatos separados por personagem em `canon/personagens/`. Registre ou altere fatos somente quando o usuário pedir ou confirmar a mudança.
- Publicações da história ficam em `posts/`; arquivos de `canon/` são material de referência e nunca são posts do site.
- Depois de criar ou editar qualquer arquivo Markdown em `posts/` ou `canon/`, execute `npm run generate:raw` para atualizar o contexto compartilhável. Não mantenha uma lista manual de arquivos.

<!-- END SOURCE: .github/copilot-instructions.md -->

<!-- BEGIN SOURCE: posts/introducao.md -->
## Arquivo: `posts/introducao.md`

---
title: "Introdução: depois do fim"
created: "2026-12-16T06:43:28Z"
updated: "2026-12-16T06:43:28Z"
---

O fim do mundo foi cancelado.

A frase é simples. Tudo o que vem depois dela, não.

O que muda quando o fim deixa de ser uma certeza? O que as pessoas escolhem fazer
com o tempo que não esperavam ter?

Esta história começa nessa pergunta. Os detalhes serão descobertos junto com cada
novo post.

<!-- END SOURCE: posts/introducao.md -->

<!-- BEGIN SOURCE: canon/README.md -->
## Arquivo: `canon/README.md`

# Cânone da história

Esta pasta guarda os fatos estabelecidos que precisam permanecer verdadeiros ao
longo da história. O Copilot deve ler todos os arquivos Markdown daqui antes de
escrever ou revisar a história, seguindo também `.github/copilot-instructions.md`.

## Personagens

Crie um arquivo Markdown separado por personagem em `personagens/`, por exemplo
`personagens/nome-do-personagem.md`. Registre ali apenas fatos confirmados pelo
usuário. Se algum fato mudar, atualize o arquivo correspondente somente após essa
mudança ser confirmada.

Quando criar, renomear ou remover um arquivo de cânone, execute
`npm run generate:raw` para atualizar o bundle compartilhável. A pasta inteira é
material de referência: os arquivos não aparecem no feed de posts.

<!-- END SOURCE: canon/README.md -->
