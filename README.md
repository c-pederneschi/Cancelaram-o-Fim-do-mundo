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

## API pública do cânone

`GET /api/personagens` retorna, sem autenticação, um objeto JSON com todos os
arquivos Markdown diretamente em `canon/personagens/`. Cada item de `personagens`
contém `id` (o nome do arquivo sem extensão) e `canon` (uma lista de strings, uma
por linha do conteúdo Markdown).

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
