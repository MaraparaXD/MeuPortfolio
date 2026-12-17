import { useEffect, useRef, useState, type FormEvent } from "react";
import { flushSync } from "react-dom";
import { Copy, Mail, MessageCircle } from "lucide-react";
import { CONTACT, type QuoteOption } from "../data/content";

type Field = "nome" | "empresa" | "email" | "servico" | "descricao" | "prazo" | "autorizacao";
type Values = Record<Field, string>;
type Channel = "whatsapp" | "email";

const RULES: Record<Field, { required?: boolean; min?: number; max?: number }> = {
  nome: { required: true, min: 2, max: 100 },
  empresa: { required: true, min: 2, max: 120 },
  email: { max: 160 },
  servico: { required: true },
  descricao: { required: true, min: 20, max: 1500 },
  prazo: { max: 100 },
  autorizacao: {},
};
const BASE_ORDER: Field[] = ["nome", "empresa", "email", "servico", "descricao", "prazo"];
const ICON = { size: 18, strokeWidth: 1.75, "aria-hidden": true, className: "icon" } as const;
const AUTHORIZED = "sim";
const AUTHORIZATION_LINE = "Autorização: declaro ser responsável pelo ambiente ou ter autorização para contratar a avaliação.";

interface Context { serviceIds: string[]; requireAuthorization: boolean }

function errorFor(field: Field, raw: string, context: Context): string {
  if (field === "autorizacao") {
    return context.requireAuthorization && raw !== AUTHORIZED ? "Confirme a autorização para continuar." : "";
  }
  const value = raw.trim();
  const rule = RULES[field];
  if (rule.required && !value) return "Preencha este campo.";
  if (!value) return "";
  if (rule.min && value.length < rule.min) return `Use pelo menos ${rule.min} caracteres.`;
  if (rule.max && value.length > rule.max) return `Use no máximo ${rule.max} caracteres.`;
  // Quebras de linha são permitidas somente na descrição.
  // biome-ignore lint/suspicious/noControlCharactersInRegex: rejeitar caracteres de controle antes de montar a mensagem.
  const forbidden = field === "descricao" ? /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/ : /[\u0000-\u001f\u007f]/;
  if (forbidden.test(value)) return "Remova os caracteres de controle deste campo.";
  if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Informe um e-mail válido, como nome@empresa.com.br.";
  if (field === "servico" && !context.serviceIds.includes(value)) return "Selecione um serviço da lista.";
  return "";
}

// Os dados entram apenas como texto (value/textContent do React) e em URIs codificadas.
function composeMessage(values: Values, service: string, newline: string) {
  return [
    "Olá, Tiago! Tudo bem?",
    "",
    "Gostaria de solicitar um orçamento para um serviço.",
    "",
    `Empresa: ${values.empresa.trim()}`,
    `Nome: ${values.nome.trim()}`,
    ...(values.email.trim() ? [`E-mail para retorno: ${values.email.trim()}`] : []),
    `Serviço desejado: ${service}`,
    `Descrição do projeto: ${values.descricao.trim()}`,
    `Prazo desejado: ${values.prazo.trim() || "A definir"}`,
    ...(values.autorizacao === AUTHORIZED ? [AUTHORIZATION_LINE] : []),
    "",
    "Aguardo seu retorno!",
  ].join(newline);
}

interface Draft { channel: Channel; href: string; message: string; help: string }

export interface QuoteFormProps {
  options: QuoteOption[];
  service: string;
  onServiceChange: (id: string) => void;
  descriptionPlaceholder?: string;
  descriptionHelp?: string;
  /** Exige a declaração de que quem pede pode autorizar a avaliação do ambiente. */
  requireAuthorization?: boolean;
}

