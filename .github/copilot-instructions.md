# Regras da história

- Antes de escrever ou revisar trechos da história, leia todos os arquivos Markdown em `canon/` e trate-os como fonte de verdade.
- Cada fato estabelecido no cânone deve continuar verdadeiro em toda a história até que o usuário determine explicitamente uma mudança.
- Nunca altere, contradiga ou complete um fato do cânone por suposição. Se houver conflito entre fatos ou faltar uma informação importante, pergunte ao usuário antes de continuar.
- Mantenha os fatos separados por personagem em `canon/personagens/`. Registre ou altere fatos somente quando o usuário pedir ou confirmar a mudança.
- Publicações da história ficam em `posts/`; arquivos de `canon/` são material de referência e nunca são posts do site.
- Depois de criar ou editar qualquer arquivo Markdown em `posts/` ou `canon/`, execute `npm run generate:raw` para atualizar o contexto compartilhável. Não mantenha uma lista manual de arquivos.
