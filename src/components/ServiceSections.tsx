import { useRef, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Check, Info, Layers, Mail, MessageCircle, ShieldCheck } from "lucide-react";
import {
  CHALLENGES, CONTACT, EMAIL_QUOTE_URL, ENGAGEMENTS, PROCESS, RELATED, SERVICE_OPTIONS, SOLUTIONS, WHATSAPP_URL,
  type Reference,
} from "../data/content";
import { useGrowLine, usePlotIn } from "../lib/motion";
import { SheetHead } from "./Chrome";
import { QuoteForm, type QuoteFormProps } from "./QuoteForm";

const ICON = { size: 18, strokeWidth: 1.75, "aria-hidden": true, className: "icon" } as const;
const EXT = { target: "_blank", rel: "noopener noreferrer" } as const;

export function ServicesHero() {
  return (
    <section id="topo" className="hero services-hero" aria-labelledby="services-title">
      <div className="wrap">
        <nav aria-label="Trilha de navegação">
          <p className="crumb"><a href="/">portfólio</a><span aria-hidden="true">/</span><span aria-current="page">desenvolvimento e automação</span></p>
        </nav>
        <div className="hero__grid">
          <div>
            <h1 id="services-title">Desenvolvimento seguro e automação.</h1>
            <p className="hero__lead">
              Meu foco é <a href="/seguranca/">pentest e segurança Linux</a>. Quando o projeto pede, também desenvolvo sistemas, APIs e
              automações, com autenticação, permissões e segredos tratados desde o início.
            </p>
            <div className="hero__actions">
              <a className="btn btn--solid" data-cta="whatsapp" href={WHATSAPP_URL} {...EXT}><MessageCircle {...ICON} /> Solicitar orçamento pelo WhatsApp</a>
              <a className="btn" href="#orcamento">Preencher formulário</a>
            </div>
            <p className="hero__sign"><span>Tiago Marapara Leão</span><span>Santarém/PA · todo o Brasil</span></p>
          </div>
          <aside className="order" aria-label="Resumo dos serviços e da forma de atendimento">
            <div className="order__head"><span className="label">Ordem de serviço</span><span className="mono">OS-01</span></div>
            <dl className="order__list">
              <div><dt>01</dt><dd><strong>Proteger</strong><span>Pentest e segurança Linux, o serviço principal.</span></dd></div>
              <div><dt>02</dt><dd><strong>Desenvolver</strong><span>Sistemas e APIs com segurança desde o código.</span></dd></div>
              <div><dt>03</dt><dd><strong>Automatizar</strong><span>Relatórios, integrações e rotinas.</span></dd></div>
            </dl>
            <ul className="order__notes">
              <li><Check {...ICON} /> Do diagnóstico à entrega.</li>
              <li><Check {...ICON} /> Contato direto comigo.</li>
              <li><Check {...ICON} /> Escopo e proposta personalizados.</li>
            </ul>
          </aside>
        </div>
        <ul className="expertise" aria-label="Tecnologias e áreas de experiência">
          {["Python", "FastAPI & APIs REST", "SQL & ERP", "Linux & Docker", "CI/CD", "Segurança web"].map((item) => (
            <li key={item} className="chip">{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Solutions({ onPick }: { onPick: (id: string) => void }) {
  const ref = useRef<HTMLElement>(null);
  usePlotIn(ref);
  return (
    <section id="solucoes" ref={ref} className="sheet sheet--deep" aria-labelledby="solutions-title">
      <div className="wrap">
        <SheetHead
          id="solutions-title"
          title={<>Um desafio real.<br />Uma solução que faz sentido.</>}
          intro="A segurança vem primeiro. O desenvolvimento e a automação completam o trabalho quando a correção ou a sua operação precisam de um sistema melhor."
        />
        {SOLUTIONS.map((solution) => (
          <article key={solution.id} id={solution.id} className="solution">
            <div>
              <h3>{solution.title}</h3>
              <p className="solution__tag">{solution.tagline}</p>
            </div>
            <div>
              <p className="solution__intro">{solution.intro}</p>
              <ul>
                {solution.items.map((item, index) => (
                  <li key={item}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{item}</li>
                ))}
              </ul>
              <p className="solution__scope"><Info {...ICON} /> {solution.scope}</p>
              <div className="solution__links">
                {/* biome-ignore lint/a11y/useValidAnchor: navegação até o formulário também funciona sem JavaScript. */}
                <a className="text-link" href="#orcamento" data-service={solution.id} onClick={() => onPick(solution.id)}>
                  {solution.cta} <ArrowRight {...ICON} className="icon icon--go" />
                </a>
                {solution.more && (
                  <a className="text-link" href={solution.more.href}>
                    <ShieldCheck {...ICON} /> {solution.more.label} <ArrowUpRight {...ICON} className="icon icon--out" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Challenges() {
  const ref = useRef<HTMLElement>(null);
  usePlotIn(ref);
  return (
    <section id="desafios" ref={ref} className="sheet" aria-labelledby="challenges-title">
      <div className="wrap">
        <SheetHead id="challenges-title" title="Isso acontece na sua empresa?" />
        <dl className="challenge-list">
          {CHALLENGES.map(([quote, answer]) => (
            <div key={quote}>
              <dt>{quote}</dt>
              <dd><ArrowRight {...ICON} /> {answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Process({
  id = "processo",
  title = "Clareza em cada etapa.",
  intro = "Cada serviço é personalizado conforme escopo, complexidade e necessidades. Você acompanha as decisões e sabe o que será entregue.",
  steps = PROCESS,
  deep = true,
  children,
}: {
  id?: string;
  title?: ReactNode;
  intro?: ReactNode;
  steps?: { title: string; text: string }[];
  deep?: boolean;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const flowRef = useRef<HTMLOListElement>(null);
  usePlotIn(ref);
  useGrowLine(flowRef);
  return (
    <section id={id} ref={ref} className={`sheet${deep ? " sheet--deep" : ""}`} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <SheetHead id={`${id}-title`} title={title} intro={intro} />
        <ol className={`flow flow--${steps.length}`} ref={flowRef}>
          {steps.map((step, index) => (
            <li key={step.title}>
              <span className="flow__n" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
        {children}
      </div>
    </section>
  );
}

/** Tabela de referências para projetos do portfólio. */
export function ReferenceTable({ items, caption }: { items: Reference[]; caption: string }) {
  return (
    <table className="related">
      <caption className="sr-only">{caption}</caption>
      <thead><tr><th scope="col">Tipo</th><th scope="col">Projeto</th><th scope="col">O que demonstra</th></tr></thead>
      <tbody>
        {items.map((item) => (
          <tr key={item.anchor}>
            <td className="related__kind">{item.kind}</td>
            <th scope="row" className="related__title"><a href={`/#${item.anchor}`}>{item.title} <ArrowUpRight {...ICON} className="icon icon--out" /></a></th>
            <td className="related__text">{item.text}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function Related() {
  const ref = useRef<HTMLElement>(null);
  usePlotIn(ref);
  return (
    <section id="projetos-relacionados" ref={ref} className="sheet" aria-labelledby="related-title">
      <div className="wrap">
        <SheetHead
          id="related-title" title="Da prática ao seu próximo projeto."
          intro="Projetos reais do meu portfólio que ilustram a base técnica dos serviços. Projetos pessoais demonstram capacidades e não representam contratos comerciais. Os detalhes e links de cada projeto permanecem no portfólio."
        />
        <ReferenceTable items={RELATED} caption="Projetos de referência" />
        <p className="related__more"><a className="text-link" href="/#projetos">Ver portfólio completo <ArrowUpRight {...ICON} className="icon icon--out" /></a></p>
        <aside className="tech-note" aria-labelledby="tech-note-title">
          <Layers {...ICON} size={26} />
          <div>
            <h3 id="tech-note-title">Engenharia com contexto de operação.</h3>
            <p>
              Minha experiência com Python, FastAPI, SQL, ERP, Docker, Linux, CI/CD, automação e segurança web ajuda a conectar
              desenvolvimento e infraestrutura. Sou estudante de Sistemas de Informação na UFOPA e atuo em tecnologia.{" "}
              <a href="/#experiencia">Conheça minha trajetória profissional.</a>
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}

export function Engagements() {
  const ref = useRef<HTMLElement>(null);
  usePlotIn(ref);
  return (
    <section id="contratacao" ref={ref} className="sheet sheet--deep" aria-labelledby="engagements-title">
      <div className="wrap">
        <SheetHead id="engagements-title" title="O formato acompanha a necessidade." />
        <div className="engagements">
          {ENGAGEMENTS.map((item) => (
            <article key={item.code}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <div className="engagements__foot">
          <p>Proposta personalizada após entender seu desafio, o escopo e a complexidade.</p>
          <a className="btn" href="#orcamento">Solicitar proposta personalizada <ArrowRight {...ICON} className="icon icon--go" /></a>
        </div>
      </div>
    </section>
  );
}

interface QuoteProps extends Omit<QuoteFormProps, "options"> {
  options?: QuoteFormProps["options"];
  title?: string;
  intro?: string;
  code?: string;
}

export function Quote({
  title = "Vamos conversar sobre o próximo passo da sua empresa?",
  intro = "Conte um pouco sobre o desafio que sua empresa enfrenta. Podemos avaliar uma solução adequada às suas necessidades.",
  code = "OS-02",
  options = SERVICE_OPTIONS,
  ...form
}: QuoteProps) {
  return (
    <section id="orcamento" className="sheet" aria-labelledby="quote-title">
      <div className="wrap quote">
        <div>
          <h2 id="quote-title">{title}</h2>
          <p className="quote__intro">{intro}</p>
          <p className="quote__help">Atendimento direto com Tiago Marapara Leão, de forma remota para empresas de todo o Brasil.</p>
          <ul className="channels">
            <li>
              <span className="label">WhatsApp · canal principal</span>
              <a id="commercial-whatsapp" href={`https://wa.me/${CONTACT.whatsappNumber}`} {...EXT}><MessageCircle {...ICON} /> {CONTACT.whatsappDisplay}</a>
            </li>
            <li>
              <span className="label">E-mail</span>
              <a id="commercial-email" href={EMAIL_QUOTE_URL}><Mail {...ICON} /> {CONTACT.email}</a>
            </li>
          </ul>
          <p className="quote__help">Prefere contato profissional, vagas ou networking? <a href="/#contato">Acesse o contato do portfólio.</a></p>
        </div>
        <div className="sheet-paper">
          <div className="sheet-paper__head"><span className="label">Pedido de orçamento</span><span className="mono">{code}</span></div>
          <div className="sheet-paper__body">
            <p id="email-flow" className="form-help">
              Preencha os dados e escolha como enviar: pelo WhatsApp, canal principal de atendimento, ou por e-mail. A mensagem é
              montada no seu dispositivo e só é enviada quando você confirmar no WhatsApp ou no seu aplicativo de e-mail.
            </p>
            <noscript>
              <p>
                Para solicitar orçamento, envie seu nome, empresa, serviço desejado e uma breve descrição do desafio pelo{" "}
                <a href={`https://wa.me/${CONTACT.whatsappNumber}`} {...EXT}>WhatsApp {CONTACT.whatsappDisplay}</a> ou para{" "}
                <a href={EMAIL_QUOTE_URL}>{CONTACT.email}</a>.
              </p>
            </noscript>
            <QuoteForm options={options} {...form} />
          </div>
        </div>
      </div>
    </section>
  );
}
