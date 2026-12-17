import { ArrowRight, MessageCircle } from "lucide-react";
import { ArticleBody, formatDate, readingMinutes, toc } from "../components/ArticleBody";
import { Footer, Frame, Nav, type NavLink } from "../components/Chrome";
import { Crumbs, ExternalRefs, NextLinks } from "../components/ServiceDetail";
import { POSTS, POST_BY_SLUG, postPath } from "../data/blog";
import { whatsappWith } from "../data/content";
import { SECURITY_SERVICE_BY_SLUG, securityServicePath } from "../data/security-pages";

const ICON = { size: 18, strokeWidth: 1.75, "aria-hidden": true, className: "icon" } as const;
const EXT = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Artigo do blog: /blog/<slug>/. */
export function Article({ slug }: { slug: string }) {
  const post = POST_BY_SLUG.get(slug);
  if (!post) throw new Error(`Artigo desconhecido: ${slug}`);
  const services = post.services.map((item) => SECURITY_SERVICE_BY_SLUG.get(item)).filter((item) => item !== undefined);
  const main = services[0];
  if (!main) throw new Error(`Artigo sem serviço relacionado: ${slug}`);
  const sections = toc(post);
  const links: NavLink[] = [
    { href: "/blog/", label: "blog", back: true },
    { href: "#resumo", label: "resumo" },
    { href: "#referencias", label: "referências" },
    { href: "/seguranca/", label: "pentest e linux" },
    { href: `${securityServicePath(main)}#orcamento`, label: "solicitar orçamento", cta: true },
  ];
  const others = POSTS.filter((item) => item.slug !== post.slug);
  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Frame />
      <Nav home="/" logoLabel="Tiago Marapara Leão — portfólio" links={links} ariaLabel="Artigo e blog" />
      <main id="conteudo">
        <article className="article" aria-labelledby="article-title">
          <header id="topo" className="hero services-hero article__head">
            <div className="wrap">
              <Crumbs items={[{ href: "/", label: "portfólio" }, { href: "/blog/", label: "blog" }, { label: post.title.toLowerCase() }]} />
              <h1 id="article-title">{post.title}</h1>
              <p className="article__meta">
                <span>Por <a href="/#sobre" rel="author">Tiago Marapara Leão</a></span>
                <span>Publicado em <time dateTime={post.published}>{formatDate(post.published)}</time></span>
                {post.modified !== post.published && <span>Atualizado em <time dateTime={post.modified}>{formatDate(post.modified)}</time></span>}
                <span>{readingMinutes(post)} min de leitura</span>
              </p>
            </div>
          </header>

          <div className="wrap article__layout">
            <aside className="article__aside" aria-label="Neste artigo">
              <section id="resumo" className="order" aria-labelledby="resumo-title">
                <div className="order__head"><h2 id="resumo-title" className="label">Resumo</h2><span className="mono">TL;DR</span></div>
                <ul className="order__notes article__summary">
                  {post.summary.map((item) => <li key={item}><span aria-hidden="true">&gt;</span> {item}</li>)}
                </ul>
              </section>
              <nav className="toc" aria-labelledby="toc-title">
                <h2 id="toc-title" className="label">Neste artigo</h2>
                <ol>{sections.map((item) => <li key={item.id}><a href={`#${item.id}`}>{item.text}</a></li>)}</ol>
              </nav>
            </aside>

            <div className="article__main">
              <ArticleBody post={post} />

              <section id="referencias" className="article__refs" aria-labelledby="referencias-title">
                <h2 id="referencias-title" className="label">Referências</h2>
                <ExternalRefs items={post.references} title="Fontes e leitura recomendada" />
              </section>

              <section className="author" aria-labelledby="author-title">
                <h2 id="author-title" className="label">Sobre o autor</h2>
                <p>
                  <strong>Tiago Marapara Leão</strong> é consultor independente em pentest e segurança Linux, em Santarém (PA).
                  Trabalha com pentest de aplicações web e APIs e com auditoria e hardening de servidores, sempre com autorização
                  formal, e atende empresas de todo o Brasil de forma remota. <a href="/#experiencia">Ver experiência</a>.
                </p>
              </section>

              <section className="article__cta" aria-labelledby="cta-title">
                <h2 id="cta-title">Quer aplicar isso no seu ambiente?</h2>
                <p>
                  Conte o tipo de sistema e o objetivo. Na primeira conversa definimos escopo e autorização.
                </p>
                <div className="hero__actions">
                  <a className="btn btn--solid" href={`${securityServicePath(main)}#orcamento`}>{main.cta} <ArrowRight {...ICON} className="icon icon--go" /></a>
                  <a className="btn" data-cta="whatsapp" href={whatsappWith(main.whatsapp)} {...EXT}><MessageCircle {...ICON} /> Conversar pelo WhatsApp</a>
                </div>
              </section>

              <NextLinks
                title="Serviços relacionados"
                items={services.map((item) => ({ href: securityServicePath(item), label: item.title, text: item.deliverable }))}
              />
              <NextLinks
                title="Outros artigos"
                items={others.map((item) => ({ href: postPath(item), label: item.title, text: item.description }))}
              />
            </div>
          </div>
        </article>
      </main>
      <Footer back={{ href: "/blog/", label: "todos os artigos" }} />
    </>
  );
}
