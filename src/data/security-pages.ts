// Serviços de segurança: cartões de /seguranca/ e páginas próprias em /seguranca/<slug>/.
import type { QuoteOption, Reference } from "./content.ts";

export type SecurityServiceId = "pentest-web" | "pentest-api" | "reteste" | "auditoria" | "hardening" | "servicos-linux" | "codigo" | "devsecops";

/** Grupo do serviço em /seguranca/. */
export type Pillar = "pentest" | "linux" | "apoio";

export interface Faq { q: string; a: string }
export interface ExternalRef { label: string; href: string }
export interface InternalLink { href: string; label: string; text: string }
export interface Step { title: string; text: string }

export interface SecurityService {
  id: SecurityServiceId;
  pillar: Pillar;
  slug: string;
  code: string;
  /** Nome curto (cartão, menu, breadcrumb). */
  title: string;
  /** Resumo do cartão em /seguranca/. */
  text: string;
  items: string[];
  deliverable: string;
  metaTitle: string;
  metaDescription: string;
  /** Última mudança de conteúdo da página, quando difere de SITE_MODIFIED. */
  modified?: string;
  h1: string;
  lead: string;
  problems: string[];
  audience: string[];
  inScope: string[];
  outScope: string[];
  steps: Step[];
  deliverables: string[];
  benefits: string[];
  limits: string[];
  faq: Faq[];
  references: ExternalRef[];
  projects: Reference[];
  links: InternalLink[];
  /** Mensagem inicial do WhatsApp, específica do serviço. */
  whatsapp: string;
  cta: string;
  placeholder: string;
}

const REF = {
  wstg: { label: "OWASP Web Security Testing Guide", href: "https://owasp.org/www-project-web-security-testing-guide/" },
  top10: { label: "OWASP Top 10", href: "https://owasp.org/www-project-top-ten/" },
  api: { label: "OWASP API Security Top 10 (2023)", href: "https://owasp.org/API-Security/editions/2023/en/0x11-t10/" },
  asvs: { label: "OWASP ASVS", href: "https://owasp.org/www-project-application-security-verification-standard/" },
  nist115: { label: "NIST SP 800-115", href: "https://csrc.nist.gov/pubs/sp/800/115/final" },
  cvss: { label: "CVSS v4.0 (FIRST)", href: "https://www.first.org/cvss/v4-0/" },
  cis: { label: "CIS Benchmarks", href: "https://www.cisecurity.org/cis-benchmarks" },
  cisControls: { label: "CIS Controls", href: "https://www.cisecurity.org/controls" },
  sshd: { label: "Manual do sshd_config (OpenSSH)", href: "https://man.openbsd.org/sshd_config" },
  codeReview: { label: "OWASP Code Review Guide", href: "https://owasp.org/www-project-code-review-guide/" },
  cheats: { label: "OWASP Cheat Sheet Series", href: "https://cheatsheetseries.owasp.org/" },
  ssdf: { label: "NIST SP 800-218 (SSDF)", href: "https://csrc.nist.gov/pubs/sp/800/218/final" },
  cicd: { label: "OWASP Top 10 CI/CD Security Risks", href: "https://owasp.org/www-project-top-10-ci-cd-security-risks/" },
  nist123: { label: "NIST SP 800-123 — Guide to General Server Security", href: "https://csrc.nist.gov/pubs/sp/800/123/final" },
  dockerSec: { label: "Docker Docs — Security", href: "https://docs.docker.com/engine/security/" },
  dockerSheet: { label: "OWASP Docker Security Cheat Sheet", href: "https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html" },
  nginxHttps: { label: "nginx — Configuring HTTPS servers", href: "https://nginx.org/en/docs/http/configuring_https_servers.html" },
  apacheSec: { label: "Apache HTTP Server — Security Tips", href: "https://httpd.apache.org/docs/2.4/misc/security_tips.html" },
  samm: { label: "OWASP SAMM", href: "https://owaspsamm.org/" },
} satisfies Record<string, ExternalRef>;

const PROJECT = {
  plataforma: { kind: "Atuação profissional", anchor: "projeto-seguranca-plataforma-esportiva", title: "Plataforma web do setor esportivo", text: "Avaliação contratada de segurança web sob acordo de confidencialidade." },
  techsigas: { kind: "Colaboração voluntária", anchor: "projeto-techsigas", title: "TechSIGAS", text: "Colaboração em segurança da informação na UFOPA/EMBRAPII." },
  multitenant: { kind: "Atuação profissional", anchor: "projeto-plataforma-multitenant", title: "Plataforma multi-tenant — Aeterna", text: "Hardening Linux, isolamento por cliente com Ansible, HTTPS, 2FA, auditorias e backup criptografado." },
  ashley: { kind: "Projeto entregue", anchor: "projeto-ashley", title: "Ashley", text: "Sistema em produção com HTTPS, acesso ao servidor só por chave, backup criptografado e integrações por API autenticadas." },
  scanner: { kind: "Projeto pessoal", anchor: "projeto-scanner", title: "Web Vulnerability Scanner", text: "Triagem de headers, XSS refletido, SQL injection e arquivos sensíveis expostos, baseada no OWASP Top 10." },
  sentinel: { kind: "Projeto pessoal", anchor: "projeto-sentinel-noc", title: "SENTINEL NOC", text: "API com ingestão autenticada por HMAC, controle de acesso por perfil (RBAC) e trilha de auditoria." },
  tramontosec: { kind: "Projeto acadêmico", anchor: "projeto-tramontosec-ai", title: "TramontoSec AI", text: "Auditoria local assistida: análise passiva, análise estática e revisão defensiva com revisão humana." },
  checkmk: { kind: "Projeto pessoal", anchor: "projeto-checkmk-pipeline", title: "checkmk-pipeline", text: "Pipeline de implantação com verificação de saúde e rollback automático." },
  portfolio: { kind: "Projeto pessoal", anchor: "projeto-portfolio", title: "Este portfólio", text: "Site pré-renderizado com CSP restritiva, sem trackers, sem scripts de terceiros e testes automatizados de segurança." },
} satisfies Record<string, Reference>;

const W = "Olá, Tiago! Tudo bem? Gostaria de conversar sobre ";

