import { useRef } from "react";
import { ArrowRight, ArrowUpRight, Check, FileText, Lock, MessageCircle, Minus, Plus } from "lucide-react";
import { whatsappWith } from "../data/content";
import { SECURITY_OPTIONS, type ExternalRef, type InternalLink, type SecurityService } from "../data/security-pages";
import { usePlotIn } from "../lib/motion";
import { SheetHead } from "./Chrome";
import { Inline } from "./Inline";
import { Process, Quote, ReferenceTable } from "./ServiceSections";

const ICON = { size: 18, strokeWidth: 1.75, "aria-hidden": true, className: "icon" } as const;
const EXT = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Trilha visível; a mesma hierarquia vai para o BreadcrumbList em src/seo/routes.ts. */
export function Crumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Trilha de navegação">
      <p className="crumb">
        {items.map((item, index) => (
          <span key={item.label} className="crumb__step">
            {item.href ? <a href={item.href}>{item.label}</a> : <span aria-current="page">{item.label}</span>}
            {index < items.length - 1 && <span aria-hidden="true">/</span>}
          </span>
        ))}
      </p>
    </nav>
  );
}

export function ServiceHero({ service }: { service: SecurityService }) {
  return (
    <section id="topo" className="hero services-hero" aria-labelledby="service-title">
      <div className="wrap">
        <Crumbs items={[{ href: "/", label: "portfólio" }, { href: "/seguranca/", label: "pentest e segurança linux" }, { label: service.title.toLowerCase() }]} />
        <div className="hero__grid">
          <div>
            <h1 id="service-title">{service.h1}</h1>
            <p className="hero__lead">{service.lead}</p>
            <div className="hero__actions">
              <a className="btn btn--solid" data-cta="whatsapp" href={whatsappWith(service.whatsapp)} {...EXT}>
                <MessageCircle {...ICON} /> Conversar pelo WhatsApp
              </a>
              <a className="btn" href="#orcamento">{service.cta}</a>
            </div>
            <p className="hero__sign"><span>Tiago Marapara Leão</span><span>Santarém/PA · atendimento remoto no Brasil</span></p>
          </div>
          <aside className="order" aria-label={`Resumo: ${service.title}`}>
            <div className="order__head"><span className="label">Escopo típico</span><span className="mono">{service.code}</span></div>
            <ul className="order__notes order__notes--scope">
              {service.items.map((item) => <li key={item}><Check {...ICON} /> {item}</li>)}
            </ul>
            <p className="order__foot"><FileText {...ICON} /> <span><strong>Entrega:</strong> {service.deliverable}</span></p>
            <ul className="order__notes">
              <li><Lock {...ICON} /> Somente com autorização por escrito.</li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Checklist({ title, items, mark = ">" }: { title: string; items: string[]; mark?: string }) {
  return (
    <div className="checklist">
      <h3>{title}</h3>
      <ul>
        {items.map((item) => <li key={item}><span className="checklist__mark" aria-hidden="true">{mark}</span><span><Inline text={item} /></span></li>)}
      </ul>
    </div>
  );
}

export function ServiceFit({ service }: { service: SecurityService }) {
  const ref = useRef<HTMLElement>(null);
  usePlotIn(ref);
  return (
    <section id="quando" ref={ref} className="sheet sheet--deep" aria-labelledby="quando-title">
      <div className="wrap">
        <SheetHead id="quando-title" title="Quando faz sentido." intro={service.text} />
        <div className="checklists">
          <Checklist title="Sinais de que é a hora" items={service.problems} mark="!" />
          <Checklist title="Para quem é" items={service.audience} />
        </div>
      </div>
    </section>
  );
}

export function ServiceScope({ service }: { service: SecurityService }) {
  const ref = useRef<HTMLElement>(null);
  usePlotIn(ref);
  return (
    <section id="escopo" ref={ref} className="sheet" aria-labelledby="escopo-title">
      <div className="wrap">
        <SheetHead
          id="escopo-title"
          title="Escopo."
          intro="O escopo final é definido por escrito na proposta, junto com a autorização. Estes são os pontos que normalmente entram, e os que ficam de fora."
        />
        <div className="rules">
          <article className="rules__col pane">
            <h3 className="pane__title"><Plus {...ICON} size={20} /> O que é avaliado</h3>
            <p className="rules__file" aria-hidden="true">/etc/escopo/{service.slug}.inclui</p>
            <ul>
              {service.inScope.map((item) => (
                <li key={item}><span className="rules__tag rules__tag--req" aria-hidden="true">IN</span><span>{item}</span></li>
              ))}
            </ul>
          </article>
          <article className="rules__col pane">
            <h3 className="pane__title"><Minus {...ICON} size={20} /> Fora do escopo</h3>
            <p className="rules__file" aria-hidden="true">/etc/escopo/{service.slug}.exclui</p>
            <ul>
              {service.outScope.map((item) => (
                <li key={item}><span className="rules__tag rules__tag--deny" aria-hidden="true">OUT</span><span>{item}</span></li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

export function ServiceMethod({ service }: { service: SecurityService }) {
  return (
    <Process
      id="metodologia"
      title="Como o trabalho acontece."
      intro="Cada etapa tem um objetivo e uma entrega definidos. Você acompanha o andamento e pode interromper a atividade."
      steps={service.steps}
    >
      <ExternalRefs items={service.references} title="Referências técnicas" note="Referências públicas que orientam o trabalho. Não representam certificações." />
    </Process>
  );
}

export function ServiceDeliverables({ service }: { service: SecurityService }) {
  const ref = useRef<HTMLElement>(null);
  usePlotIn(ref);
  return (
    <section id="entregaveis" ref={ref} className="sheet" aria-labelledby="entregaveis-title">
      <div className="wrap">
        <SheetHead id="entregaveis-title" title="Entregáveis e benefícios." intro="O que você recebe ao final e o que isso muda para a empresa." />
        <div className="checklists">
          <Checklist title="O que você recebe" items={service.deliverables} mark="+" />
          <Checklist title="Benefícios" items={service.benefits} />
        </div>
        <div className="limits">
          <h3 className="limits__title">Limitações</h3>
          <ul>{service.limits.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

export function ExternalRefs({ items, title, note }: { items: ExternalRef[]; title: string; note?: string }) {
  return (
    <div className="refs">
      <h3 className="label">{title}</h3>
      <ul className="refs__links">
        {items.map((item) => (
          <li key={item.href}>
            <a href={item.href} {...EXT}>{item.label} <ArrowUpRight {...ICON} className="icon icon--out" /><span className="sr-only"> (abre em nova aba)</span></a>
          </li>
        ))}
      </ul>
      {note && <p className="refs__note">{note}</p>}
    </div>
  );
}

export function NextLinks({ items, title = "Continue lendo" }: { items: InternalLink[]; title?: string }) {
  return (
    <div className="next-links">
      <h3 className="label">{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item.href}>
            <a className="next-links__link" href={item.href}>{item.label} <ArrowRight {...ICON} className="icon icon--go" /></a>
            <span>{item.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ServiceRelated({ service }: { service: SecurityService }) {
  const ref = useRef<HTMLElement>(null);
  usePlotIn(ref);
  return (
    <section id="relacionados" ref={ref} className="sheet" aria-labelledby="relacionados-title">
      <div className="wrap">
        <SheetHead
          id="relacionados-title"
          title="Projetos e leituras relacionados."
          intro="Trabalhos sob contrato ou institucionais aparecem sem identificar contratante, ambiente, achados ou valores. Projetos pessoais demonstram capacidades e não representam contratos comerciais."
        />
        <ReferenceTable items={service.projects} caption={`Projetos relacionados a ${service.title}`} />
        <NextLinks items={service.links} />
      </div>
    </section>
  );
}

export function ServiceQuote({ service, value, onChange }: { service: SecurityService; value: string; onChange: (id: string) => void }) {
  return (
    <Quote
      title={`${service.cta}.`}
      intro="Conte o que precisa ser avaliado e o objetivo. Na primeira conversa definimos escopo, autorização e formato da entrega."
      code={`OS-${service.code}`}
      options={SECURITY_OPTIONS}
      service={value}
      onServiceChange={onChange}
      requireAuthorization
      descriptionPlaceholder={service.placeholder}
      descriptionHelp="De 20 a 1.500 caracteres. Descreva o tipo de ambiente, sem endereços, IPs, senhas, tokens, vulnerabilidades conhecidas ou dados confidenciais: esses detalhes são tratados depois, sob sigilo."
    />
  );
}
