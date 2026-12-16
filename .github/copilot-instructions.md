# Regras da história

- Antes de escrever ou revisar trechos da história, leia todos os arquivos Markdown em `canon/` e trate-os como fonte de verdade.
- Cada fato estabelecido no cânone deve continuar verdadeiro em toda a história até que o usuário determine explicitamente uma mudança.
- Escreva os arquivos de cânone com frases simples: cada frase deve registrar um fato importante ou uma descrição direta. Trate cada frase como verdade permanente na história, exceto quando um personagem estiver mentindo deliberadamente; uma mentira não altera o cânone e deve ficar clara no contexto.
- Use os fatos do cânone para orientar a personalidade dos personagens e sua evolução ao longo da história, mantendo suas ações coerentes com essas características.
- Nunca altere, contradiga ou complete um fato do cânone por suposição. Se houver conflito entre fatos ou faltar uma informação importante, pergunte ao usuário antes de continuar.
- Mantenha os fatos separados por personagem em `canon/personagens/`. Registre ou altere fatos somente quando o usuário pedir ou confirmar a mudança.
- Publicações da história ficam em `posts/`; arquivos de `canon/` são material de referência e nunca são posts do site.
- Depois de criar ou editar qualquer arquivo Markdown em `posts/` ou `canon/`, execute `npm run generate:raw` para atualizar o contexto compartilhável. Não mantenha uma lista manual de arquivos.