export const SECURITY_SERVICES: SecurityService[] = [
  {
    id: "pentest-web",
    pillar: "pentest",
    slug: "pentest-web",
    code: "PEN-W",
    title: "Pentest web",
    text: "Teste de intrusão autorizado em aplicações web, como um atacante externo (black box) ou com contas de teste (gray box), para encontrar falhas exploráveis antes de um atacante real.",
    items: [
      "Autenticação, sessão e controle de acesso entre usuários e perfis.",
      "Injeções, XSS, SSRF e falhas de lógica de negócio.",
      "Exposição de dados, configuração e headers de segurança.",
    ],
    deliverable: "Relatório executivo e técnico, com riscos priorizados e recomendações.",
    metaTitle: "Pentest Web: teste de intrusão em aplicações | Tiago Leão",
    metaDescription: "Pentest web autorizado em sistemas, portais e SaaS: autenticação, controle de acesso, injeções e lógica de negócio. Com relatório e reteste.",
    h1: "Pentest web para aplicações e portais.",
    lead: "Um cliente consegue ver os pedidos de outro? O painel respeita os limites de cada função? Com autorização escrita, avalio os fluxos críticos da aplicação e entrego à equipe as evidências, o impacto e a ordem sugerida de correção.",
    problems: [
      "Você vai lançar ou mudar um sistema que lida com dados de clientes, pagamentos ou contas de usuários e precisa saber se ele resiste a um ataque.",
      "Um cliente, parceiro ou investidor pediu evidência de teste de segurança antes de fechar contrato.",
      "A equipe desenvolve rápido e não tem tempo nem especialista para olhar a aplicação como um atacante.",
      "Já houve um incidente, ou uma suspeita, e você quer saber o que mais está exposto.",
    ],
    audience: [
      "Empresas com sistemas web próprios: portais de clientes, áreas logadas, e-commerces e ERPs web.",
      "Startups e empresas SaaS, antes de lançamentos e rodadas de investimento.",
      "Agências e software houses que entregam sistemas e precisam validar a segurança da entrega.",
      "Pequenas e médias empresas sem equipe de segurança interna.",
    ],
    inScope: [
      "Autenticação, recuperação de senha, sessão e MFA.",
      "Controle de acesso horizontal e vertical: um usuário vendo ou alterando dados de outro, ou agindo como administrador.",
      "Validação de entrada: injeções (SQL, comando, template), XSS, SSRF e upload de arquivos.",
      "Regras de negócio: preços, cupons, limites, fluxos de aprovação e estados que podem ser burlados.",
      "Configuração: headers de segurança, cookies, CORS, TLS, mensagens de erro e arquivos expostos.",
    ],
    outScope: [
      "Negação de serviço e testes de carga.",
      "Engenharia social e phishing, salvo acordo específico por escrito.",
      "Sistemas de terceiros (gateways de pagamento, provedores de login, SaaS) sem autorização do provedor.",
      "Alteração ou exclusão de dados reais de produção.",
    ],
    steps: [
      { title: "Escopo e autorização", text: "Definimos URLs, ambientes, perfis de usuário, janelas e contatos. Nada começa sem autorização formal assinada pelo responsável legal." },
      { title: "Reconhecimento", text: "Mapeio funcionalidades, rotas, tecnologias e pontos de entrada dentro do escopo." },
      { title: "Testes manuais e automatizados", text: "Ferramentas para cobertura e testes manuais para o que as ferramentas não enxergam: controle de acesso e lógica de negócio. Guiado pelo OWASP WSTG." },
      { title: "Validação e risco", text: "Cada achado é confirmado e classificado por impacto, probabilidade e contexto do negócio; falsos positivos não entram no relatório." },
      { title: "Relatório e apresentação", text: "Relatório executivo e técnico, com passos de reprodução e recomendações, apresentado à equipe." },
      { title: "Reteste", text: "Quando contratado, confirmo se cada item foi corrigido e se a correção não abriu outro problema." },
    ],
    deliverables: [
      "Relatório executivo: riscos em linguagem de negócio e prioridades.",
      "Relatório técnico: descrição, passos de reprodução, evidências, impacto e recomendação de cada item.",
      "Plano de correção ordenado por risco e esforço.",
      "Apresentação dos resultados para a equipe.",
      "Relatório de reteste com o status final de cada item, quando contratado.",
    ],
    benefits: [
      "Corrigir falhas antes que virem incidente, vazamento ou fraude.",
      "Evidência concreta de segurança para clientes, parceiros e auditorias.",
      "Prioridades claras: a equipe sabe o que corrigir primeiro e por quê.",
      "Aprendizado da equipe com exemplos reais do próprio sistema.",
    ],
    limits: [
      "Um pentest retrata o sistema no período do teste; mudanças posteriores podem introduzir novas falhas.",
      "Não existe garantia de que todas as vulnerabilidades serão encontradas: o teste reduz o risco, não o elimina.",
      "A profundidade depende do escopo, do tempo acordado e do acesso fornecido.",
    ],
    faq: [
      { q: "Como contratar um pentest web?", a: "Você descreve o sistema, os perfis de acesso e o objetivo, sem enviar credenciais. Definimos o escopo numa conversa, você recebe a proposta com limites e entregáveis e, depois da autorização assinada, o teste começa na janela combinada." },
      { q: "Minha empresa é pequena. Faz sentido?", a: "Faz quando o sistema guarda dados de clientes, recebe pagamentos ou sustenta a operação. Dá para limitar o primeiro teste aos fluxos mais críticos, como login, permissões e painel administrativo." },
      { q: "Qual a diferença entre pentest web e uma varredura automática?", a: "A varredura automática encontra problemas conhecidos e de configuração. O pentest inclui testes manuais, principalmente de controle de acesso e lógica de negócio, que ferramentas não conseguem avaliar, e confirma cada achado antes de reportar." },
      { q: "Black box ou gray box: qual escolher?", a: "Em black box, a avaliação parte de informações externas. Em gray box, contas de teste permitem avaliar as permissões de cada perfil. Se a dúvida é como uma área restrita separa seus clientes, inclua esses perfis no escopo." },
      { q: "O teste pode derrubar meu sistema?", a: "Não faço testes de negação de serviço nem testes destrutivos. Ainda assim, recomendo testar em homologação quando ela for fiel à produção, e combinamos janelas e um contato de emergência para interromper qualquer atividade." },
      { q: "Quanto custa um pentest web?", a: "Depende do tamanho da aplicação, do número de perfis, do tipo de teste e de reteste. Expliquei os fatores em [quanto custa contratar um pentest](/blog/quanto-custa-um-pentest/); a proposta é preparada depois de uma conversa sobre o escopo." },
      { q: "Você atende empresas de Santarém e do Pará?", a: "Sim. Sou de Santarém (PA) e atendo de forma remota empresas de Santarém, do Pará, da Região Norte e de todo o Brasil." },
    ],
    references: [REF.wstg, REF.top10, REF.asvs, REF.nist115, REF.cvss],
    projects: [PROJECT.plataforma, PROJECT.scanner],
    links: [
      { href: "/blog/relatorio-de-pentest/", label: "O que vem em um relatório de pentest", text: "Cada parte do documento e como usar na correção." },
      { href: "/seguranca/pentest-api/", label: "Pentest de APIs", text: "Se o sistema expõe uma API para app, parceiros ou integrações." },
      { href: "/seguranca/remediacao-e-reteste/", label: "Gestão de vulnerabilidades e reteste", text: "Para priorizar os itens e confirmar que as correções resolveram cada item." },
      { href: "/blog/quando-contratar-um-pentest/", label: "Quando contratar um pentest", text: "Sinais de que é a hora e o que preparar antes." },
    ],
    whatsapp: `${W}um pentest web (teste de intrusão autorizado) na aplicação da minha empresa.`,
    cta: "Solicitar orçamento de pentest web",
    placeholder: "Que aplicação será testada (portal, área logada, e-commerce, SaaS)? Quantos perfis de usuário existem? Há ambiente de homologação?",
  },
  {
    id: "pentest-api",
    pillar: "pentest",
    slug: "pentest-api",
    code: "PEN-A",
    title: "Pentest de APIs",
    text: "Teste de intrusão autorizado em APIs REST que atendem apps, front-ends e integrações, com foco em autorização por objeto e por função, autenticação e exposição de dados.",
    items: [
      "Autorização por objeto (BOLA) e por função (BFLA).",
      "Tokens, chaves de API, JWT e fluxos OAuth.",
      "Mass assignment, exposição excessiva de dados e limites de uso.",
    ],
    deliverable: "Relatório executivo e técnico, organizado por endpoint e por risco.",
    metaTitle: "Pentest de APIs REST: OWASP API Security | Tiago Leão",
    metaDescription: "Pentest de APIs REST autorizado: autorização por objeto (BOLA), autenticação, tokens, exposição de dados e limites de uso, com base no OWASP API Security Top 10.",
    h1: "Pentest de APIs REST.",
    lead: "O aplicativo mostra só os dados que cada pessoa pode ver. A API segue a mesma regra? Avalio o acesso por perfil, a proteção dos dados e os limites de uso das operações autorizadas. A equipe recebe recomendações por operação.",
    problems: [
      "O aplicativo ou o front-end esconde dados e botões, mas a API por trás responde a qualquer requisição autenticada.",
      "A empresa abriu a API para parceiros ou integrações e precisa saber o que um parceiro mal-intencionado conseguiria fazer.",
      "IDs sequenciais, tokens longos sem expiração ou chaves compartilhadas preocupam a equipe.",
      "A API cresceu rápido, com versões antigas ainda ativas e endpoints que ninguém documentou.",
    ],
    audience: [
      "Empresas com aplicativos móveis que consomem uma API própria.",
      "Plataformas SaaS e marketplaces com integrações e APIs públicas ou de parceiros.",
      "Fintechs, healthtechs e sistemas que expõem dados pessoais por API.",
      "Equipes que usam microsserviços e gateways de API.",
    ],
    inScope: [
      "Autorização por objeto (BOLA/IDOR) e por função (BFLA) em cada endpoint e perfil.",
      "Autenticação: emissão, validação e expiração de tokens, JWT, chaves de API e fluxos OAuth.",
      "Mass assignment e propriedades sensíveis aceitas ou devolvidas sem necessidade.",
      "Consumo sem limite: paginação, tamanhos de requisição e rate limiting.",
      "Inventário: versões antigas, endpoints não documentados e ambientes expostos.",
    ],
    outScope: [
      "Testes de carga e negação de serviço.",
      "APIs de terceiros chamadas pela sua API, salvo autorização do provedor.",
      "Alteração ou exclusão de dados reais de produção.",
      "Engenharia reversa de aplicativos de terceiros.",
    ],
    steps: [
      { title: "Escopo e autorização", text: "Definimos a API, as versões, os ambientes e os perfis. Peço a documentação (OpenAPI/Swagger ou coleção do Postman) e contas de teste em cada perfil." },
      { title: "Inventário", text: "Comparo a documentação com o que a API realmente responde, incluindo versões antigas e rotas não documentadas." },
      { title: "Testes por endpoint", text: "Cada endpoint é testado em cada perfil, com foco em autorização, autenticação e dados devolvidos. Guiado pelo OWASP API Security Top 10." },
      { title: "Validação e risco", text: "Achados confirmados e classificados pelo impacto real sobre dados e operações do negócio." },
      { title: "Relatório", text: "Relatório por endpoint, com requisições de reprodução e a correção sugerida no nível do código ou do gateway." },
      { title: "Reteste", text: "Quando contratado, confirmo as correções e verifico regressões nos endpoints relacionados." },
    ],
    deliverables: [
      "Relatório executivo com os riscos e as prioridades.",
      "Relatório técnico por endpoint: requisição, resposta, impacto e recomendação.",
      "Matriz de autorização observada (quem consegue fazer o quê), quando aplicável.",
      "Plano de correção priorizado.",
      "Relatório de reteste, quando contratado.",
    ],
    benefits: [
      "Proteger os dados que o app e as integrações transportam, não só a tela.",
      "Abrir a API para parceiros com mais segurança.",
      "Encontrar endpoints esquecidos antes de um atacante.",
      "Recomendações que viram regras reutilizáveis no código e no gateway.",
    ],
    limits: [
      "Sem documentação e sem contas de teste, a cobertura cai bastante: o teste fica restrito ao que é descoberto de fora.",
      "O resultado vale para as versões e o período testados.",
      "Não há garantia de encontrar todas as falhas; o teste reduz o risco, não o elimina.",
    ],
    faq: [
      { q: "Preciso fornecer a documentação da API?", a: "Não é obrigatório, mas faz muita diferença. Com a especificação OpenAPI ou uma coleção do Postman e contas de teste em cada perfil, o tempo vai para os testes, não para a descoberta." },
      { q: "O pentest de API é diferente do pentest web?", a: "Sim. O pentest web avalia a aplicação pelo navegador; o de API testa diretamente cada endpoint, inclusive o que o front-end não usa. Os riscos também mudam: em APIs, falhas de autorização por objeto e exposição excessiva de dados são especialmente comuns, como mostra o OWASP API Security Top 10." },
      { q: "Você testa APIs GraphQL ou gRPC?", a: "O foco é REST. Outras tecnologias podem ser avaliadas conforme o caso; isso fica claro na proposta, antes de qualquer compromisso." },
      { q: "Posso testar em produção?", a: "Pode, com cuidado: contas de teste dedicadas, sem testes destrutivos e com janelas combinadas. Quando há homologação fiel à produção, é a opção preferida." },
    ],
    references: [REF.api, REF.wstg, REF.asvs, REF.cheats, REF.cvss],
    projects: [PROJECT.sentinel, PROJECT.ashley],
    links: [
      { href: "/seguranca/pentest-web/", label: "Pentest web", text: "Quando também há uma aplicação acessada pelo navegador." },
      { href: "/seguranca/revisao-de-codigo/", label: "Revisão de código seguro", text: "Para corrigir a causa no código da API." },
      { href: "/blog/quanto-custa-um-pentest/", label: "Quanto custa um pentest", text: "O que influencia o escopo e o orçamento." },
    ],
    whatsapp: `${W}um pentest de API (teste de segurança autorizado) da minha empresa.`,
    cta: "Solicitar orçamento de pentest de API",
    placeholder: "Quantas APIs e endpoints aproximadamente? Quem consome (app, front-end, parceiros)? Há documentação OpenAPI ou Postman?",
  },
  {
    id: "reteste",
    pillar: "pentest",
    slug: "remediacao-e-reteste",
    code: "RET",
    title: "Gestão de vulnerabilidades e reteste",
    text: "Organização e prioridade das vulnerabilidades já encontradas, apoio técnico à correção e reteste para confirmar que foram resolvidas.",
    items: [
      "Lista única dos achados, com prioridade, responsável e prazo.",
      "Orientação à equipe durante a correção.",
      "Reteste dos itens corrigidos e verificação de regressões.",
    ],
    deliverable: "Plano de correção priorizado e relatório de reteste com o status de cada item.",
    metaTitle: "Gestão de Vulnerabilidades e Reteste | Tiago Leão",
    metaDescription: "Gestão de vulnerabilidades, remediação e reteste: prioridade dos achados, apoio à correção e confirmação de cada item, com relatório do status final.",
    h1: "Gestão de vulnerabilidades, remediação e reteste.",
    lead: "Recebeu um relatório e não sabe o que corrigir primeiro? Organizo os achados por risco, ajudo a equipe a tratar as causas e testo de novo no ambiente autorizado. Você acompanha o estado de cada item até o encerramento.",
    problems: [
      "A empresa recebeu um relatório de pentest ou auditoria e não sabe como corrigir alguns itens.",
      "Há achados de fontes diferentes, como pentest, auditoria e ferramentas automáticas, sem uma ordem de correção.",
      "A equipe aplicou correções, mas ninguém confirmou se elas resolvem o problema.",
      "Um cliente ou auditor pede evidência de que as vulnerabilidades foram tratadas.",
      "Correções anteriores criaram efeitos colaterais ou só esconderam o sintoma.",
    ],
    audience: [
      "Empresas que fizeram pentest ou auditoria, comigo ou com outro fornecedor.",
      "Equipes que precisam comprovar a correção para clientes ou auditorias.",
      "Times de desenvolvimento que querem orientação para corrigir a causa.",
      "Gestores que precisam acompanhar o status das correções.",
    ],
    inScope: [
      "Consolidação dos achados em uma lista única, sem duplicatas e com os falsos positivos identificados.",
      "Prioridade por severidade, exposição e impacto no negócio.",
      "Esclarecimento técnico de cada item do relatório para a equipe.",
      "Orientação de correção na causa, no código ou na configuração.",
      "Reteste dos itens corrigidos no ambiente acordado.",
      "Verificação de regressões e de variações da mesma falha.",
      "Atualização do status de cada item com evidências.",
    ],
    outScope: [
      "Monitoramento contínuo ou plantão de resposta a incidentes.",
      "Implementação das correções no código da empresa, salvo contratação à parte.",
      "Teste de funcionalidades novas, que não faziam parte do relatório original.",
      "Validação de relatórios de terceiros sem acesso às evidências originais.",
      "Atividades fora do escopo e da autorização do teste original.",
    ],
    steps: [
      { title: "Triagem", text: "Reúno os achados, retiro duplicatas e definimos juntos prioridade, responsável e prazo de cada item." },
      { title: "Autorização", text: "Escopo e autorização do reteste confirmados por escrito, como no teste original." },
      { title: "Apoio à correção", text: "Orientação técnica durante a correção, com foco na causa." },
      { title: "Reteste", text: "Cada item é testado de novo, com as mesmas condições e com variações da falha." },
      { title: "Regressões", text: "Verificação de efeitos colaterais nas funcionalidades relacionadas às correções." },
      { title: "Relatório de reteste", text: "Status final de cada item: corrigido, parcialmente corrigido ou pendente, com evidências." },
    ],
    deliverables: [
      "Lista priorizada dos achados, com responsável e prazo.",
      "Relatório de reteste com o status de cada item e as evidências.",
      "Registro das variações e regressões verificadas.",
      "Recomendações para os itens ainda pendentes.",
      "Resumo executivo para clientes, auditores ou gestão.",
    ],
    benefits: [
      "Certeza de que as falhas foram realmente corrigidas.",
      "Evidência documentada para clientes e auditorias.",
      "Equipe mais capacitada a corrigir a causa das próximas falhas.",
      "Menos risco de regressões depois das correções.",
    ],
    limits: [
      "O reteste valida os itens do relatório; não é um novo pentest completo.",
      "Para relatórios de outros fornecedores, a qualidade do reteste depende das evidências disponíveis.",
      "Novas funcionalidades e mudanças posteriores exigem nova avaliação.",
    ],
    faq: [
      { q: "O que é gestão de vulnerabilidades, na prática?", a: "É manter uma lista única do que foi encontrado, decidir a ordem de correção, acompanhar quem corrige e confirmar o resultado. Trabalho com os achados que a empresa já tem ou com os de um [pentest](/seguranca/pentest-web/) ou de uma [auditoria Linux](/seguranca/auditoria-de-seguranca/) feitos comigo." },
      { q: "Você retesta relatórios de outros fornecedores?", a: "Sim, desde que haja autorização para o ambiente e o relatório traga descrição e evidências suficientes para reproduzir cada item." },
      { q: "Quanto tempo depois do pentest devo fazer o reteste?", a: "Assim que as correções dos itens prioritários estiverem aplicadas no ambiente acordado. O prazo e a quantidade de rodadas de reteste ficam definidos na proposta." },
      { q: "O que acontece se a correção não resolver?", a: "O item fica marcado como pendente ou parcialmente corrigido, com a explicação do que ainda falta e uma recomendação de correção." },
      { q: "Como funciona o reteste na prática?", a: "Reproduzo cada falha nas mesmas condições do teste original, testo variações da mesma falha e verifico as funcionalidades relacionadas. O resultado é um relatório com o status de cada item e as evidências." },
    ],
    references: [REF.wstg, REF.nist115, REF.cvss],
    projects: [PROJECT.plataforma, PROJECT.techsigas],
    links: [
      { href: "/seguranca/pentest-web/", label: "Pentest web", text: "O teste que normalmente origina o reteste." },
      { href: "/seguranca/revisao-de-codigo/", label: "Revisão de código seguro", text: "Para corrigir a causa no código." },
      { href: "/seguranca/auditoria-de-seguranca/", label: "Auditoria de segurança Linux", text: "Para acompanhar o plano de ação." },
    ],
    whatsapp: `${W}gestão, remediação e reteste das vulnerabilidades encontradas no sistema da minha empresa.`,
    cta: "Solicitar orçamento",
    placeholder: "O relatório original é de qual tipo de teste (pentest, auditoria)? Quantos itens aproximadamente? As correções já foram aplicadas?",
  },
  {
    id: "auditoria",
    pillar: "linux",
    slug: "auditoria-de-seguranca",
    code: "AUD",
    title: "Auditoria de segurança Linux",
    text: "Revisão somente leitura de servidores e VPS Linux: acessos, serviços expostos, privilégios, atualizações, logs e backups, com um plano de correção em ordem de prioridade.",
    items: [
      "Contas, sudo, chaves SSH e privilégios dos serviços.",
      "Portas abertas, firewall, servidor web e containers.",
      "Atualizações, logs, agendamentos e backups.",
    ],
    deliverable: "Relatório por servidor, com itens confirmados, risco e plano de correção priorizado.",
    metaTitle: "Auditoria de Segurança Linux: servidores e VPS | Tiago Leão",
    metaDescription: "Auditoria de segurança em servidores Linux e VPS: acessos, SSH, firewall, Docker, atualizações e logs. Somente leitura, com plano de correção priorizado.",
    h1: "Auditoria de segurança em servidores Linux.",
    lead: "Quem ainda tem acesso ao servidor? O que está aberto para a internet sem necessidade? A auditoria responde a essas perguntas sem alterar nada: leio a configuração, confirmo cada item e entrego uma ordem de correção que a sua equipe consegue seguir.",
    problems: [
      "O servidor está no ar há meses ou anos e ninguém revisou usuários, chaves e serviços desde a instalação.",
      "Saíram pessoas ou fornecedores da equipe e não há certeza de que os acessos foram removidos.",
      "Um cliente ou parceiro enviou um questionário de segurança e a empresa não tem o que responder.",
      "Houve um comportamento estranho no servidor e é preciso saber o que está fora do esperado.",
    ],
    audience: [
      "Empresas com sistemas próprios em VPS, nuvem ou servidores dedicados Linux.",
      "SaaS e startups sem administrador de sistemas em tempo integral.",
      "Agências e software houses responsáveis por servidores de clientes.",
      "Gestores que assumiram um ambiente sem documentação.",
    ],
    inScope: [
      "Acesso: contas, grupos, sudo, chaves autorizadas e configuração efetiva do SSH.",
      "Exposição: portas em escuta, regras de firewall, IPv6 e serviços publicados por containers.",
      "Serviços: Nginx, Apache, bancos de dados e tarefas agendadas, com o usuário que executa cada um.",
      "Manutenção: versão suportada, atualizações de segurança pendentes e reinícios necessários.",
      "Rastreabilidade e recuperação: logs, retenção, alertas, backups e evidência de restauração.",
    ],
    outScope: [
      "Qualquer alteração no servidor: a correção é feita no hardening, depois da sua aprovação.",
      "Exploração de falhas da aplicação, que pertence ao pentest web ou de API.",
      "Investigação forense de incidente em andamento.",
      "Certificação ou laudo de conformidade com normas.",
    ],
    steps: [
      { title: "Escopo e autorização", text: "Definimos servidores, ambientes e janela. A autorização por escrito vem antes de qualquer acesso." },
      { title: "Acesso controlado", text: "Uso uma conta dedicada, com o privilégio necessário para leitura, revogada ao fim do trabalho." },
      { title: "Coleta somente leitura", text: "Levanto a configuração efetiva do sistema, e não só o que está escrito nos arquivos." },
      { title: "Análise e confirmação", text: "Comparo o ambiente com os CIS Benchmarks e com o que ele precisa fazer. Alertas de ferramenta só entram depois de confirmados." },
      { title: "Priorização", text: "Cada item recebe risco, esforço e dependências. Exposição direta e acesso indevido vêm primeiro." },
      { title: "Relatório e apresentação", text: "Apresento o resultado à gestão e à equipe técnica e tiro as dúvidas sobre a correção." },
    ],
    deliverables: [
      "Inventário do que foi avaliado: servidores, serviços, portas e contas.",
      "Relatório técnico com a configuração encontrada, o risco e a correção recomendada.",
      "Resumo executivo com as prioridades em linguagem de negócio.",
      "Plano de correção ordenado por risco e esforço.",
      "Lista do que não pôde ser verificado e o motivo.",
    ],
    benefits: [
      "Saber o que está exposto e quem tem acesso, com base na configuração real.",
      "Corrigir na ordem certa, sem gastar tempo com alertas irrelevantes.",
      "Ter um documento para responder a clientes, parceiros e gestão.",
      "Contratar o hardening, se for o caso, com escopo já definido.",
    ],
    limits: [
      "A auditoria retrata o servidor no período avaliado. Mudanças posteriores pedem nova verificação.",
      "Ela reduz a incerteza, mas não garante que o servidor nunca foi comprometido.",
      "Sem acesso administrativo de leitura, parte dos controles não pode ser confirmada.",
    ],
    faq: [
      { q: "Qual a diferença entre auditoria Linux e hardening?", a: "A auditoria lê e avalia, sem mudar nada. O [hardening](/seguranca/hardening-linux/) aplica as mudanças, com janela e plano de reversão. Dá para contratar só a auditoria e corrigir com a sua equipe." },
      { q: "A auditoria pode derrubar o servidor?", a: "A coleta é somente leitura e não inclui testes de carga nem exploração. Comandos mais pesados, como buscas no disco inteiro, são combinados para horários de menor uso." },
      { q: "Preciso entregar a senha de root?", a: "Não. O recomendado é criar uma conta temporária com chave SSH própria e o sudo necessário, que você revoga ao fim do trabalho. Nenhuma credencial deve ser enviada no pedido de orçamento." },
      { q: "Vou receber só a saída de uma ferramenta?", a: "Não. Ferramentas ajudam na cobertura, mas cada item do relatório é conferido na configuração do servidor e avaliado pelo que ele representa para a sua operação." },
      { q: "Posso começar por conta própria?", a: "Pode. O artigo [como auditar um servidor Linux](/blog/como-auditar-servidor-linux/) mostra um roteiro de verificação com comandos que não alteram o sistema." },
    ],
    references: [REF.cis, REF.cisControls, REF.sshd, REF.nist123, REF.nist115],
    projects: [PROJECT.multitenant, PROJECT.techsigas],
    links: [
      { href: "/seguranca/hardening-linux/", label: "Hardening de servidores Linux", text: "Para aplicar o plano de correção com reversão." },
      { href: "/seguranca/servicos-linux-e-docker/", label: "Segurança de serviços Linux e Docker", text: "Para aprofundar em Nginx, Apache, SSH e containers." },
      { href: "/blog/como-auditar-servidor-linux/", label: "Como auditar um servidor Linux", text: "Roteiro com comandos de leitura." },
    ],
    whatsapp: `${W}uma auditoria de segurança em servidores Linux da minha empresa.`,
    cta: "Solicitar orçamento de auditoria Linux",
    placeholder: "Quantos servidores ou VPS? Qual distribuição e quais serviços rodam? O que motivou a auditoria?",
  },
  {
    id: "hardening",
    pillar: "linux",
    slug: "hardening-linux",
    code: "HRD",
    title: "Hardening Linux",
    text: "Correção e fortalecimento de servidores Linux e VPS: acesso, firewall, privilégios, atualizações, logs e backup, com mudanças planejadas, documentadas e reversíveis.",
    items: [
      "SSH por chave, firewall, Fail2ban e menor privilégio.",
      "HTTPS/TLS, headers e configuração do servidor web.",
      "Atualizações, logs e backups criptografados.",
    ],
    deliverable: "Relatório de configuração antes e depois, com rotina de manutenção.",
    metaTitle: "Hardening de Servidores Linux e VPS | Tiago Leão",
    metaDescription: "Hardening de servidores Linux e VPS: SSH por chave, firewall, Fail2ban, TLS, atualizações, backups e logs, com mudanças documentadas e reversíveis.",
    h1: "Hardening de servidores Linux e VPS.",
    lead: "Quais serviços precisam estar públicos? Quem pode administrar a VPS? Reviso os acessos e as configurações com sua equipe. Cada mudança tem uma janela combinada, um critério de validação e um plano de reversão.",
    problems: [
      "O servidor foi configurado às pressas e ninguém revisou acessos, portas e serviços desde então.",
      "Os logs mostram tentativas constantes de login no SSH e a equipe não sabe se está protegida.",
      "Backups não existem, não são criptografados ou nunca foram testados.",
      "A aplicação roda como root, com segredos em arquivos legíveis e containers expostos sem necessidade.",
    ],
    audience: [
      "Empresas que hospedam sistemas próprios em VPS ou servidores dedicados.",
      "Startups e SaaS com infraestrutura enxuta e sem administrador dedicado.",
      "Agências e software houses que mantêm servidores de clientes.",
      "Equipes que precisam fechar as lacunas apontadas por uma auditoria.",
    ],
    inScope: [
      "Acesso: SSH por chave, sem login de root, usuários e sudo com menor privilégio.",
      "Rede: firewall com política de negação por padrão e só as portas necessárias.",
      "Proteção contra força bruta (Fail2ban) e revisão de serviços expostos, inclusive de containers.",
      "Servidor web: TLS, redirecionamento para HTTPS, headers de segurança e configuração do Nginx.",
      "Atualizações automáticas de segurança, logs, backups criptografados e teste de restauração.",
    ],
    outScope: [
      "Mudanças sem janela combinada ou sem plano de reversão.",
      "Migração de aplicações ou de provedor (pode ser contratada à parte).",
      "Administração contínua do servidor, salvo contrato recorrente.",
      "Servidores Windows e ambientes de rede física.",
    ],
    steps: [
      { title: "Levantamento", text: "Inventário de serviços, portas, usuários, acessos, versões e rotinas existentes, com acesso autorizado e registrado." },
      { title: "Plano de mudanças", text: "Lista de mudanças com impacto, ordem e reversão de cada uma, aprovada antes da execução." },
      { title: "Execução em janela", text: "Mudanças aplicadas em janela combinada, sempre mantendo uma sessão de acesso aberta para reverter." },
      { title: "Validação", text: "Testes de acesso, da aplicação, do TLS e dos headers depois de cada etapa." },
      { title: "Backup e restauração", text: "Rotina de backup criptografado configurada e restauração testada de verdade." },
      { title: "Documentação", text: "Relatório antes e depois e rotina de manutenção para a equipe seguir." },
    ],
    deliverables: [
      "Relatório de configuração antes e depois, item a item.",
      "Lista de mudanças aplicadas, com forma de reverter cada uma.",
      "Rotina de backup criptografado e evidência do teste de restauração.",
      "Checklist de manutenção periódica.",
    ],
    benefits: [
      "Fechar as portas de entrada mais exploradas em servidores expostos à internet.",
      "Reduzir o impacto de um incidente: menos privilégio, mais registro e backup testado.",
      "Configuração documentada, que não depende da memória de uma pessoa.",
      "Base sólida para auditorias e questionários de segurança.",
    ],
    limits: [
      "Hardening não corrige falhas da aplicação: para isso, pentest e revisão de código.",
      "Algumas mudanças exigem ajustes na aplicação ou na forma de acesso da equipe.",
      "Sem manutenção, a configuração se degrada com o tempo.",
    ],
    faq: [
      { q: "O hardening serve para VPS pequena?", a: "Serve. Uma VPS com IP público recebe tentativas de acesso independentemente do tamanho da empresa. O escopo acompanha o ambiente: em um servidor só, o trabalho costuma se concentrar em acesso, portas, atualizações e backup." },
      { q: "Como contratar e o que preciso informar?", a: "Informe a distribuição, a quantidade de servidores, os serviços que rodam e se existe backup. Não envie IPs, senhas ou chaves. Depois da conversa, você recebe a proposta com a lista de mudanças previstas, a janela e o plano de reversão." },
      { q: "Vai ter indisponibilidade?", a: "As mudanças são planejadas para não derrubar serviços: aplico em janela combinada, uma etapa por vez, mantendo um acesso aberto para reverter. Quando algo exige reinício, isso é avisado antes." },
      { q: "Você usa algum padrão de referência?", a: "Uso os CIS Benchmarks como checklist de referência, adaptado ao que cada servidor realmente roda. Nem toda recomendação se aplica a todo ambiente, e isso fica documentado." },
      { q: "Meu servidor usa Docker. Muda alguma coisa?", a: "Muda. O Docker manipula as regras de firewall do host e pode publicar portas por fora das regras do UFW. Por isso reviso as portas publicadas pelos containers e, quando possível, faço os serviços escutarem só no localhost, atrás do proxy." },
      { q: "Tem um guia para eu começar sozinho?", a: "Tem: [como proteger um servidor VPS Linux](/blog/como-proteger-servidor-vps-linux/) reúne os primeiros passos, com comandos e cuidados." },
    ],
    references: [REF.cis, REF.sshd, REF.cisControls],
    projects: [PROJECT.multitenant, PROJECT.ashley],
    links: [
      { href: "/blog/como-proteger-servidor-vps-linux/", label: "Como proteger um servidor VPS Linux", text: "Guia prático com os primeiros passos." },
      { href: "/seguranca/auditoria-de-seguranca/", label: "Auditoria de segurança Linux", text: "Para saber o que priorizar antes do hardening." },
      { href: "/seguranca/servicos-linux-e-docker/", label: "Segurança de serviços Linux e Docker", text: "Para revisar Nginx, Apache e containers em detalhe." },
    ],
    whatsapp: `${W}o hardening (segurança) dos servidores Linux da minha empresa.`,
    cta: "Solicitar orçamento de hardening",
    placeholder: "Quantos servidores ou VPS? Qual distribuição e quais serviços rodam (web, banco, containers)? Existe backup hoje?",
  },
  {
    id: "servicos-linux",
    pillar: "linux",
    slug: "servicos-linux-e-docker",
    code: "SRV",
    title: "Segurança de serviços Linux e Docker",
    text: "Revisão e correção dos serviços que rodam no servidor: Nginx, Apache, SSH, bancos de dados e containers Docker, do que está publicado ao privilégio com que cada um executa.",
    items: [
      "Nginx e Apache: TLS, headers, proxy e arquivos expostos.",
      "Docker: portas publicadas, privilégios, imagens e segredos.",
      "SSH, bancos e filas acessíveis só por quem precisa.",
    ],
    deliverable: "Relatório por serviço, com a configuração atual, a recomendada e como validar.",
    metaTitle: "Segurança Docker, Nginx e Serviços Linux | Tiago Leão",
    metaDescription: "Segurança de serviços Linux: Docker, Nginx, Apache, SSH e bancos de dados. Revisão de portas, privilégios, TLS e segredos, com correções reversíveis.",
    h1: "Segurança de serviços Linux e containers Docker.",
    lead: "O firewall está ativo, mas o container publicou a porta do banco para a internet? O servidor web entrega arquivos que ninguém queria publicar? Reviso serviço por serviço, do acesso ao privilégio, e acompanho a correção.",
    problems: [
      "Containers sobem com portas publicadas em todas as interfaces e ninguém confere o resultado de fora.",
      "Aplicações e bancos rodam como root ou com acesso ao socket do Docker.",
      "O servidor web foi configurado a partir de exemplos, sem revisão de TLS, headers e diretórios.",
      "Senhas estão em imagens, arquivos de compose ou variáveis que muita gente consegue ler.",
    ],
    audience: [
      "Empresas que publicam aplicações com Docker ou Docker Compose em VPS.",
      "Equipes que administram Nginx ou Apache como servidor web ou proxy reverso.",
      "SaaS com vários serviços no mesmo servidor.",
      "Software houses que entregam o ambiente junto com o sistema.",
    ],
    inScope: [
      "Nginx e Apache: TLS, redirecionamentos, headers, proxy, limites, listagem de diretórios e arquivos sensíveis.",
      "Docker: portas publicadas, usuário do processo, capabilities, modo privilegiado, volumes e acesso ao socket.",
      "Imagens: origem, versão fixada, vulnerabilidades conhecidas e segredos embutidos.",
      "SSH, bancos de dados, filas e painéis: onde escutam, quem autentica e com qual permissão.",
      "Unidades systemd: usuário do serviço, diretórios graváveis e restrições disponíveis.",
    ],
    outScope: [
      "Clusters Kubernetes e serviços gerenciados de nuvem, salvo acordo específico na proposta.",
      "Falhas no código da aplicação, tratadas no pentest ou na revisão de código.",
      "Ajuste de desempenho sem relação com segurança.",
      "Mudanças em produção sem janela e sem aprovação.",
    ],
    steps: [
      { title: "Escopo e autorização", text: "Listamos os serviços, os ambientes e quem responde por cada um, com autorização por escrito." },
      { title: "Mapa dos serviços", text: "Relaciono o que escuta na rede, qual processo responde e com qual usuário ele roda." },
      { title: "Visão de fora e de dentro", text: "Comparo o que o firewall deveria permitir com o que realmente responde, inclusive portas de containers." },
      { title: "Revisão da configuração", text: "Analiso cada serviço com base na documentação oficial, nos CIS Benchmarks e nas recomendações da OWASP." },
      { title: "Correção assistida", text: "Quando contratada, aplico as mudanças por etapas, com teste de configuração e reversão." },
      { title: "Validação", text: "Repito as verificações, confirmo que a aplicação funciona e registro o resultado." },
    ],
    deliverables: [
      "Mapa de serviços, portas, usuários e dependências.",
      "Relatório por serviço: situação, risco, correção e forma de validar.",
      "Exemplos de configuração ajustados ao seu ambiente.",
      "Comparativo antes e depois, quando a correção é contratada.",
    ],
    benefits: [
      "Só o que precisa ser público fica público.",
      "Um serviço comprometido alcança menos coisas no servidor.",
      "Configurações que a equipe consegue repetir nos próximos ambientes.",
      "Menos surpresa em atualizações, porque a mudança é testada e reversível.",
    ],
    limits: [
      "Container não é uma barreira absoluta: o kernel é compartilhado com o servidor.",
      "Imagens e pacotes recebem novas vulnerabilidades com o tempo, e a verificação precisa ser repetida.",
      "Algumas restrições exigem ajuste na aplicação, o que é avisado antes.",
    ],
    faq: [
      { q: "O UFW bloqueia as portas publicadas pelo Docker?", a: "Nem sempre. O Docker cria as próprias regras no host, e uma porta publicada pode responder mesmo com o UFW negando. Por isso confiro de fora e, quando o serviço é interno, recomendo publicar apenas em `127.0.0.1` ou usar uma rede interna." },
      { q: "Meus containers precisam parar?", a: "A revisão não exige parada. Corrigir usuário, portas ou volumes costuma exigir recriar o container, o que é feito em janela combinada." },
      { q: "Você trabalha com Kubernetes?", a: "O foco são servidores Linux e Docker, com ou sem Compose. Kubernetes é avaliado caso a caso, antes de qualquer compromisso." },
      { q: "Qual a diferença para o hardening Linux?", a: "O [hardening](/seguranca/hardening-linux/) trata o servidor como um todo: acesso, firewall, atualizações e backup. Aqui o foco é cada serviço que roda nele. Os dois podem entrar na mesma proposta." },
    ],
    references: [REF.dockerSec, REF.dockerSheet, REF.nginxHttps, REF.apacheSec, REF.cis],
    projects: [PROJECT.multitenant, PROJECT.ashley, PROJECT.checkmk],
    links: [
      { href: "/seguranca/hardening-linux/", label: "Hardening de servidores Linux", text: "Para o sistema operacional, o acesso e os backups." },
      { href: "/seguranca/auditoria-de-seguranca/", label: "Auditoria de segurança Linux", text: "Para saber o que priorizar antes de mudar." },
      { href: "/blog/como-proteger-servidor-vps-linux/", label: "Como proteger uma VPS Linux", text: "Primeiros passos, incluindo Docker e UFW." },
    ],
    whatsapp: `${W}a segurança dos serviços Linux e containers Docker da minha empresa.`,
    cta: "Solicitar orçamento para serviços Linux",
    placeholder: "Quais serviços rodam (Nginx, Apache, banco, filas)? Usam Docker ou Compose? Quantos servidores?",
  },
  {
    id: "codigo",
    pillar: "apoio",
    slug: "revisao-de-codigo",
    code: "SRC",
    title: "Revisão de código seguro",
    text: "Análise do código-fonte, manual e automatizada, para encontrar falhas de segurança antes que cheguem à produção.",
    items: [
      "Autenticação, autorização, validação de entrada e segredos.",
      "SAST e análise de dependências com ferramentas abertas.",
      "Foco em Python, JavaScript/TypeScript e APIs REST.",
    ],
    deliverable: "Relatório com trechos afetados, risco e correção sugerida.",
    metaTitle: "Revisão de Código Seguro (Secure Code Review) | Tiago Leão",
    metaDescription: "Revisão de código seguro em Python, JavaScript/TypeScript e APIs REST: autenticação, autorização, injeções, segredos e dependências, com correções aplicáveis.",
    modified: "2026-12-13",
    h1: "Revisão de código seguro.",
    lead: "Antes de aprovar uma entrega, sua equipe pode precisar de uma segunda leitura dos módulos críticos. Reviso o código e as dependências, explico o risco de cada problema confirmado e indico como corrigir e prevenir regressões.",
    problems: [
      "Um pentest apontou falhas e a equipe quer entender a causa no código, não só remendar o sintoma.",
      "O sistema vai para produção e ninguém revisou autenticação, autorização e uso de segredos.",
      "O projeto herdou código de outra equipe ou fornecedor e ninguém sabe o que tem dentro.",
      "Dependências desatualizadas e alertas de segurança se acumulam no repositório.",
    ],
    audience: [
      "Equipes de desenvolvimento em Python (FastAPI, Flask, Django) e JavaScript/TypeScript (Node, React).",
      "Empresas que receberam um sistema de fornecedor e precisam validar a entrega.",
      "Startups antes de lançamentos ou auditorias de clientes.",
      "Projetos que precisam de uma segunda opinião sobre uma mudança sensível.",
    ],
    inScope: [
      "Autenticação, sessão, autorização e regras de acesso no código.",
      "Validação de entrada, consultas ao banco, chamadas a comandos e a outros serviços.",
      "Segredos no código, no histórico do repositório e em arquivos de configuração.",
      "Dependências com vulnerabilidades conhecidas (SCA) e análise estática (SAST).",
      "Tratamento de erros, logs e exposição de dados sensíveis.",
    ],
    outScope: [
      "Revisão de estilo, arquitetura ou desempenho sem relação com segurança.",
      "Reescrita do sistema ou implementação das correções, salvo contratação à parte.",
      "Linguagens fora do foco, salvo acordo na proposta.",
      "Código de terceiros sem autorização do titular.",
    ],
    steps: [
      { title: "Escopo e acesso", text: "Definimos repositórios, módulos críticos e versão. Acesso somente leitura e acordo de confidencialidade." },
      { title: "Mapa do sistema", text: "Entendo fluxos de dados, pontos de entrada e onde estão as decisões de segurança." },
      { title: "Análise automatizada", text: "SAST, análise de dependências e busca de segredos com ferramentas abertas; os resultados são triados manualmente." },
      { title: "Revisão manual", text: "Leitura dos trechos críticos: autenticação, autorização, consultas, uploads e integrações. Guiada pelo OWASP Code Review Guide e pelo ASVS." },
      { title: "Relatório", text: "Cada item com arquivo e linha, risco, explicação e correção sugerida no estilo do projeto." },
      { title: "Apoio à correção", text: "Revisão das correções enviadas pela equipe, quando contratada." },
    ],
    deliverables: [
      "Relatório com trecho afetado, risco, explicação e correção sugerida.",
      "Lista de dependências vulneráveis e de atualização recomendada.",
      "Recomendações de padrões e verificações para o pipeline.",
      "Sessão de apresentação com a equipe de desenvolvimento.",
    ],
    benefits: [
      "Corrigir a causa, não só o sintoma encontrado no pentest.",
      "Encontrar falhas que um teste de fora não alcança.",
      "Equipe mais preparada: cada correção explica o porquê.",
      "Menos dependências vulneráveis e segredos expostos.",
    ],
    limits: [
      "A revisão cobre o código e a versão acordados; mudanças posteriores precisam de nova revisão.",
      "Revisão de código não substitui o teste do sistema em execução: os dois se complementam.",
      "Ferramentas automáticas geram falsos positivos; por isso a triagem manual faz parte do serviço.",
    ],
    faq: [
      { q: "Preciso dar acesso a todo o repositório?", a: "Não. Podemos limitar a revisão aos módulos críticos. O acesso é somente leitura, sob acordo de confidencialidade, e encerrado ao fim do trabalho." },
      { q: "Quais linguagens você revisa?", a: "O foco é Python e JavaScript/TypeScript, incluindo APIs REST. Outras linguagens podem ser avaliadas caso a caso na proposta." },
      { q: "Revisão de código ou pentest: por onde começar?", a: "Se o sistema já está em produção e você quer saber o risco real, comece pelo pentest. Se está em desenvolvimento ou o pentest já apontou falhas, a revisão de código ataca a causa. Muitas vezes os dois se complementam." },
      { q: "Você usa IA na revisão?", a: "Ferramentas podem ajudar na triagem, mas toda conclusão é verificada manualmente, e nenhum código é enviado a serviços externos sem a sua autorização expressa." },
    ],
    references: [REF.codeReview, REF.asvs, REF.cheats, REF.ssdf],
    projects: [PROJECT.tramontosec, PROJECT.scanner],
    links: [
      { href: "/seguranca/pentest-web/", label: "Pentest web", text: "Para medir o risco do sistema em execução." },
      { href: "/seguranca/devsecops/", label: "Consultoria DevSecOps", text: "Para automatizar as verificações no pipeline." },
      { href: "/seguranca/pentest-api/", label: "Pentest de APIs", text: "Para testar os endpoints que o código expõe." },
    ],
    whatsapp: `${W}uma revisão de código seguro do sistema da minha empresa.`,
    cta: "Solicitar orçamento de revisão de código",
    placeholder: "Quais linguagens e frameworks? Qual o tamanho aproximado do código? Há partes mais críticas (login, pagamentos, integrações)?",
  },
  {
    id: "devsecops",
    pillar: "apoio",
    slug: "devsecops",
    code: "DSO",
    title: "Consultoria DevSecOps",
    text: "Segurança integrada ao ciclo de desenvolvimento e entrega, com controles automáticos que não travam a equipe.",
    items: [
      "Pipelines de CI/CD, permissões e gestão de segredos.",
      "Verificações automáticas de código, dependências e containers.",
      "Deploy, rollback e monitoramento.",
    ],
    deliverable: "Diagnóstico do pipeline e roteiro de melhorias priorizado.",
    metaTitle: "Consultoria DevSecOps: segurança no CI/CD | Tiago Leão",
    metaDescription: "Consultoria DevSecOps: segurança no pipeline de CI/CD, gestão de segredos, verificação de código, dependências e containers, deploy seguro e rollback.",
    modified: "2026-12-13",
    h1: "Consultoria DevSecOps para o seu pipeline.",
    lead: "Quais verificações devem parar uma publicação? Quais devem apenas avisar a equipe? Ajudo a definir esses critérios e a integrar verificações de código, dependências e permissões ao fluxo de entrega.",
    problems: [
      "Segredos e chaves aparecem no código, no histórico do Git ou em variáveis visíveis do pipeline.",
      "O pipeline de CI/CD tem permissões amplas e poderia ser usado para atacar a produção.",
      "Dependências e imagens de container nunca são verificadas antes do deploy.",
      "O deploy é manual, sem rollback, e cada correção de segurança vira um risco de indisponibilidade.",
    ],
    audience: [
      "Startups e empresas SaaS com entregas frequentes.",
      "Equipes que usam GitHub Actions, GitLab CI ou pipelines semelhantes.",
      "Empresas que conteinerizam aplicações com Docker.",
      "Times que querem segurança contínua sem um especialista dedicado em tempo integral.",
    ],
    inScope: [
      "Revisão do pipeline: permissões, gatilhos, runners e acesso a ambientes.",
      "Gestão de segredos: onde ficam, quem acessa e como são rotacionados.",
      "Verificações automáticas: SAST, dependências (SCA), segredos e imagens de container.",
      "Containers: imagens mínimas, usuário sem privilégio e configuração segura.",
      "Deploy, rollback, health checks e monitoramento.",
    ],
    outScope: [
      "Operação contínua do pipeline, salvo contrato recorrente.",
      "Migração completa de plataforma de CI/CD.",
      "Licenciamento de ferramentas pagas: a recomendação prioriza ferramentas abertas.",
      "Mudanças em produção sem aprovação da equipe.",
    ],
    steps: [
      { title: "Diagnóstico", text: "Leitura do pipeline, dos repositórios e do processo de deploy, com acesso somente leitura." },
      { title: "Riscos do pipeline", text: "Avaliação com base no OWASP Top 10 CI/CD Security Risks e nas práticas do NIST SSDF." },
      { title: "Roteiro", text: "Melhorias priorizadas por risco e esforço, começando pelo que dá mais retorno com menos atrito." },
      { title: "Implementação assistida", text: "Configuração das verificações e dos controles junto com a equipe, quando contratada." },
      { title: "Ajuste fino", text: "Calibragem das verificações para reduzir falsos positivos e não travar entregas." },
      { title: "Transferência", text: "Documentação e sessão com a equipe para que os controles continuem funcionando." },
    ],
    deliverables: [
      "Diagnóstico do pipeline e do processo de entrega.",
      "Roteiro de melhorias priorizado.",
      "Configurações e exemplos de pipeline com as verificações, quando implementadas.",
      "Política de segredos e de permissões do pipeline.",
      "Documentação para a equipe.",
    ],
    benefits: [
      "Falhas detectadas a cada mudança, não meses depois.",
      "Segredos fora do código e do histórico.",
      "Deploys previsíveis, com rollback, que tornam as correções menos arriscadas.",
      "Segurança que escala com a equipe, sem virar gargalo.",
    ],
    limits: [
      "Verificações automáticas não substituem pentest nem revisão manual.",
      "Os controles precisam de manutenção e de ajuste conforme o projeto evolui.",
      "Alguns ganhos dependem de mudanças de processo que a equipe precisa adotar.",
    ],
    faq: [
      { q: "O que é DevSecOps, na prática?", a: "É tratar segurança como parte do fluxo de desenvolvimento e entrega: verificações automáticas a cada mudança, segredos bem guardados, permissões mínimas e deploys reversíveis, em vez de uma checagem isolada no fim do projeto." },
      { q: "Vou precisar comprar ferramentas?", a: "Não necessariamente. A recomendação prioriza ferramentas abertas e recursos que a sua plataforma de CI/CD já oferece. Se uma ferramenta paga fizer sentido, a decisão é sua e fica justificada." },
      { q: "As verificações vão deixar o pipeline lento?", a: "O objetivo é o contrário: verificações rápidas a cada mudança e análises mais pesadas em momentos definidos, calibradas para não bloquear entregas por falsos positivos." },
      { q: "Você tem experiência prática com isso?", a: "Atuo como Engenheiro DevSecOps, com provisionamento via Ansible, hardening e backups criptografados num ambiente multi-tenant. Os detalhes estão na [experiência](/#experiencia)." },
    ],
    references: [REF.cicd, REF.ssdf, REF.samm, REF.cheats],
    projects: [PROJECT.checkmk, PROJECT.portfolio],
    links: [
      { href: "/seguranca/revisao-de-codigo/", label: "Revisão de código seguro", text: "Para tratar o que as verificações apontarem." },
      { href: "/seguranca/hardening-linux/", label: "Hardening Linux", text: "Para os servidores que recebem o deploy." },
      { href: "/servicos/", label: "Desenvolvimento e automação", text: "Para construir ou evoluir o sistema com segurança desde o início." },
    ],
    whatsapp: `${W}uma consultoria DevSecOps (segurança no pipeline de CI/CD) para a minha equipe.`,
    cta: "Solicitar orçamento de DevSecOps",
    placeholder: "Qual plataforma de CI/CD e de hospedagem vocês usam? Usam containers? Qual é a principal preocupação hoje?",
  },
];

