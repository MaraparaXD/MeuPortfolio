import { ArrowRight } from "lucide-react";
import { formatDate, readingMinutes } from "../components/ArticleBody";
import { Footer, Frame, Nav, type NavLink } from "../components/Chrome";
import { Crumbs } from "../components/ServiceDetail";
import { POSTS, postPath } from "../data/blog";

const ICON = { size: 18, strokeWidth: 1.75, "aria-hidden": true, className: "icon" } as const;

const LINKS: NavLink[] = [
  { href: "/", label: "portfólio", back: true },
  { href: "#artigos", label: "artigos" },
  { href: "/seguranca/#pentest", label: "pentest" },
  { href: "/seguranca/#linux", label: "linux" },
  { href: "/seguranca/#orcamento", label: "solicitar orçamento", cta: true },
];

/** Índice do blog: /blog/. Os artigos mais recentes primeiro. */
export function Blog() {
  const posts = [...POSTS].sort((a, b) => b.published.localeCompare(a.published) || a.title.localeCompare(b.title, "pt-BR"));
  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Frame />
      <Nav home="/" logoLabel="Tiago Marapara Leão — portfólio" links={LINKS} ariaLabel="Blog e portfólio" />
      <main id="conteudo">
        <section id="topo" className="hero services-hero" aria-labelledby="blog-title">
          <div className="wrap">
            <Crumbs items={[{ href: "/", label: "portfólio" }, { label: "blog" }]} />
            <h1 id="blog-title">Pentest e segurança Linux sem enrolação.</h1>
            <p className="hero__lead">
              Como contratar um pentest, entender o relatório, auditar e proteger um servidor Linux. Guias para quem contrata e para quem cuida dos sistemas.
            </p>
            <p className="hero__sign"><span>Por Tiago Marapara Leão</span><span>Santarém/PA</span></p>
          </div>
        </section>
        <section id="artigos" className="sheet sheet--deep" aria-labelledby="artigos-title">
          <div className="wrap">
            <h2 id="artigos-title" className="sr-only">Artigos</h2>
            <ol className="posts">
              {posts.map((post) => (
                <li key={post.slug} className="post-card">
                  <p className="post-card__meta">
                    <time dateTime={post.published}>{formatDate(post.published)}</time>
                    <span>{readingMinutes(post)} min de leitura</span>
                  </p>
                  <h3><a href={postPath(post)}>{post.title}</a></h3>
                  <p>{post.description}</p>
                  <a className="text-link" href={postPath(post)} aria-label={`Ler artigo sobre ${post.title}`}>
                    Ler artigo <ArrowRight {...ICON} className="icon icon--go" />
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <Footer back={{ href: "/", label: "voltar ao portfólio" }} />
    </>
  );
}
