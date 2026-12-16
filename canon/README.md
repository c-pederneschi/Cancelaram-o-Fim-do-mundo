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
