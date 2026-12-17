# Contexto completo — Cancelaram o Fim do Mundo

Este arquivo é gerado automaticamente. Ele reúne as instruções do projeto, a documentação, todos os posts e todos os arquivos Markdown do cânone.

## Instruções para a IA

Leia todo este arquivo antes de continuar. Os posts são o histórico da narrativa; os arquivos de canon são a fonte definitiva dos fatos. Cada frase do cânone registra um fato importante ou uma descrição simples e deve ser verdadeira, exceto quando um personagem mente deliberadamente de forma clara; uma mentira não altera o cânone. Use esses fatos para moldar e desenvolver a personalidade dos personagens. Preserve o cânone e não invente fatos importantes. Se houver contradições ou faltar uma decisão necessária, pergunte ao usuário.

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

<!-- END SOURCE: README.md -->

<!-- BEGIN SOURCE: .github/copilot-instructions.md -->
## Arquivo: `.github/copilot-instructions.md`

# Regras da história

- Antes de escrever ou revisar trechos da história, leia todos os arquivos Markdown em `canon/` e trate-os como fonte de verdade.
- Cada fato estabelecido no cânone deve continuar verdadeiro em toda a história até que o usuário determine explicitamente uma mudança.
- Escreva os arquivos de cânone com frases simples: cada frase deve registrar um fato importante ou uma descrição direta. Trate cada frase como verdade permanente na história, exceto quando um personagem estiver mentindo deliberadamente; uma mentira não altera o cânone e deve ficar clara no contexto.
- Use os fatos do cânone para orientar a personalidade dos personagens e sua evolução ao longo da história, mantendo suas ações coerentes com essas características.
- Nunca altere, contradiga ou complete um fato do cânone por suposição. Se houver conflito entre fatos ou faltar uma informação importante, pergunte ao usuário antes de continuar.
- Mantenha os fatos separados por personagem em `canon/personagens/`. Registre ou altere fatos somente quando o usuário pedir ou confirmar a mudança.
- Publicações da história ficam em `posts/`; arquivos de `canon/` são material de referência e nunca são posts do site.
- Depois de criar ou editar qualquer arquivo Markdown em `posts/` ou `canon/`, execute `npm run generate:raw` para atualizar o contexto compartilhável. Não mantenha uma lista manual de arquivos.

<!-- END SOURCE: .github/copilot-instructions.md -->

<!-- BEGIN SOURCE: posts/introducao.md -->
## Arquivo: `posts/introducao.md`

---
title: "Introdução: Thomas"
created: "2026-12-16T08:10:26Z"
updated: "2026-12-16T08:10:26Z"
---

O mundo estava destinado a acabar pelas mãos de Thomas.

Na linha do tempo escrita para ele, sua mãe — sua única família — morreria em seus
braços depois que um policial atirasse nela acidentalmente durante uma abordagem. A
perda faria Thomas surtar, e o apocalipse começaria.

Mas algo mudou o futuro.

Sua mãe morreu muito antes, quando Thomas ainda era criança. Ele mal chegou a
conhecê-la. Sem outra família, acabou em um orfanato. Essa perda precoce não lhe
deu a motivação para destruir o mundo que teria surgido no futuro previsto.

Thomas cresceu sem a mãe. Aos poucos, perdeu a força de vontade. Suas emoções foram
se apagando, até se sentir vazio e sem vontade de viver.

No orfanato, conheceu Lia, outra criança da mesma idade, quieta e tímida. Com o
tempo, os dois se tornaram melhores amigos.

No dia em que completou dezesseis anos, tomado pelo desespero, Thomas tentou tirar a
própria vida se lançando do telhado do orfanato. O que durou apenas alguns segundos pareceu se estender por minutos, até que
tudo ficou em silêncio. Por alguns instantes, Thomas pareceu ter morrido.

Quando despertou, coisas estranhas começaram a acontecer. Um pequeno ferimento se
fechou diante de seus olhos. Mais tarde, Thomas ergueu um móvel pesado sem entender
como conseguira. Depois, ouviu uma conversa do outro lado do orfanato como se
estivesse ao lado das pessoas.

Thomas não sabia explicar o que acontecia. Apesar de tudo, não obteve respostas nem
conseguiu apagar o vazio que sentia dentro de si.

<!-- END SOURCE: posts/introducao.md -->

<!-- BEGIN SOURCE: canon/personagens/thomas.md -->
## Arquivo: `canon/personagens/thomas.md`

# Thomas

Thomas é um jovem adulto.
Thomas tem porte magro.
Thomas tem pele morena média.
Thomas tem cabelo castanho-escuro ondulado.
Thomas tem olhos castanhos.
Thomas veste roupas comuns.
Thomas recebeu poderes.
A mãe de Thomas é sua única família.
O destino original de Thomas é causar o apocalipse e acabar com o mundo como o conhecemos.
Na linha do tempo original, um policial atira acidentalmente na mãe de Thomas durante uma abordagem.
Na linha do tempo original, a mãe de Thomas morre nos braços dele.
Na linha do tempo original, a morte da mãe faz Thomas surtar e causar o apocalipse.
Algo muda o futuro antes que Thomas cause o apocalipse.
Na linha do tempo alterada, a mãe de Thomas morre quando ele ainda é um bebe, muito antes do que estava previsto.
Thomas mal chega a conhecer a mãe porque ela morre quando ele ainda é um bebe.
Na linha do tempo alterada, a morte da mãe não dá a Thomas motivação para acabar com o mundo.
Na linha do tempo alterada, Thomas não causa o apocalipse.

<!-- END SOURCE: canon/personagens/thomas.md -->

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

Use frases simples, com um fato importante ou uma descrição direta por frase.
Considere cada frase verdadeira durante toda a história, a menos que o personagem
esteja mentindo deliberadamente; uma mentira deve ser clara pelo contexto e não
altera o cânone. Esses fatos orientam a personalidade dos personagens e como ela se
desenvolve ao longo da narrativa.

Quando criar, renomear ou remover um arquivo de cânone, execute
`npm run generate:raw` para atualizar o bundle compartilhável. A pasta inteira é
material de referência: os arquivos não aparecem no feed de posts.

<!-- END SOURCE: canon/README.md -->
