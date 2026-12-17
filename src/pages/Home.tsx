import { Footer, Frame, Nav, type NavLink } from "../components/Chrome";
import { About, Business, Contact, Education, Experience, Hero, Method, Projects, SiteSecurity, Skills } from "../components/HomeSections";

const LINKS: NavLink[] = [
  { href: "#servicos", label: "serviços" },
  { href: "/seguranca/#pentest", label: "pentest" },
  { href: "/seguranca/#linux", label: "linux" },
  { href: "#metodologia", label: "metodologia" },
  { href: "#sobre", label: "sobre" },
  { href: "#projetos", label: "projetos" },
  { href: "#experiencia", label: "experiência" },
  { href: "/blog/", label: "blog" },
  { href: "#contato", label: "contato", cta: true },
];

export function Home() {
  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Frame />
      <Nav home="#topo" logoLabel="Início" links={LINKS} ariaLabel="Principal" />
      <main id="conteudo">
        <Hero />
        <Business />
        <Method />
        <About />
        <Projects />
        <SiteSecurity />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
