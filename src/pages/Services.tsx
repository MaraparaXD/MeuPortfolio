import { useState } from "react";
import { Footer, Frame, Nav, type NavLink } from "../components/Chrome";
import { Challenges, Engagements, Process, Quote, Related, ServicesHero, Solutions } from "../components/ServiceSections";

const LINKS: NavLink[] = [
  { href: "/", label: "portfólio", back: true },
  { href: "#solucoes", label: "soluções" },
  { href: "#processo", label: "como funciona" },
  { href: "#projetos-relacionados", label: "projetos" },
  { href: "#contratacao", label: "contratação" },
  { href: "/seguranca/", label: "pentest e linux" },
  { href: "#orcamento", label: "solicitar orçamento", cta: true },
];

export function Services() {
  // O serviço escolhido num link de solução já chega selecionado no formulário.
  const [service, setService] = useState("");
  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Frame />
      <Nav home="/" logoLabel="Tiago Marapara Leão — portfólio" links={LINKS} ariaLabel="Serviços e portfólio" />
      <main id="conteudo">
        <ServicesHero />
        <Solutions onPick={setService} />
        <Challenges />
        <Process />
        <Related />
        <Engagements />
        <Quote service={service} onServiceChange={setService} />
      </main>
      <Footer back={{ href: "/", label: "voltar ao portfólio" }} />
    </>
  );
}