export const SECURITY_SERVICE_BY_SLUG = new Map(SECURITY_SERVICES.map((service) => [service.slug, service]));

export const securityServicePath = (service: Pick<SecurityService, "slug">) => `/seguranca/${service.slug}/`;

export const SECURITY_OPTIONS: QuoteOption[] = [
  ...SECURITY_SERVICES.map(({ id, title }) => ({ id, label: title })),
  { id: "avaliar", label: "Preciso de ajuda para definir o escopo" },
];

/** Dúvidas gerais de /seguranca/. */
export const SECURITY_FAQ: Faq[] = [
  { q: "Você atende empresas de Santarém, do Pará e da Região Norte?", a: "Sim. Sou de Santarém (PA) e atendo de forma remota empresas de Santarém, do Pará, da Região Norte e de todo o Brasil. Reuniões são por videochamada; não mantenho escritório comercial." },
  { q: "O que você atende: aplicações ou servidores?", a: "Os dois, em serviços separados. No [pentest](/seguranca/pentest-web/), testo aplicações web e APIs. Em [segurança Linux](/seguranca/auditoria-de-seguranca/), avalio e fortaleço servidores, VPS e serviços como Nginx, Apache e Docker. Quando o sistema e o servidor são seus, dá para combinar os dois escopos." },
  { q: "Quanto custa um pentest ou uma auditoria Linux?", a: "Não há preço de tabela: o valor depende do escopo. No pentest pesam os perfis, o tipo de teste e o reteste; em Linux, a quantidade de servidores e de serviços. Os fatores do pentest estão explicados em [quanto custa contratar um pentest](/blog/quanto-custa-um-pentest/). Para pedir uma proposta, descreva o objetivo e os perfis de acesso no formulário." },
  { q: "Por onde começar se eu não sei qual serviço contratar?", a: "Escolha \"Preciso de ajuda para definir o escopo\" no formulário. Na primeira conversa entendemos o sistema e o objetivo e indico o serviço mais adequado, que às vezes é uma auditoria ou um hardening do servidor antes do pentest. O artigo [quando contratar um pentest](/blog/quando-contratar-um-pentest/) ajuda nessa decisão." },
  { q: "Preciso enviar senhas ou acessos para pedir orçamento?", a: "Não. Nunca envie senhas, tokens, IPs, vulnerabilidades conhecidas ou dados confidenciais pelo formulário, WhatsApp ou e-mail. Acessos de teste só são combinados depois da autorização formal, por um canal acordado, e revogados ao fim do trabalho." },
  { q: "Quem pode autorizar o teste?", a: "O responsável legal pelo ambiente, ou alguém com poderes formais para isso. Se o sistema roda em um provedor ou usa serviços de terceiros, as regras desses provedores também precisam ser respeitadas. Sem autorização por escrito, nenhum teste começa." },
  { q: "Você emite certificado de segurança ou selo?", a: "Não. Entrego relatórios com o que foi testado, o que foi encontrado e o status das correções. Nenhum teste garante a ausência de falhas, e não emito selos ou certificados de \"site seguro\"." },
];
