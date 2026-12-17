import { useState } from "react";
import { Footer, Frame, Nav, type NavLink } from "../components/Chrome";
import { Faq } from "../components/Faq";
import {
  SecurityDeliverables, SecurityExperience, SecurityHero, SecurityMethod, SecurityQuote, SecurityRules, SecurityServices,
} from "../components/SecuritySections";
import { SECURITY_FAQ } from "../data/security-pages";

const LINKS: NavLink[] = [
  { href: "/", label: "portfólio", back: true },
  { href: "#pentest", label: "pentest" },
  { href: "#linux", label: "linux" },
  { href: "#metodologia", label: "metodologia" },
  { href: "#autorizacao", label: "autorização" },
  { href: "#faq", label: "dúvidas" },
  { href: "/blog/", label: "blog" },
  { href: "#orcamento", label: "solicitar orçamento", cta: true },
];

export function Security() {
  // O serviço escolhido num painel já chega selecionado no formulário.
  const [service, setService] = useState("");
  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Frame />
      <Nav home="/" logoLabel="Tiago Marapara Leão — portfólio" links={LINKS} ariaLabel="Pentest, segurança Linux e portfólio" />
      <main id="conteudo">
        <SecurityHero />
        <SecurityServices onPick={setService} />
        <SecurityMethod />
        <SecurityDeliverables />
        <SecurityRules />
        <SecurityExperience />
        <Faq items={SECURITY_FAQ} intro="Atendimento, orçamento, autorização e o que esperar do trabalho." />
        <SecurityQuote service={service} onServiceChange={setService} />
      </main>
      <Footer back={{ href: "/", label: "voltar ao portfólio" }} />
    </>
  );
}
