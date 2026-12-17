import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, CircleDot, FileDown, FlaskConical, Lock, Mail, MessageCircle, ShieldCheck } from "lucide-react";
import {
  CATEGORY_LABEL, CONTACT, COURSES, CREDENTIALS, DEFAULT_FILTER, FACTS, FILTERS, HIGHLIGHTS, HOME_METHOD, JOBS, PILLARS, PROJECTS,
  SECURITY_WHATSAPP_URL, SITE_CONTROLS, SKILLS, STATUS_LABEL, type Category,
} from "../data/content";
import { useGrowLine, usePlotIn } from "../lib/motion";
import { SheetHead } from "./Chrome";
import { HexRain } from "./HexRain";
import { Process } from "./ServiceSections";
import { Shell } from "./Shell";

const ICON = { size: 18, strokeWidth: 1.75, "aria-hidden": true, className: "icon" } as const;
const EXT = { target: "_blank", rel: "noopener noreferrer" } as const;

/* ---------- Topo: sessão ao vivo ---------- */
export function Hero() {
  return (
    <section id="topo" className="hero" aria-labelledby="hero-title">
      <HexRain />
      <div className="wrap hero__grid">
        <div className="hero__main">
          <p className="hero__kicker"><span aria-hidden="true">$ </span>Pentest · Segurança de servidores Linux</p>
          <h1 id="hero-title">
            Encontro as <span className="glitch" data-text="falhas">falhas</span> antes de quem não foi convidado.
          </h1>
          <p className="hero__lead">
            Consultoria independente em <strong>pentest de aplicações web e APIs</strong> e em{" "}
            <strong>segurança de servidores e serviços Linux</strong>. Da avaliação ao reteste, sempre com autorização por escrito.
          </p>
          <div className="hero__actions">
            <a className="btn btn--solid" href="/seguranca/#orcamento"><ShieldCheck {...ICON} /> Solicitar orçamento</a>
            <a className="btn" data-cta="whatsapp" href={SECURITY_WHATSAPP_URL} {...EXT}><MessageCircle {...ICON} /> Chamar no WhatsApp</a>
            <a className="btn" href={CONTACT.resume} download={CONTACT.resumeName}><FileDown {...ICON} /> Currículo</a>
          </div>
          <p className="hero__sign"><span>Atendimento remoto para todo o Brasil</span><span>Santarém/PA</span></p>
        </div>
        <div className="hero__aside">
          <Shell />
          <dl className="stamp stamp--hero">
            <div><dt>host</dt><dd><span className="logo" aria-hidden="true"><span className="logo__path">~/</span>tiago<span className="logo__cursor">_</span></span><span className="sr-only">tiago.lat</span></dd></div>
            <div><dt>autor</dt><dd>Tiago Marapara Leão</dd></div>
            <div><dt>status</dt><dd><i className="dot" aria-hidden="true" /> Disponível para projetos e vagas</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ---------- Serviços ---------- */
export function Business() {
  const ref = useRef<HTMLElement>(null);
  usePlotIn(ref);
  return (
    <section id="servicos" ref={ref} className="sheet" aria-labelledby="business-title">
      <div className="wrap">
        <SheetHead
          id="business-title"
          title="Como posso ajudar sua empresa"
          intro="Dois serviços, o mesmo cuidado: escopo por escrito, atendimento direto comigo e um relatório que a sua equipe consegue usar para corrigir."
        />
        <div className="pillars">
          {PILLARS.map((pillar) => (
            <article key={pillar.id} className="pillar">
              <h3>{pillar.title}</h3>
              <p>{pillar.text}</p>
              <ul>
                {pillar.links.map((link) => (
                  <li key={link.href}><a href={link.href}>{link.label} <ArrowRight {...ICON} className="icon icon--go" /></a></li>
                ))}
              </ul>
              <a className="btn" href={pillar.href}>{pillar.cta}</a>
            </article>
          ))}
          <div className="pillars__after">
            <h3>Gestão de vulnerabilidades, remediação e reteste</h3>
            <p>
              Nos dois serviços, o trabalho continua depois do relatório. Organizo os achados por prioridade, oriento a correção e
              testo de novo para confirmar. Também atendo quem já tem um relatório de outro fornecedor.
            </p>
            <a className="btn" href="/seguranca/remediacao-e-reteste/">Ver gestão e reteste</a>
          </div>
        </div>
        <p className="pillars__note">
          Também desenvolvo sistemas e automações com segurança prevista desde o código. É a base técnica que me ajuda a propor
          correções aplicáveis. <a href="/servicos/">Ver desenvolvimento e automação</a>.
        </p>
      </div>
    </section>
  );
}

/* ---------- Metodologia resumida ---------- */
export function Method() {
  return (
    <Process
      id="metodologia"
      title="Como o trabalho acontece"
      intro="Seis etapas, do primeiro contato à confirmação das correções. Você sabe o que será feito antes de começar."
      steps={HOME_METHOD}
    >
      <p className="flow__more">
        <a className="btn" href="/seguranca/#metodologia">Ver metodologia completa</a>
        <a className="btn" href="/seguranca/#autorizacao">Regras de autorização</a>
      </p>
    </Process>
  );
}

/* ---------- Sobre ---------- */
export function About() {
  const ref = useRef<HTMLElement>(null);
  usePlotIn(ref);
  return (
    <section id="sobre" ref={ref} className="sheet" aria-labelledby="about-title">
      <div className="wrap">
        <SheetHead id="about-title" title="Sobre" />
        <div className="about">
          <div className="about__prose">
            <p>
              Sou o Tiago. Trabalho com segurança da informação entre a operação, o desenvolvimento e a avaliação de sistemas.
            </p>
            <p>
              Atuo como consultor independente em <strong>pentest de aplicações web e APIs</strong> e em{" "}
              <strong>auditoria e hardening de servidores Linux</strong>. Também sou Engenheiro DevSecOps na Aeterna IT Systems, onde
              respondo pela segurança de uma plataforma multi-tenant: hardening, HTTPS, 2FA, backups criptografados e investigação
              de incidentes.
            </p>
            <p>
              Trabalho ainda no <strong>NOC da 2COM Consulting</strong>, com monitoramento e diagnóstico de ambientes Linux e Docker,
              firewalls e VPN. Essa rotina mostra como os sistemas se comportam em produção e me ajuda a ir além de apontar a
              falha: proponho a correção que a equipe consegue aplicar.
            </p>
            <p>
              Estudo Sistemas de Informação na UFOPA, colaboro como voluntário em segurança da informação no TechSIGAS e sou
              bolsista de pesquisa em IA aplicada no BOV IA. Moro em Santarém/PA e atendo empresas de todo o Brasil, de forma remota.
            </p>
          </div>
          <dl className="spec">
            {FACTS.map(([term, value]) => (
              <div key={term}><dt>{term}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ---------- Habilidades: lista de materiais ---------- */
export function Skills() {
  const ref = useRef<HTMLElement>(null);
  usePlotIn(ref);
  return (
    <section id="habilidades" ref={ref} className="sheet sheet--deep" aria-labelledby="skills-title">
      <div className="wrap">
        <SheetHead id="skills-title" title="Habilidades" />
        <table className="bom">
          <caption className="sr-only">Lista de materiais: grupos de habilidades, especificações e ferramentas</caption>
          <thead>
            <tr><th scope="col">Item</th><th scope="col">Grupo</th><th scope="col">Especificação</th><th scope="col">Materiais</th></tr>
          </thead>
          <tbody>
            {SKILLS.map((group) => (
              <tr key={group.code}>
                <td className="bom__code">{group.code}</td>
                <th scope="row" className="bom__title">{group.title}</th>
                <td><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></td>
                <td><div className="bom__tools">{group.tools.map((tool) => <span key={tool} className="chip">{tool}</span>)}</div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/* ---------- Projetos: detalhes ---------- */

export function Projects() {
  const ref = useRef<HTMLElement>(null);
  usePlotIn(ref);
  const [filter, setFilter] = useState<"all" | Category>(DEFAULT_FILTER);
  const [status, setStatus] = useState("");
  const count = (id: "all" | Category) => (id === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.categories.includes(id)).length);
  const labelOf = (id: "all" | Category) => FILTERS.find((item) => item.id === id)?.label ?? id;
  const apply = (id: "all" | Category) => {
    setFilter(id);
    setStatus(`${count(id)} projeto(s) na categoria ${labelOf(id)}.`);
  };
  // O shell do topo filtra com "projetos <categoria>".
  // biome-ignore lint/correctness/useExhaustiveDependencies: apply usa apenas constantes e setters estáveis.
  useEffect(() => {
    const onFilter = (event: Event) => apply((event as CustomEvent<"all" | Category>).detail);
    window.addEventListener("portfolio:filter", onFilter);
    return () => window.removeEventListener("portfolio:filter", onFilter);
  }, []);
  // Um link direto para um projeto fora do filtro atual (/#projeto-...) mostra a lista completa antes de rolar.
  useEffect(() => {
    const reveal = () => {
      const project = PROJECTS.find((item) => item.id && item.id === window.location.hash.slice(1));
      if (!project) return;
      setFilter((current) => (current === "all" || project.categories.includes(current) ? current : "all"));
      // Dois quadros: espera a lista redesenhada. Instantâneo, porque a rolagem suave é cancelada durante o carregamento.
      requestAnimationFrame(() => requestAnimationFrame(() =>
        document.getElementById(project.id ?? "")?.scrollIntoView({ behavior: "instant", block: "start" })));
    };
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);

  return (
    <section id="projetos" ref={ref} className="sheet" aria-labelledby="projects-title">
      <div className="wrap">
        <SheetHead
          id="projects-title"
          title="Projetos"
          intro="Primeiro, as experiências reais em segurança: avaliação sob contrato, TechSIGAS e a plataforma da Aeterna, citadas sem detalhes internos. Depois, projetos pessoais e de estudo. Use os filtros para ver desenvolvimento, infraestrutura e pesquisa."
        />
        <fieldset className="filters"><legend className="sr-only">Filtrar projetos</legend>
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`filter${filter === item.id ? " is-active" : ""}`}
              data-filter={item.id}
              aria-pressed={filter === item.id}
              onClick={() => apply(item.id)}
            >
              <span className="filter__flag" aria-hidden="true">--</span>{item.label} <span className="filter__count">{count(item.id)}</span>
            </button>
          ))}
        </fieldset>
        <p id="filter-status" className="sr-only" role="status" aria-live="polite">{status}</p>
        <p className="legend mono" aria-hidden="true">
          <span><i /> entregue, profissional ou voluntário</span>
          <span><i className="is-research" /> pesquisa</span>
          <span><i className="is-personal" /> pessoal</span>
          <span><i className="is-study" /> estudo</span>
        </p>
        <div className="projects">
          {PROJECTS.map((project, index) => {
            const number = String(index + 1).padStart(2, "0");
            const hidden = filter !== "all" && !project.categories.includes(filter);
            return (
              <article
                key={project.title}
                id={project.id}
                className={`project project--${project.status}`}
                data-cat={project.categories.join(" ")}
                hidden={hidden}
              >
                <span className="detail-bubble" aria-hidden="true">D{number}</span>
                <div className="project__main">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
                <div className="project__meta">
                  <p className="project__status">
                    {STATUS_LABEL[project.status]}
                    {project.since && <span className="project__since"> · desde <time dateTime={project.since.split("/").reverse().join("-")}>{project.since}</time></span>}
                  </p>
                  {project.progress && (
                    <p className={`project__badge project__badge--${project.progress.kind}`}>
                      {project.progress.kind === "pesquisa" ? <FlaskConical {...ICON} size={16} /> : <CircleDot {...ICON} size={16} />} {project.progress.label}
                    </p>
                  )}
                  {project.privateNote && <p className="project__badge"><Lock {...ICON} size={16} /> {project.privateNote}</p>}
                  <p className="project__cats">{project.categories.map((cat) => <span key={cat}>{CATEGORY_LABEL[cat]}</span>)}</p>
                  <ul className="project__stack" aria-label="Tecnologias">
                    {project.stack.map((tech) => <li key={tech} className="chip">{tech}</li>)}
                  </ul>
                </div>
                {project.link && (
                  <a className="project__link" href={project.link.href} aria-label={project.link.label} {...(project.link.external ? EXT : {})}>
                    <ArrowUpRight {...ICON} className="icon icon--out" />
                  </a>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Segurança por projeto: controles deste site ---------- */
export function SiteSecurity() {
  const ref = useRef<HTMLElement>(null);
  usePlotIn(ref);
  return (
    <section id="seguranca-do-site" ref={ref} className="sheet sheet--deep" aria-labelledby="site-security-title">
      <div className="wrap">
        <SheetHead
          id="site-security-title"
          title="Segurança por projeto — tiago.lat"
          intro="Este site segue controles que recomendo para aplicações web. Não é certificação nem prova de segurança integral. É um ponto de partida que você mesmo pode conferir: os cabeçalhos aparecem na aba Rede do navegador."
        />
        <table className="related">
          <caption className="sr-only">Controles de segurança aplicados neste site</caption>
          <thead><tr><th scope="col">Controle</th><th scope="col">O que o site aplica</th></tr></thead>
          <tbody>
            {SITE_CONTROLS.map(([control, text]) => (
              <tr key={control}>
                <th scope="row" className="related__title related__title--plain">{control}</th>
                <td className="related__text">{text}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/* ---------- Experiência: git log --graph ---------- */
/** Hash curto e estável para cada registro: decorativo, derivado do texto. */
function shortHash(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return (h >>> 0).toString(16).padStart(8, "0").slice(0, 7);
}

export function Experience() {
  const ref = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLOListElement>(null);
  usePlotIn(ref);
  useGrowLine(lineRef);
  return (
    <section id="experiencia" ref={ref} className="sheet" aria-labelledby="experience-title">
      <div className="wrap">
        <SheetHead id="experience-title" title="Experiência" />
        <h3 className="label highlights__label">Destaques em segurança e Linux</h3>
        <ul className="highlights">
          {HIGHLIGHTS.map((item) => (
            <li key={item.role}>
              <h4>{item.role}</h4>
              <p className="highlights__org">{item.org} · {item.when}</p>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
        <p className="label highlights__label">Linha do tempo completa</p>
        <ol className="gitlog" ref={lineRef}>
          {JOBS.map((job) => {
            const current = job.when.includes("atual");
            return (
              <li key={`${job.when}-${job.title}`} className={current ? "is-current" : undefined}>
                <p className="gitlog__meta">
                  <span className="gitlog__hash" aria-hidden="true">{shortHash(job.title + job.when)}</span>
                  <span className="gitlog__when">{job.when}</span>
                  {current && <span className="gitlog__ref">em curso</span>}
                </p>
                <h3>{job.title} {job.note && <span className="gitlog__note">{job.note}</span>}</h3>
                <p className="gitlog__org">{job.org}</p>
                <ul>{job.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Formação: tabela de revisões ---------- */
export function Education() {
  const ref = useRef<HTMLElement>(null);
  usePlotIn(ref);
  return (
    <section id="formacao" ref={ref} className="sheet" aria-labelledby="education-title">
      <div className="wrap">
        <SheetHead id="education-title" title="Formação & cursos" />
        <table className="rev-table rev-table--major">
          <caption className="label">Formação</caption>
          <thead><tr><th scope="col">Data</th><th scope="col">Descrição</th><th scope="col">Origem</th></tr></thead>
          <tbody>
            {CREDENTIALS.map((item) => (
              <tr key={item.title}>
                <td className="rev-table__when">{item.when}</td>
                <th scope="row" className="rev-table__title">{item.title}</th>
                <td className="rev-table__src">{item.source}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <table className="rev-table">
          <caption className="label">Cursos</caption>
          <thead><tr><th scope="col">Área</th><th scope="col">Curso</th><th scope="col">Origem</th></tr></thead>
          <tbody>
            {COURSES.map((course) => (
              <tr key={course.title}>
                <td className="rev-table__when">{course.area}</td>
                <th scope="row" className="rev-table__title">{course.title}</th>
                <td className="rev-table__src">{course.source}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/* ---------- Contato ---------- */
export function Contact() {
  const ref = useRef<HTMLElement>(null);
  usePlotIn(ref);
  return (
    <section id="contato" ref={ref} className="sheet sheet--deep contact" aria-labelledby="contact-title">
      <div className="wrap">
        <SheetHead id="contact-title" title="Vamos conversar?" />
        <div className="contact__paths">
          <article className="contact__path">
            <h3>Solicitar orçamento</h3>
            <p>Precisa testar uma aplicação ou API, ou revisar a segurança de um servidor Linux? Conte o objetivo, sem enviar senhas ou endereços, e definimos o escopo juntos.</p>
            <div className="contact__actions">
              <a className="btn btn--solid" href={SECURITY_WHATSAPP_URL} {...EXT}><MessageCircle {...ICON} /> Orçamento pelo WhatsApp</a>
              <a className="btn" href="/seguranca/#orcamento">Preencher formulário <ArrowRight {...ICON} className="icon icon--go" /></a>
            </div>
          </article>
          <article className="contact__path">
            <h3>Contato profissional</h3>
            <p>Aberto a vagas de pentest, segurança de aplicações (AppSec), segurança Linux e DevSecOps, e a colaborações em pesquisa. Para recrutadores, oportunidades e networking.</p>
            <div className="contact__actions">
              <a className="btn btn--solid" href={`mailto:${CONTACT.email}`}><Mail {...ICON} /> {CONTACT.email}</a>
            </div>
          </article>
        </div>
        <ul className="socials" aria-label="Perfis e currículo">
          <li><a href={CONTACT.linkedin} {...EXT}>LinkedIn <ArrowUpRight {...ICON} className="icon icon--out" /></a></li>
          <li><a href={CONTACT.github} {...EXT}>GitHub <ArrowUpRight {...ICON} className="icon icon--out" /></a></li>
          <li><a href={CONTACT.dockerHub} {...EXT}>Docker Hub <ArrowUpRight {...ICON} className="icon icon--out" /></a></li>
          <li><a href={CONTACT.resume} download={CONTACT.resumeName}>Currículo (PDF) <FileDown {...ICON} /></a></li>
        </ul>
      </div>
    </section>
  );
}
