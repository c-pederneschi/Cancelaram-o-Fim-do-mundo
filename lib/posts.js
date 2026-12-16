import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';
import sanitizeHtml from 'sanitize-html';

const postsDirectory = path.join(process.cwd(), 'posts');

marked.setOptions({ gfm: true, breaks: false });

function parsePost(filename) {
  const source = readFileSync(path.join(postsDirectory, filename), 'utf8');
  const { data, content } = matter(source);
  const title = typeof data.title === 'string' ? data.title.trim() : '';

  if (!title) {
    throw new Error('informe um título no frontmatter');
  }

  for (const field of ['created', 'updated']) {
    const value = data[field];
    if (
      typeof value !== 'string'
      || Number.isNaN(Date.parse(value))
      || !/[zZ]|[+-]\d{2}:\d{2}$/.test(value)
    ) {
      throw new Error(`a data "${field}" deve ser válida e incluir fuso horário`);
    }
  }

  const html = sanitizeHtml(marked.parse(content), {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img']),
    allowedAttributes: {
      ...sanitizeHtml.defaults.allowedAttributes,
      img: ['src', 'srcset', 'alt', 'title', 'width', 'height', 'loading'],
      code: ['class'],
    },
  });

  return {
    path: filename,
    title,
    created: data.created,
    updated: data.updated,
    html,
  };
}

export function getPosts() {
  const posts = [];
  const errors = [];
  const filenames = readdirSync(postsDirectory)
    .filter((filename) => filename.endsWith('.md'))
    .sort();

  for (const filename of filenames) {
    try {
      posts.push(parsePost(filename));
    } catch (error) {
      errors.push(`${filename}: ${error.message}`);
    }
  }

  return { posts, errors };
}
