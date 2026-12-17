import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

const charactersDirectory = path.join(process.cwd(), 'canon', 'personagens');

export async function GET() {
  const personagens = readdirSync(charactersDirectory, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((entry) => {
      const canon = readFileSync(path.join(charactersDirectory, entry.name), 'utf8')
        .split(/\r?\n/);

      if (canon.at(-1) === '') {
        canon.pop();
      }

      return {
        id: path.basename(entry.name, '.md'),
        canon,
      };
    });

  return Response.json({ personagens });
}
