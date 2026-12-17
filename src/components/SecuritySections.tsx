import { useRef } from "react";
import { ArrowRight, Ban, Check, FileText, Lock, MessageCircle, ShieldCheck } from "lucide-react";
import {
  SECURITY_DELIVERABLES, SECURITY_LIMITS, SECURITY_METHOD, SECURITY_REFERENCES, SECURITY_RELATED, SECURITY_RULES,
  SECURITY_WHATSAPP_URL,
} from "../data/content";
import { SECURITY_OPTIONS, SECURITY_SERVICES, securityServicePath, type Pillar } from "../data/security-pages";
import { usePlotIn } from "../lib/motion";
import { SheetHead } from "./Chrome";
import { Process, Quote, ReferenceTable } from "./ServiceSections";

const ICON = { size: 18, strokeWidth: 1.75, "aria-hidden": true, className: "icon" } as const;
const EXT = { target: "_blank", rel: "noopener noreferrer" } as const;

export function SecurityHero() {
  return (
    <section id="topo" className="hero services-hero" aria-labelledby="security-title">
      <div className="wrap">
        <nav aria-label="Trilha de navegação">
          <p className="crumb">
            <a href="/">portfólio</a><span aria-hidden="true">/</span>
            <span aria-current="page">pentest e segurança linux</span>
          </p>
        </nav>
        <div className="hero__grid">
          <div>
            <h1 id="security-title">Consultoria em pentest e segurança Linux.</h1>
            <p className="hero__lead">
              Testo aplicações web e APIs e avalio e fortaleço servidores e serviços Linux. O trabalho começa com autorização
              formal e escopo por escrito e termina com um relatório que a sua equipe consegue usar, sob sigilo.
            </p>
            <div className="hero__actions">
              <a className="btn btn--solid" data-cta="whatsapp" href={SECURITY_WHATSAPP_URL} {...EXT}><MessageCircle {...ICON} /> Conversar pelo WhatsApp</a>
              <a className="btn" href="#orcamento">Solicitar orçamento</a>
            </div>
            <p className="hero__sign"><span>Tiago Marapara Leão</span><span>Santarém, Pará · atendimento remoto em todo o Brasil</span></p>
          </div>
          <aside className="order" aria-label="Resumo da consultoria">
            <div className="order__head"><span className="label">Ordem de serviço</span><span className="mono">OS-SEC</span></div>
            <dl className="order__list">
              <div><dt>01</dt><dd><strong>Testar</strong><span>Pentest de aplicações web e APIs.</span></dd></div>
              <div><dt>02</dt><dd><strong>Fortalecer</strong><span>Auditoria e hardening de servidores Linux.</span></dd></div>
              <div><dt>03</dt><dd><strong>Corrigir</strong><span>Gestão de vulnerabilidades, remediação e reteste.</span></dd></div>
            </dl>
            <ul className="order__notes">
              <li><Check {...ICON} /> Somente com autorização por escrito.</li>
              <li><Check {...ICON} /> Relatório executivo e técnico.</li>
              <li><Check {...ICON} /> Sigilo sobre ambiente e resultados.</li>
            </ul>
          </aside>
        </div>
        <ul className="expertise" aria-label="Referências e áreas de atuação">
          {["Aplicações web", "APIs REST", "Servidores Linux e VPS", "Nginx e Apache", "Docker", "OWASP", "CIS Benchmarks"].map((item) => (
            <li key={item} className="chip">{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const GROUPS: { id: Pillar; title: string; text: string }[] = [
  { id: "pentest", title: "Pentest de aplicações e APIs", text: "Para saber o que alguém conseguiria fazer no seu sistema, com ou sem uma conta de acesso, e confirmar se as correções funcionaram." },
  { id: "linux", title: "Segurança de servidores e serviços Linux", text: "Para saber o que está exposto, quem tem acesso e o que precisa mudar em servidores, VPS, serviços web e containers." },
  { id: "apoio", title: "Apoio técnico", text: "Serviços complementares, para tratar a causa no código e manter a correção nas próximas entregas." },
];

export function SecurityServices({ onPick }: { onPick: (id: string) => void }) {
  const ref = useRef<HTMLElement>(null);
  usePlotIn(ref);
  return (
    <section id="servicos-seguranca" ref={ref} className="sheet sheet--deep" aria-labelledby="security-services-title">
      <div className="wrap">
        <SheetHead
          id="security-services-title"
          title="Escolha por onde começar."
          intro="Se a dúvida é sobre o sistema que as pessoas usam, comece pelo pentest. Se é sobre a máquina onde ele roda, comece pela auditoria Linux."
        />
        {GROUPS.map((group) => (
          <div key={group.id} id={group.id} className="svc-group">
            <h3 className="svc-group__title">{group.title}</h3>
            <p className="svc-group__text">{group.text}</p>
            <div className={`svc-grid${group.id === "apoio" ? " svc-grid--2" : ""}`}>
              {SECURITY_SERVICES.filter((item) => item.pillar === group.id).map((item) => (
                <article key={item.id} id={`servico-${item.id}`} className="svc">
                  <span className="svc__code" aria-hidden="true">{item.code}</span>
                  <h4><a className="svc__title" href={securityServicePath(item)}>{item.title}</a></h4>
                  <p>{item.text}</p>
                  {group.id !== "apoio" && <ul>{item.items.map((point) => <li key={point}>{point}</li>)}</ul>}
                  <p className="svc__deliverable"><FileText {...ICON} /> <span><strong>Entrega:</strong> {item.deliverable}</span></p>
                  <p className="svc__links">
                    <a className="text-link" href={securityServicePath(item)}>
                      Como funciona <span className="sr-only">o serviço de {item.title}</span> <ArrowRight {...ICON} className="icon icon--go" />
                    </a>
                    {/* biome-ignore lint/a11y/useValidAnchor: navegação até o formulário também funciona sem JavaScript. */}
                    <a className="svc__quote" href="#orcamento" data-service={item.id} onClick={() => onPick(item.id)}>
                      Pedir orçamento <span className="sr-only">de {item.title}</span>
                    </a>
                  </p>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function SecurityMethod() {
  return (
    <Process
      id="metodologia"
      deep={false}
      title="Metodologia de trabalho."
      intro="Um processo previsível, do escopo ao reteste. Você sabe o que será testado, como, quando e o que recebe ao final."
      steps={SECURITY_METHOD}
    >
      <div className="refs">
        <p className="label" id="refs-title">Referências técnicas</p>
        <ul className="refs__list" aria-labelledby="refs-title">
          {SECURITY_REFERENCES.map((item) => <li key={item} className="chip">{item}</li>)}
        </ul>
        <p className="refs__note">Referências públicas usadas para orientar o trabalho. Não representam certificações.</p>
      </div>
    </Process>
  );
}

export function SecurityDeliverables() {
  const ref = useRef<HTMLElement>(null);
  usePlotIn(ref);
  return (
    <section id="entregaveis" ref={ref} className="sheet sheet--deep" aria-labelledby="deliverables-title">
      <div className="wrap">
        <SheetHead
          id="deliverables-title"
          title="Entregáveis."
          intro="Os entregáveis variam conforme o serviço contratado e ficam definidos na proposta."
        />
        <table className="related">
          <caption className="sr-only">Entregáveis dos serviços de pentest e segurança Linux</caption>
          <thead><tr><th scope="col">Público</th><th scope="col">Entregável</th><th scope="col">Conteúdo</th></tr></thead>
          <tbody>
            {SECURITY_DELIVERABLES.map((item) => (
              <tr key={item.title}>
                <td className="related__kind">{item.audience}</td>
                <th scope="row" className="related__title related__title--plain">{item.title}</th>
                <td className="related__text">{item.text}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <details id="relatorio-demonstrativo" className="faq__item report-sample">
          <summary><span className="faq__q">Ver modelo hipotético de relatório de pentest</span></summary>
          <div className="faq__a">
            <p>
              <strong>Aviso.</strong> Este modelo mostra apenas a estrutura do documento. A organização, o sistema e a situação
              foram inventados, nenhum teste foi executado para escrevê-lo e nada aqui vem de trabalhos reais. Por isso não há
              capturas de tela, requisições nem resultados.
            </p>
            <h3>Cenário imaginado</h3>
            <p>Uma biblioteca comunitária fictícia usa um sistema interno para controlar empréstimos e renovações de livros.</p>
            <p><strong>Escopo.</strong> Tela de renovação, com dois perfis: leitor e bibliotecário. Catálogo público e envio de e-mails ficariam de fora.</p>
            <p><strong>Resumo executivo.</strong> Em linguagem de negócio, esta parte diria o que poderia acontecer, quem seria afetado e qual decisão é necessária. No exemplo: leitores poderiam manter um livro por tempo indefinido, prejudicando a fila de espera.</p>
            <h3>Como um achado seria descrito</h3>
            <p><strong>Título.</strong> Limite de renovações conferido apenas na tela.</p>
            <p><strong>Condição.</strong> O sistema imaginado esconde o botão depois da segunda renovação, mas o servidor não repete a regra.</p>
            <p><strong>Evidência.</strong> Em um trabalho real, aqui entrariam os passos de reprodução e o registro mínimo que comprova o comportamento, com dados pessoais ocultos. Neste modelo, o campo fica vazio de propósito.</p>
            <p><strong>Risco.</strong> Severidade técnica e prioridade para o negócio apareceriam separadas, com a justificativa de cada uma.</p>
            <p><strong>Correção.</strong> Validar o limite no servidor a cada pedido de renovação e criar um teste automatizado para a regra.</p>
            <p><strong>Critério de reteste.</strong> Um pedido acima do limite deve ser recusado para o leitor e continuar permitido ao bibliotecário autorizado.</p>
            <p>Em auditorias Linux, a estrutura muda um pouco: cada item traz a configuração encontrada, a recomendada, a forma de aplicar, de validar e de reverter.</p>
            <p><a href="/blog/relatorio-de-pentest/">Entenda cada parte de um relatório de pentest</a>.</p>
          </div>
        </details>
        <p className="solution__scope">
          <Lock {...ICON} />
          Relatórios e evidências são confidenciais: ficam criptografados, são compartilhados só com o contratante e descartados
          ao fim do prazo acordado. Nenhum trabalho é citado como portfólio sem autorização por escrito, e mesmo assim sem
          identificar contratante, ambiente ou resultados.
        </p>
      </div>
    </section>
  );
}

export function SecurityRules() {
  const ref = useRef<HTMLElement>(null);
  usePlotIn(ref);
  return (
    <section id="autorizacao" ref={ref} className="sheet" aria-labelledby="rules-title">
      <div className="wrap">
        <SheetHead
          id="rules-title"
          title="Regras de autorização."
          intro="Só inicio uma avaliação com autorização por escrito de quem responde pelo sistema. O pedido de orçamento serve para definir a proposta."
        />
        <div className="rules">
          <article className="rules__col pane">
            <h3 className="pane__title"><ShieldCheck {...ICON} size={20} /> Antes de começar</h3>
            <p className="rules__file" aria-hidden="true">/etc/engajamento/exige.conf</p>
            <ol>
              {SECURITY_RULES.map((rule) => (
                <li key={rule}><span className="rules__tag rules__tag--req" aria-hidden="true">REQUIRE</span><span>{rule}</span></li>
              ))}
            </ol>
          </article>
          <article className="rules__col pane">
            <h3 className="pane__title"><Ban {...ICON} size={20} /> O que eu não faço</h3>
            <p className="rules__file" aria-hidden="true">/etc/engajamento/nega.conf</p>
            <ul>
              {SECURITY_LIMITS.map((limit) => (
                <li key={limit}><span className="rules__tag rules__tag--deny" aria-hidden="true">DENY</span><span>{limit}</span></li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

export function SecurityExperience() {
  const ref = useRef<HTMLElement>(null);
  usePlotIn(ref);
  return (
    <section id="atuacao" ref={ref} className="sheet sheet--deep" aria-labelledby="security-experience-title">
      <div className="wrap">
        <SheetHead
          id="security-experience-title"
          title="Atuação e projetos."
          intro="Trabalhos sob contrato ou em projetos institucionais aparecem sem identificar contratantes, ambientes, achados ou valores. Projetos pessoais demonstram capacidades e não representam contratos comerciais."
        />
        <ReferenceTable items={SECURITY_RELATED} caption="Atuação e projetos de segurança" />
        <p className="related__more"><a className="text-link" href="/#experiencia">Ver experiência completa <ArrowRight {...ICON} className="icon icon--go" /></a></p>
      </div>
    </section>
  );
}

export function SecurityQuote({ service, onServiceChange }: { service: string; onServiceChange: (id: string) => void }) {
  return (
    <Quote
      title="Vamos definir o escopo?"
      intro="Conte o que precisa ser avaliado e o objetivo. Na primeira conversa definimos escopo, autorização e formato da entrega."
      code="OS-SEC"
      options={SECURITY_OPTIONS}
      service={service}
      onServiceChange={onServiceChange}
      requireAuthorization
      descriptionPlaceholder="O que precisa ser avaliado (aplicação web, API, servidor Linux, containers)? Qual é o objetivo?"
      descriptionHelp="De 20 a 1.500 caracteres. Descreva o tipo de ambiente, sem endereços, IPs, credenciais, vulnerabilidades conhecidas ou dados confidenciais: esses detalhes são tratados depois, sob sigilo."
    />
  );
}
