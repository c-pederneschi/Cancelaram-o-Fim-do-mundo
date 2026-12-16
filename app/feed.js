'use client';

import { useState } from 'react';

function formatDate(value) {
  return new Intl.DateTimeFormat('pt-BR', {
    dateStyle: 'long',
    timeStyle: 'short',
  }).format(new Date(value));
}

export default function Feed({ posts, errors }) {
  const [sortBy, setSortBy] = useState('created');
  const orderedPosts = [...posts].sort(
    (a, b) => Date.parse(b[sortBy]) - Date.parse(a[sortBy]),
  );

  return (
    <>
      <div className="feed-heading">
        <div>
          <p className="eyebrow">Publicações</p>
          <h2 id="feed-title">O que aconteceu</h2>
        </div>
        <label className="sort-control" htmlFor="sort-order">
          <span>Ordenar por</span>
          <select
            id="sort-order"
            name="sort-order"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
          >
            <option value="created">Criação, mais recentes</option>
            <option value="updated">Edição, mais recentes</option>
          </select>
        </label>
      </div>

      <div className="feed" aria-live="polite">
        {orderedPosts.length === 0 && errors.length === 0 && (
          <p className="empty-state">
            Ainda não há publicações. Adicione um arquivo .md à pasta posts/.
          </p>
        )}

        {orderedPosts.map((post) => (
          <article className="post" key={post.path}>
            <header className="post-header">
              <h3 className="post-title">{post.title}</h3>
              <div className="post-dates">
                <time dateTime={post.created}>
                  Criado em {formatDate(post.created)}
                </time>
                <time dateTime={post.updated}>
                  Editado em {formatDate(post.updated)}
                </time>
              </div>
            </header>
            <div
              className="markdown-body"
              dangerouslySetInnerHTML={{ __html: post.html }}
            />
          </article>
        ))}

        {errors.length > 0 && (
          <aside className="post-errors" role="alert">
            <h3>Não foi possível carregar alguns posts</h3>
            <ul>
              {errors.map((error) => <li key={error}>{error}</li>)}
            </ul>
          </aside>
        )}
      </div>
    </>
  );
}
