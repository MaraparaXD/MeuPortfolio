import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowUp, Menu, X } from "lucide-react";
type SiteLink = { href: string; title: string };
declare const __SITE_LINKS__: { services: SiteLink[]; posts: SiteLink[] };

const ICON = { size: 18, strokeWidth: 1.75, "aria-hidden": true } as const;

export function Logo({ href, label }: { href: string; label: string }) {
  return (
    <a className="logo" href={href} aria-label={label}>
      <span className="logo__path">~/</span>tiago<span className="logo__cursor" aria-hidden="true">_</span>
    </a>
  );
}

/** Tela de CRT: scanlines e vinheta sobre a página inteira. Decorativa e sem capturar cliques. */
export function Frame() {
  return <div className="crt" aria-hidden="true" />;
}

export interface NavLink {
  href: string;
  label: string;
  back?: boolean;
  cta?: boolean;
}

/** Seção visível no momento, observada pela navegação e pela statusline. */
function useCurrentSection(links: NavLink[]) {
  const [current, setCurrent] = useState("");
  useEffect(() => {
    const targets = links
      .filter((link) => link.href.startsWith("#"))
      .map((link) => document.querySelector(link.href))
      .filter((el): el is Element => Boolean(el));
    if (!("IntersectionObserver" in window) || !targets.length) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setCurrent(`#${entry.target.id}`);
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    for (const target of targets) observer.observe(target);
    return () => observer.disconnect();
  }, [links]);
  return current;
}

/** Navegação como a lista de janelas do tmux: índice, nome e * na janela ativa. */
export function Nav({ home, logoLabel, links, ariaLabel }: { home: string; logoLabel: string; links: NavLink[]; ariaLabel: string }) {
  const [open, setOpen] = useState(false);
  const current = useCurrentSection(links);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onClick = (event: MouseEvent) => {
      // composedPath() guarda o caminho do momento do clique: o ícone clicado pode ter
      // saído do DOM (menu ↔ fechar) antes de o evento chegar ao document.
      if (open && navRef.current && !event.composedPath().includes(navRef.current)) setOpen(false);
    };
    const media = window.matchMedia("(max-width: 960px)");
    const onMedia = () => setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    media.addEventListener("change", onMedia);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
      media.removeEventListener("change", onMedia);
    };
  }, [open]);

  let index = 0;
  return (
    <header className="nav" ref={navRef}>
      <div className="wrap nav__inner">
        <Logo href={home} label={logoLabel} />
        <button
          ref={toggleRef}
          className="nav__toggle"
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X {...ICON} size={22} /> : <Menu {...ICON} size={22} />}
        </button>
        <nav id="menu" className={`nav__menu${open ? " is-open" : ""}`} aria-label={ariaLabel}>
          {links.map((link) => {
            const number = link.back || link.cta ? null : index++;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={current === link.href ? "location" : undefined}
                className={[link.cta ? "nav__cta" : "", link.back ? "nav__back" : "", current === link.href ? "is-current" : ""].filter(Boolean).join(" ") || undefined}
              >
                {link.back && <ArrowLeft {...ICON} size={16} className="icon" />}
                {number !== null && <span className="nav__idx" aria-hidden="true">{number}:</span>}
                {link.label}
              </a>
            );
          })}
        </nav>
      </div>
      <StatusLine links={links} current={current} />
    </header>
  );
}

/** Statusline do tmux: sessão, janela atual e relógio. Repete a navegação, por isso fica fora da árvore de acessibilidade. */
function StatusLine({ links, current }: { links: NavLink[]; current: string }) {
  const [clock, setClock] = useState("--:--");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
    const tick = () => setClock(format.format(new Date()).replace(".", ""));
    tick();
    const timer = window.setInterval(tick, 15000);
    return () => window.clearInterval(timer);
  }, []);
  const window_ = links.find((link) => link.href === current)?.label ?? "topo";
  return (
    <div className="statusline" aria-hidden="true">
      <span className="statusline__session">[tiago.lat]</span>
      <span className="statusline__window">{window_}</span>
      <span className="statusline__spacer" />
      <span className="statusline__state"><i /> online · sem trackers</span>
      <span className="statusline__clock">{clock}</span>
    </div>
  );
}

/** Cabeçalho de seção: título (que se decifra ao entrar na tela) e, opcionalmente, uma introdução. */
export function SheetHead({ id, title, intro, titleClass }: {
  id: string;
  title: ReactNode;
  intro?: ReactNode;
  titleClass?: string;
}) {
  return (
    <header className="sheet-head" data-plot>
      <h2 id={id} className={titleClass} data-decrypt>{title}</h2>
      {intro && <p className="sheet-head__intro">{intro}</p>}
    </header>
  );
}

export function Footer({ back }: { back?: { href: string; label: string } }) {
  // O ano vem do build e é atualizado no navegador, sem divergir na hidratação.
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return (
    <footer className="footer">
      <div className="wrap">
        <h2 id="footer-title" className="sr-only">Rodapé do site</h2>
        <dl className="stamp">
          <div><dt>host</dt><dd><span className="logo" aria-hidden="true"><span className="logo__path">~/</span>tiago<span className="logo__cursor">_</span></span><span className="sr-only">tiago.lat</span></dd></div>
          <div><dt>autor</dt><dd>Tiago Marapara Leão</dd></div>
          <div><dt>local</dt><dd>Santarém/PA · remoto</dd></div>
        </dl>
        <nav className="sitemap" aria-label="Mapa do site">
          <div>
            <h3 className="label">Site</h3>
            <ul>
              <li><a href="/">Portfólio</a></li>
              <li><a href="/seguranca/">Pentest e segurança Linux</a></li>
              <li><a href="/blog/">Blog</a></li>
              <li><a href="/servicos/">Desenvolvimento e automação</a></li>
            </ul>
          </div>
          <div>
            <h3 className="label">Serviços de segurança</h3>
            <ul>
              {__SITE_LINKS__.services.map((service) => <li key={service.href}><a href={service.href}>{service.title}</a></li>)}
            </ul>
          </div>
          <div>
            <h3 className="label">Artigos</h3>
            <ul>
              {__SITE_LINKS__.posts.map((post) => <li key={post.href}><a href={post.href}>{post.title}</a></li>)}
            </ul>
          </div>
        </nav>
        <div className="footer__bottom">
          <p><span className="footer__prompt" aria-hidden="true">$ exit 0 ·</span> © {year} Tiago Marapara Leão. Feito à mão, sem trackers.</p>
          <div className="footer__links">
            {back && <a href={back.href}><ArrowLeft {...ICON} size={16} className="icon" /> {back.label}</a>}
            <a href="#topo">voltar ao topo <ArrowUp {...ICON} size={16} className="icon" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
