import Feed from './feed';
import { getPosts } from '../lib/posts';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  const { posts, errors } = getPosts();

  return (
    <div className="page-shell">
      <header className="site-header">
        <a className="wordmark" href="/" aria-label="Página inicial">
          <span className="wordmark-symbol" aria-hidden="true">✳</span>
          <span>arquivo do fim</span>
        </a>
        <span className="header-note">uma história em andamento</span>
      </header>

      <main>
        <section className="intro" aria-labelledby="page-title">
          <p className="eyebrow">Notas, capítulos e acontecimentos</p>
          <h1 id="page-title">Cancelaram o<br />fim do mundo.</h1>
          <p className="intro-copy">
            Uma história contada aos poucos, um post de cada vez.
          </p>
        </section>

        <section className="feed-section" aria-labelledby="feed-title">
          <Feed posts={posts} errors={errors} />
        </section>
      </main>

      <footer className="site-footer">
        <span>Uma história que ainda está sendo escrita.</span>
        <span>Feita de palavras e pequenos arquivos.</span>
      </footer>
    </div>
  );
}
