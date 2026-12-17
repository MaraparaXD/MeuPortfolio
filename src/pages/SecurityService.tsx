import { useState } from "react";
import { Footer, Frame, Nav, type NavLink } from "../components/Chrome";
import { Faq } from "../components/Faq";
import {
  ServiceDeliverables, ServiceFit, ServiceHero, ServiceMethod, ServiceQuote, ServiceRelated, ServiceScope,
} from "../components/ServiceDetail";
import { SECURITY_SERVICE_BY_SLUG } from "../data/security-pages";

const LINKS: NavLink[] = [
  { href: "/seguranca/", label: "pentest e linux", back: true },
  { href: "#escopo", label: "escopo" },
  { href: "#metodologia", label: "metodologia" },
  { href: "#entregaveis", label: "entregáveis" },
  { href: "#faq", label: "dúvidas" },
  { href: "#orcamento", label: "solicitar orçamento", cta: true },
];

/** Página própria de um serviço de segurança: /seguranca/<slug>/. */
export function SecurityService({ slug }: { slug: string }) {
  const service = SECURITY_SERVICE_BY_SLUG.get(slug);
  // O formulário já chega com o serviço da página selecionado.
  const [selected, setSelected] = useState<string>(service?.id ?? "");
  if (!service) throw new Error(`Serviço desconhecido: ${slug}`);
  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Frame />
      <Nav home="/" logoLabel="Tiago Marapara Leão — portfólio" links={LINKS} ariaLabel={`${service.title} e outros serviços`} />
      <main id="conteudo">
        <ServiceHero service={service} />
        <ServiceFit service={service} />
        <ServiceScope service={service} />
        <ServiceMethod service={service} />
        <ServiceDeliverables service={service} />
        <Faq items={service.faq} deep intro={`Dúvidas comuns sobre ${service.title.toLowerCase()}. Se a sua não estiver aqui, pergunte pelo WhatsApp ou pelo formulário.`} />
        <ServiceRelated service={service} />
        <ServiceQuote service={service} value={selected} onChange={setSelected} />
      </main>
      <Footer back={{ href: "/seguranca/", label: "todos os serviços de segurança" }} />
    </>
  );
}
