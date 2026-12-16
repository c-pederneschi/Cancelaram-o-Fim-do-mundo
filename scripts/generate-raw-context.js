import { mkdirSync, readFileSync, readdirSync, renameSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const root = process.cwd();
const outputDirectory = path.join(root, 'raw');
const outputPath = path.join(outputDirectory, 'CONTEXT.md');
const staticSources = ['README.md', '.github/copilot-instructions.md'];

function collectMarkdown(directory) {
  const absoluteDirectory = path.join(root, directory);

  return readdirSync(absoluteDirectory, { withFileTypes: true })
    .flatMap((entry) => {
      const relativePath = path.posix.join(directory, entry.name);
      if (entry.isDirectory()) {
        return collectMarkdown(relativePath);
      }
      return entry.isFile() && entry.name.endsWith('.md') ? [relativePath] : [];
    })
    .sort((a, b) => a.localeCompare(b));
}

function postCreatedAt(relativePath) {
  const source = readFileSync(path.join(root, relativePath), 'utf8');
  const created = matter(source).data.created;
  const timestamp = Date.parse(created);
  return Number.isNaN(timestamp) ? Number.POSITIVE_INFINITY : timestamp;
}

const posts = collectMarkdown('posts').sort((a, b) => (
  postCreatedAt(a) - postCreatedAt(b) || a.localeCompare(b)
));
const canon = collectMarkdown('canon');
const sourceFiles = [...staticSources, ...posts, ...canon];

const sections = [
  '# Contexto completo — Cancelaram o Fim do Mundo',
  '',
  'Este arquivo é gerado automaticamente. Ele reúne as instruções do projeto, a documentação, todos os posts e todos os arquivos Markdown do cânone.',
  '',
  '## Instruções para a IA',
  '',
  'Leia todo este arquivo antes de continuar. Os posts são o histórico da narrativa; os arquivos de canon são a fonte definitiva dos fatos. Cada frase do cânone registra um fato importante ou uma descrição simples e deve ser verdadeira, exceto quando um personagem mente deliberadamente de forma clara; uma mentira não altera o cânone. Use esses fatos para moldar e desenvolver a personalidade dos personagens. Preserve o cânone e não invente fatos importantes. Se houver contradições ou faltar uma decisão necessária, pergunte ao usuário.',
  '',
  'Se não puder editar o repositório, entregue o post completo em Markdown, pronto para ser salvo em `posts/<nome>.md`, e não afirme que criou ou publicou um arquivo. Após criar ou editar arquivos Markdown em `posts/` ou `canon/`, atualize este bundle com `npm run generate:raw`.',
  '',
  '## Arquivos incluídos',
  '',
  'Os posts aparecem em ordem de criação. Os arquivos de cânone são descobertos recursivamente, sem uma lista mantida à mão.',
  '',
];

for (const relativePath of sourceFiles) {
  const source = readFileSync(path.join(root, relativePath), 'utf8').trimEnd();
  sections.push(
    `<!-- BEGIN SOURCE: ${relativePath} -->`,
    `## Arquivo: \`${relativePath}\``,
    '',
    source,
    '',
    `<!-- END SOURCE: ${relativePath} -->`,
    '',
  );
}

mkdirSync(outputDirectory, { recursive: true });
const temporaryPath = `${outputPath}.tmp`;
writeFileSync(temporaryPath, `${sections.join('\n').trimEnd()}\n`, 'utf8');
renameSync(temporaryPath, outputPath);
console.log(`Contexto raw atualizado: ${sourceFiles.length} arquivos em raw/CONTEXT.md`);