export function QuoteForm({
  options, service, onServiceChange,
  descriptionPlaceholder = "Qual é o desafio? Como o processo funciona hoje? Que resultado você espera?",
  descriptionHelp = "De 20 a 1.500 caracteres. Não inclua senhas, acessos, dados de clientes ou informações confidenciais.",
  requireAuthorization = false,
}: QuoteFormProps) {
  const context: Context = { serviceIds: options.map((option) => option.id), requireAuthorization };
  const order: Field[] = requireAuthorization ? [...BASE_ORDER, "autorizacao"] : BASE_ORDER;
  const [ready, setReady] = useState(false);
  const [values, setValues] = useState<Omit<Values, "servico">>({ nome: "", empresa: "", email: "", descricao: "", prazo: "", autorizacao: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const [draft, setDraft] = useState<Draft | null>(null);
  const lastPrepared = useRef(-Infinity);
  const trapRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const fieldRefs = useRef<Partial<Record<Field, HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null>>>({});

  // Sem JavaScript o formulário fica oculto e o <noscript> orienta o contato direto.
  useEffect(() => setReady(true), []);

  const all: Values = { ...values, servico: service };

  const resetDraft = () => {
    setDraft(null);
    setStatus("");
    setCopyStatus("");
  };

  // Mudar o serviço por um link da página também invalida o rascunho anterior.
  const previousService = useRef(service);
  // biome-ignore lint/correctness/useExhaustiveDependencies: resetDraft usa setters estáveis e as opções são fixas por página.
  useEffect(() => {
    if (previousService.current !== service) {
      previousService.current = service;
      resetDraft();
      if (errors.servico) setErrors((current) => ({ ...current, servico: errorFor("servico", service, context) }));
    }
  }, [service, errors.servico]);

  const update = (field: Field, value: string) => {
    if (field === "servico") onServiceChange(value);
    else setValues((current) => ({ ...current, [field]: value }));
    resetDraft();
    if (errors[field]) setErrors((current) => ({ ...current, [field]: errorFor(field, value, context) }));
  };
  const blur = (field: Field) => setErrors((current) => ({ ...current, [field]: errorFor(field, all[field], context) }));

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    // Enter em um campo usa o primeiro botão: o WhatsApp, canal principal.
    const channel: Channel = submitter?.value === "email" ? "email" : "whatsapp";
    resetDraft();

    if (trapRef.current?.value) {
      setStatus("Não foi possível preparar a mensagem. Use os contatos indicados ao lado.");
      return;
    }
    const nextErrors = Object.fromEntries(order.map((field) => [field, errorFor(field, all[field], context)])) as Record<Field, string>;
    const invalid = order.filter((field) => nextErrors[field]);
    if (invalid.length) {
      flushSync(() => {
        setErrors(nextErrors);
        setStatus(`Revise ${invalid.length} campo(s) indicado(s) antes de continuar.`);
      });
      fieldRefs.current[invalid[0]]?.focus();
      return;
    }
    setErrors({});
    // Limita repetições na interface.
    if (performance.now() - lastPrepared.current < 5000) {
      setStatus("Aguarde alguns segundos antes de preparar outra mensagem.");
      return;
    }

    const serviceLabel = options.find((option) => option.id === service)?.label ?? "";
    let next: Draft;
    if (channel === "whatsapp") {
      const text = composeMessage(all, serviceLabel, "\n");
      // encodeURIComponent impede que os dados virem novos parâmetros da URL.
      const href = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;
      next = {
        channel,
        href,
        message: `Para: WhatsApp ${CONTACT.whatsappDisplay}\n\n${text}`,
        help: `O orçamento ainda não foi enviado. O WhatsApp foi aberto em uma nova aba com a mensagem pronta: confira o texto e toque em enviar. Se nada abriu, use o botão abaixo ou copie a mensagem e envie para ${CONTACT.whatsappDisplay}.`,
      };
      // Abertura iniciada pelo clique do visitante; a nova aba não recebe acesso a esta página.
      window.open(href, "_blank", "noopener,noreferrer");
    } else {
      const subject = `Solicitação de orçamento — ${values.empresa.trim()}`;
      const body = composeMessage(all, serviceLabel, "\r\n");
      const href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      next = {
        channel,
        href,
        message: `Para: ${CONTACT.email}\nAssunto: ${subject}\n\n${body}`,
        help: `O orçamento ainda não foi enviado. O envio depende do aplicativo de e-mail do seu dispositivo: confira a mensagem e envie por ele. Se o aplicativo não abrir ou não estiver configurado, copie o texto e envie pelo seu webmail para ${CONTACT.email}.`,
      };
      window.location.href = href;
    }

    flushSync(() => {
      setDraft(next);
      setStatus(channel === "whatsapp" ? "Mensagem preparada. Conclua o envio no WhatsApp." : "Mensagem preparada. Revise e conclua o envio no seu e-mail.");
    });
    lastPrepared.current = performance.now();
    titleRef.current?.focus();
  };

  const copy = async () => {
    if (!draft) return;
    const destination = draft.channel === "whatsapp" ? "no WhatsApp" : "no seu e-mail";
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(draft.message);
      setCopyStatus(`Mensagem copiada. Cole ${destination}, confira o destinatário e envie.`);
    } catch {
      messageRef.current?.focus();
      messageRef.current?.select();
      setCopyStatus(`Selecionei a mensagem. Use Ctrl+C, ⌘C ou a opção Copiar do dispositivo e cole ${destination}.`);
    }
  };

  const describe = (field: Field, extra?: string) => [extra, `${field}-error`].filter(Boolean).join(" ");
  const invalid = (field: Field) => Boolean(errors[field]);

  return (
    <>
      <form id="quote-form" noValidate hidden={!ready} aria-describedby="email-flow privacy-note" onSubmit={onSubmit}>
        <p className="form-help">Campos com * são obrigatórios.</p>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="nome">Nome *</label>
            <input type="text" id="nome" name="nome" autoComplete="name" required minLength={2} maxLength={100}
              aria-describedby={describe("nome")} aria-invalid={invalid("nome")}
              ref={(el) => { fieldRefs.current.nome = el; }}
              value={values.nome} onChange={(e) => update("nome", e.target.value)} onBlur={() => blur("nome")} />
            <span id="nome-error" className="field-error">{errors.nome}</span>
          </div>
          <div className="field">
            <label htmlFor="empresa">Empresa *</label>
            <input type="text" id="empresa" name="empresa" autoComplete="organization" required minLength={2} maxLength={120}
              aria-describedby={describe("empresa")} aria-invalid={invalid("empresa")}
              ref={(el) => { fieldRefs.current.empresa = el; }}
              value={values.empresa} onChange={(e) => update("empresa", e.target.value)} onBlur={() => blur("empresa")} />
            <span id="empresa-error" className="field-error">{errors.empresa}</span>
          </div>
          <div className="field field--full">
            <label htmlFor="email">E-mail <span className="field-hint">(opcional)</span></label>
            <input id="email" name="email" type="email" autoComplete="email" maxLength={160}
              aria-describedby={describe("email")} aria-invalid={invalid("email")}
              ref={(el) => { fieldRefs.current.email = el; }}
              value={values.email} onChange={(e) => update("email", e.target.value)} onBlur={() => blur("email")} />
            <span id="email-error" className="field-error">{errors.email}</span>
          </div>
          <div className="field field--full">
            <label htmlFor="servico">Tipo de serviço *</label>
            <select id="servico" name="servico" required aria-describedby={describe("servico")} aria-invalid={invalid("servico")}
              ref={(el) => { fieldRefs.current.servico = el; }}
              value={service} onChange={(e) => update("servico", e.target.value)} onBlur={() => blur("servico")}>
              <option value="">Selecione uma opção</option>
              {options.map((option) => <option key={option.id} value={option.id}>{option.label}</option>)}
            </select>
            <span id="servico-error" className="field-error">{errors.servico}</span>
          </div>
          <div className="field field--full">
            <label htmlFor="descricao">Descrição do problema *</label>
            <textarea id="descricao" name="descricao" rows={5} required minLength={20} maxLength={1500}
              aria-describedby={describe("descricao", "descricao-help")} aria-invalid={invalid("descricao")}
              placeholder={descriptionPlaceholder}
              ref={(el) => { fieldRefs.current.descricao = el; }}
              value={values.descricao} onChange={(e) => update("descricao", e.target.value)} onBlur={() => blur("descricao")} />
            <span id="descricao-help" className="field-hint field-hint--block">{descriptionHelp}</span>
            <span id="descricao-error" className="field-error">{errors.descricao}</span>
          </div>
          <div className="field field--full">
            <label htmlFor="prazo">Prazo desejado <span className="field-hint">(opcional)</span></label>
            <input type="text" id="prazo" name="prazo" maxLength={100} aria-describedby={describe("prazo")} aria-invalid={invalid("prazo")}
              placeholder="Ex.: no próximo trimestre ou ainda sem definição"
              ref={(el) => { fieldRefs.current.prazo = el; }}
              value={values.prazo} onChange={(e) => update("prazo", e.target.value)} onBlur={() => blur("prazo")} />
            <span id="prazo-error" className="field-error">{errors.prazo}</span>
          </div>
          {requireAuthorization && (
            <div className="field field--full field--check">
              <input id="declaracao-autorizacao" name="autorizacao" type="checkbox" required
                aria-describedby={describe("autorizacao")} aria-invalid={invalid("autorizacao")}
                ref={(el) => { fieldRefs.current.autorizacao = el; }}
                checked={values.autorizacao === AUTHORIZED}
                onChange={(e) => update("autorizacao", e.target.checked ? AUTHORIZED : "")}
                onBlur={() => blur("autorizacao")} />
              <label htmlFor="declaracao-autorizacao">
                Declaro que sou responsável pelo ambiente ou que tenho autorização para contratar a avaliação dele. *
              </label>
              <span id="autorizacao-error" className="field-error">{errors.autorizacao}</span>
            </div>
          )}
        </div>
        <div className="form-trap" aria-hidden="true">
          <label htmlFor="website">Deixe este campo vazio</label>
          <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" ref={trapRef} defaultValue="" />
        </div>
        <p id="privacy-note" className="privacy">
          Uso seus dados para responder e preparar a proposta. O site não armazena o formulário. Ao abrir o WhatsApp, o texto
          vai na URL para a Meta e pode ficar no histórico do navegador. Por e-mail, o texto vai para o aplicativo escolhido.
          Não inclua senhas, tokens ou dados de clientes. Para dúvidas sobre seus dados, use o e-mail de contato.
        </p>
        <div className="quote-actions">
          <button className="btn btn--solid" type="submit" name="canal" value="whatsapp"><MessageCircle {...ICON} /> Abrir WhatsApp</button>
          <button className="btn" type="submit" name="canal" value="email"><Mail {...ICON} /> Abrir e-mail</button>
        </div>
        <p className="send-help">Os botões abrem o WhatsApp ou o seu aplicativo de e-mail com a mensagem pronta. O orçamento só é enviado quando você confirmar por lá.</p>
        <p id="form-status" className="form-status" role="status" aria-live="polite">{status}</p>
      </form>

      <section id="quote-draft" className="draft" aria-labelledby="draft-title" hidden={!draft}>
        <h3 id="draft-title" tabIndex={-1} ref={titleRef}>Sua mensagem está pronta para revisão.</h3>
        <p id="draft-help" className="draft__help">{draft?.help ?? "O orçamento ainda não foi enviado."}</p>
        <label htmlFor="draft-message">Mensagem preparada</label>
        <textarea id="draft-message" rows={10} readOnly ref={messageRef} value={draft?.message ?? ""} />
        <div className="quote-actions">
          <a id="open-whatsapp" className="btn btn--solid" target={draft?.channel === "whatsapp" ? "_blank" : undefined} rel={draft?.channel === "whatsapp" ? "noopener noreferrer" : undefined}
            href={draft?.channel === "whatsapp" ? draft.href : undefined} hidden={draft?.channel !== "whatsapp"}>
            <MessageCircle {...ICON} /> Abrir WhatsApp
          </a>
          <a id="open-email" className="btn btn--solid" href={draft?.channel === "email" ? draft.href : undefined} hidden={draft?.channel !== "email"}>
            <Mail {...ICON} /> Abrir aplicativo de e-mail
          </a>
          <button id="copy-message" className="btn" type="button" onClick={copy}><Copy {...ICON} /> Copiar mensagem</button>
        </div>
        <p className="send-help">Se o aplicativo abrir sem o texto completo, use a opção de copiar a mensagem.</p>
        <p id="copy-status" className="form-status" role="status" aria-live="polite">{copyStatus}</p>
      </section>
    </>
  );
}
