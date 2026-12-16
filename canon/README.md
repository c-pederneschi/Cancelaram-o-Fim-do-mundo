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
