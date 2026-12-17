import { ArrowRight } from "lucide-react";
import { Footer, Frame, Nav, type NavLink } from "../components/Chrome";
import { SECURITY_SERVICES, securityServicePath } from "../data/security-pages";

const ICON = { size: 18, strokeWidth: 1.75, "aria-hidden": true, className: "icon" } as const;

const LINKS: NavLink[] = [
  { href: "/", label: "portfólio", back: true },
  { href: "/seguranca/", label: "pentest e linux" },
  { href: "/servicos/", label: "desenvolvimento" },
  { href: "/blog/", label: "blog" },
];

/** Página 404 (noindex). */
export function NotFound() {
  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Frame />
      <Nav home="/" logoLabel="Tiago Marapara Leão — portfólio" links={LINKS} ariaLabel="Principal" />
      <main id="conteudo">
        <section id="topo" className="hero services-hero" aria-labelledby="notfound-title">
          <div className="wrap">
            <p className="eyebrow">bash: cd: no such file or directory</p>
            <h1 id="notfound-title">404: este caminho não existe.</h1>
            <p className="hero__lead">
              O endereço pode ter mudado ou sido digitado errado. Estes são os caminhos que existem:
            </p>
            <div className="hero__actions">
              <a className="btn btn--solid" href="/">Ir para o portfólio</a>
              <a className="btn" href="/seguranca/">Pentest e segurança Linux</a>
              <a className="btn" href="/blog/">Blog</a>
            </div>
            <ul className="notfound__list">
              {SECURITY_SERVICES.map((service) => (
                <li key={service.slug}>
                  <a className="text-link" href={securityServicePath(service)}>{service.title} <ArrowRight {...ICON} className="icon icon--go" /></a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
