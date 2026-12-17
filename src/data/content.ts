// Conteúdo do site.

export const SITE_URL = "https://tiago.lat";

export const CONTACT = {
  email: "tiagomaraparaleak475@gmail.com",
  whatsappNumber: "5592992762711",
  whatsappDisplay: "+55 92 99276-2711",
  linkedin: "https://www.linkedin.com/in/tiagomaraparaleao/",
  github: "https://github.com/MaraparaXD",
  dockerHub: "https://hub.docker.com/u/zendarxd",
  resume: "/curriculo.pdf?v=9",
  resumeName: "Curriculo_Tiago_Marapara_Leao.pdf",
} as const;

export const whatsappWith = (text: string) => `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const WHATSAPP_GREETING =
  "Olá, Tiago! Tudo bem? Gostaria de solicitar um orçamento para um serviço.";
export const WHATSAPP_URL = whatsappWith(WHATSAPP_GREETING);
export const SECURITY_WHATSAPP_URL = whatsappWith(
  "Olá, Tiago! Tudo bem? Gostaria de solicitar um orçamento de pentest ou segurança Linux.",
);
export const EMAIL_QUOTE_URL = `mailto:${CONTACT.email}?subject=Solicita%C3%A7%C3%A3o%20de%20or%C3%A7amento`;

export type Category = "sec" | "web" | "app" | "infra" | "rd";
export type Status = "entregue" | "profissional" | "voluntario" | "pesquisa" | "pessoal" | "estudo";

export const CATEGORY_LABEL: Record<Category, string> = {
  sec: "segurança",
  web: "web",
  app: "aplicação",
  infra: "infra",
  rd: "P&D",
};

export const STATUS_LABEL: Record<Status, string> = {
  entregue: "entregue",
  profissional: "profissional",
  voluntario: "voluntário",
  pesquisa: "pesquisa · bolsista",
  pessoal: "pessoal",
  estudo: "estudo",
};

export interface Project {
  id?: string;
  title: string;
  description: string;
  categories: Category[];
  status: Status;
  stack: string[];
  link?: { href: string; label: string; external?: boolean };
  /** Projeto sem código público: o selo substitui o link para o repositório. */
  privateNote?: string;
  /** Fase atual de um trabalho que ainda não terminou. */
  progress?: { kind: "andamento" | "pesquisa"; label: string };
  /** Início do trabalho, para atuações em curso (mm/aaaa). */
  since?: string;
}

const gh = (path: string) => `https://github.com/MaraparaXD/${path}`;

export const PROJECTS: Project[] = [
  {
    id: "projeto-seguranca-plataforma-esportiva",
    title: "Análise de Segurança de Plataforma Web Esportiva",
    description:
      "Avaliação contratada e autorizada de segurança de uma plataforma web esportiva, sob acordo de confidencialidade.",
    categories: ["sec"],
    status: "profissional",
    stack: ["Consultoria independente", "Segurança web"],
    privateNote: "Protegido por acordo de confidencialidade",
    progress: { kind: "andamento", label: "em andamento" },
    since: "12/2026",
  },
  {
    id: "projeto-techsigas",
    title: "TechSIGAS — Segurança da Informação",
    description:
      "Colaboração voluntária em segurança da informação no TechSIGAS (UFOPA/EMBRAPII).",
    categories: ["sec", "infra"],
    status: "voluntario",
    stack: ["Segurança da informação"],
    privateNote: "Detalhes internos não divulgados",
    progress: { kind: "andamento", label: "em andamento" },
    since: "11/2026",
  },
  {
    id: "projeto-plataforma-multitenant",
    title: "Plataforma multi-tenant — Aeterna",
    description:
      "Segurança da plataforma da minha empresa: isolamento por cliente com Ansible, HTTPS e 2FA no painel, hardening (UFW, Fail2ban, SSH por chave), auditorias e backup criptografado.",
    categories: ["sec", "infra"],
    status: "profissional",
    stack: ["Ansible", "Linux", "Fail2ban"],
  },
  {
    id: "projeto-scanner",
    title: "Web Vulnerability Scanner",
    description:
      "CLI de triagem baseada no OWASP Top 10. Verifica headers de segurança ausentes e headers que vazam a stack, testa XSS refletido, SQL injection error-based e boolean-based, e procura arquivos sensíveis expostos como .env e .git/config.",
    categories: ["sec"],
    status: "pessoal",
    stack: ["Python", "OWASP Top 10", "requests"],
    link: { href: gh("Projetos-Security/tree/MaraparaXD/Projetos-pessoas/Web%20Vulnerability%20Scanner"), label: "Código do Web Vulnerability Scanner no GitHub", external: true },
  },
  {
    title: "Mini SOC — Honeypot",
    description:
      "Honeypot com SSH e HTTP falsos que registra toda conexão, analisador que detecta força bruta e port scan, e dashboard com os alertas gerados.",
    categories: ["sec"],
    status: "pessoal",
    stack: ["Python", "Flask", "SQLite"],
    link: { href: gh("Projetos-Security/tree/MaraparaXD/Projetos-pessoas/Mini%20SOC%20%E2%80%94%20Honeypot%20com%20Dashboard"), label: "Código do Mini SOC no GitHub", external: true },
  },
  {
    id: "projeto-sentinel-noc",
    title: "SENTINEL NOC",
    description:
      "Plataforma de laboratório que transforma eventos de monitoramento em incidentes rastreáveis. O MVP inclui ingestão autenticada por HMAC, idempotência, correlação, detecção de flapping, recuperação e reabertura, RBAC, auditoria e simulador de eventos, com painel para investigação e acompanhamento.",
    categories: ["app", "sec", "infra"],
    status: "pessoal",
    stack: ["FastAPI", "React", "TypeScript", "PostgreSQL", "Redis", "Docker", "pytest", "Playwright"],
    link: { href: gh("Projetos-pessoais/tree/main/SENTINEL-NOC"), label: "Código e documentação do SENTINEL NOC no GitHub", external: true },
  },
  {
    title: "Security Toolkit",
    description:
      "Scanner de portas TCP com threads e analisador de força de senha (entropia, padrões e senhas comuns), só com a biblioteca padrão.",
    categories: ["sec"],
    status: "pessoal",
    stack: ["Python", "sockets", "threading"],
    link: { href: gh("Projetos-Security/tree/MaraparaXD/Projetos-pessoas/Security%20Toolkit"), label: "Código do Security Toolkit no GitHub", external: true },
  },
  {
    id: "projeto-monitor-rede",
    title: "Monitor de Rede e Inventário",
    description:
      "Visibilidade de duas redes de uma distribuidora com alerta para dispositivo não identificado: varredura por ping multithread, leitura dos clientes do roteador via HTTP e servidor Syslog escutando eventos DHCP em tempo real.",
    categories: ["sec", "infra"],
    status: "pessoal",
    stack: ["Python", "Flask", "Syslog", "sockets"],
    link: { href: gh("Projetos-pessoais/tree/main/mapeamento-de-rede"), label: "Código do Monitor de Rede no GitHub", external: true },
  },
  {
    id: "projeto-tramontosec-ai",
    title: "TramontoSec AI — auditoria assistida",
    description:
      "Projeto acadêmico de auditoria local assistida por três especialistas sequenciais: análise passiva de exposição, análise estática e revisão defensiva. Usa políticas externas ao modelo, evidências persistentes, revisão humana e fallback determinístico; não executa pentest ativo nem remediação automática.",
    categories: ["sec", "app", "rd"],
    status: "estudo",
    stack: ["Python", "Multi-agent", "SQLite", "Ollama opcional", "CLI", "Dashboard local"],
    link: { href: gh("projetos-ia/tree/MaraparaXD/Projetos-pessoas/agents/tramontosec-ai"), label: "Código, arquitetura e documentação do TramontoSec AI no GitHub", external: true },
  },
  {
    id: "projeto-ashley",
    title: "Ashley — atendimento e vendas no WhatsApp",
    description:
      "SaaS privado da Aeterna IT Systems, já entregue: assistente de atendimento e vendas no WhatsApp com IA ativa. Integrei a API oficial do WhatsApp (Meta) e a API do Claude, e desenvolvi o catálogo online com carrinho e orçamentos, a fila de atendimento com avisos e o painel com perfis de acesso. Configurei a VPS, criei o banco PostgreSQL e cuidei da segurança do código e do servidor: HTTPS, acesso só por chave e backup criptografado diário.",
    categories: ["app", "sec", "infra"],
    status: "entregue",
    stack: ["Python", "FastAPI", "PostgreSQL", "WhatsApp Cloud API", "Claude API", "nginx"],
    link: { href: gh("Projetos-pessoais/tree/main/Ashley"), label: "Base genérica da Ashley no GitHub", external: true },
    privateNote: "Entrega comercial privada · base genérica pública",
  },
  {
    id: "projeto-mini-erp",
    title: "Mini ERP Comercial",
    description:
      "ERP acadêmico inspirado em rotinas comerciais do WinThor, com API REST própria e módulos de produtos, clientes, pedidos, estoque, carga, faturamento e relatórios. Implementa autenticação, sessões seguras, CSRF, IAM/RBAC, escopo por filial, auditoria e testes automatizados usando somente recursos nativos do Node.js no backend.",
    categories: ["web", "app", "sec"],
    status: "estudo",
    stack: ["Node.js", "SQLite", "JavaScript", "API REST", "IAM/RBAC", "node:test"],
    link: { href: gh("programacaoweb/tree/MaraparaXD/Projetos-pessoas/Avalia%C3%A7%C3%A3oWeb2/erp"), label: "Código e documentação do Mini ERP Comercial no GitHub", external: true },
  },
  {
    id: "projeto-checkmk-pipeline",
    title: "checkmk-pipeline",
    description:
      "CI/CD que atualiza centenas de sites Checkmk em Docker Compose com backup, health check e rollback automático, em lotes paralelos após um site piloto.",
    categories: ["infra"],
    status: "pessoal",
    stack: ["Python", "GitLab CI", "Ansible/AWX", "Docker"],
    link: { href: gh("automacoes/tree/MaraparaXD/Projetos-pessoas/checkmk-pipeline"), label: "Código do checkmk-pipeline no GitHub", external: true },
  },
  {
    id: "projeto-bov-ia",
    title: "BOV IA — Inteligência Artificial e Visão Computacional",
    description:
      "Bolsista de pesquisa e desenvolvimento pela UFOPA/EMBRAPII em uma solução para estimar o peso de bovinos a partir de fotografias. A etapa atual reúne revisão científica, estudo de técnicas de visão computacional, avaliação de dispositivos de captura de imagens e levantamento de requisitos para operação offline em campo. O projeto está em fase de pesquisa: ainda não há solução final.",
    categories: ["rd"],
    status: "pesquisa",
    stack: ["Visão computacional", "Revisão científica", "Captura de imagens", "Operação offline"],
    progress: { kind: "pesquisa", label: "em pesquisa" },
    since: "11/2026",
  },
  {
    id: "projeto-escuta",
    title: "Escuta — análise de sons da natureza",
    description:
      "Aplicativo móvel em português para gravar ou enviar sons da natureza, com inferência real em CPU e histórico privado. Combina YAMNet e Perch para identificar grupos e apresentar hipóteses de aves, com ingestão rastreável e limites científicos explícitos: o resultado não confirma espécies sem validação independente.",
    categories: ["app", "infra", "rd"],
    status: "pessoal",
    stack: ["React Native", "Expo", "FastAPI", "YAMNet", "Perch", "PostgreSQL/pgvector", "MinIO", "Docker"],
    link: { href: gh("escuta-animal"), label: "Código, auditoria e documentação do Escuta no GitHub", external: true },
  },
  {
    id: "projeto-instituto-marapara",
    title: "Instituto Marapara",
    description:
      "Site institucional de uma organização sem fins lucrativos dedicada à cultura e aos direitos de povos indígenas e comunidades tradicionais. Desenvolvi e entreguei o site, com páginas das aldeias parceiras, projetos, blog de notícias e galeria cultural. Estou na equipe do \"Sobre nós\" como desenvolvedor web.",
    categories: ["web"],
    status: "entregue",
    stack: ["WordPress", "WooCommerce", "Tailwind"],
    link: { href: "https://institutomarapara.com/", label: "Site do Instituto Marapara", external: true },
  },
  {
    id: "projeto-portfolio",
    title: "Este portfólio",
    description:
      "Redesenhado em React e TypeScript, com páginas pré-renderizadas no build, animações de scroll que respeitam reduced-motion e controles que qualquer visitante pode conferir: CSP restritiva, HTTPS com HSTS, headers de segurança e nenhum tracker.",
    categories: ["web"],
    status: "pessoal",
    stack: ["React", "TypeScript", "Vite", "Motion"],
    link: { href: `${SITE_URL}/`, label: "Este portfólio" },
  },
  {
    id: "projeto-cnpj-analytics",
    title: "CNPJ Analytics",
    description:
      "API assíncrona de análise de crédito: cruza dados públicos de CNPJ (BrasilAPI, ViaCEP) com o histórico do ERP no Oracle e recomenda manter, bloquear, reduzir ou aumentar o limite, com o motivo.",
    categories: ["app"],
    status: "pessoal",
    stack: ["Python", "FastAPI", "Oracle", "Docker"],
    link: { href: gh("Projetos-pessoais/tree/main/contabil_api"), label: "Código do CNPJ Analytics no GitHub", external: true },
  },
  {
    id: "projeto-wizard-api",
    title: "wizard-api",
    description:
      "API e dashboard que normalizam CSVs de vendas desestruturados, detectam sozinhos a coluna de produto, cruzam com o estoque e sinalizam preços fora do padrão por z-score.",
    categories: ["app"],
    status: "pessoal",
    stack: ["Python", "FastAPI", "Pandas", "Streamlit"],
    link: { href: gh("Projetos-pessoais/tree/main/wizard_api"), label: "Código do wizard-api no GitHub", external: true },
  },
  {
    id: "projeto-zenerp",
    title: "ZenERP",
    description:
      "ERP com 11 rotinas (cadastros, pedidos, faturamento, NFe), navegação por código de rotina inspirada no WinThor e busca de endereço por CEP.",
    categories: ["app"],
    status: "pessoal",
    stack: ["Python", "Streamlit", "Azure SQL"],
    link: { href: gh("Projetos-pessoais/tree/main/ZenERP"), label: "Código do ZenERP no GitHub", external: true },
  },
  {
    title: "Gerenciador de Tabelas",
    description:
      "CLI com menu interativo para criar, consultar, inserir, atualizar e excluir tabelas no Azure SQL sem escrever SQL, com confirmação antes de operações destrutivas.",
    categories: ["app"],
    status: "pessoal",
    stack: ["Python", "Azure SQL", "CLI"],
    link: { href: gh("Projetos-pessoais/tree/main/Gerenciador%20de%20Tabelas(AzureSQL)"), label: "Código do Gerenciador de Tabelas no GitHub", external: true },
  },
  {
    id: "projeto-re-maid",
    title: "RE-MAID — inventário e service desk",
    description:
      "Modelagem relacional para inventário de equipamentos e gestão de chamados internos. O schema registra departamentos, colaboradores, técnicos, dispositivos, chamados e histórico de posse, com consultas operacionais e dashboards de indicadores no Power BI.",
    categories: ["app", "infra"],
    status: "estudo",
    stack: ["PostgreSQL", "SQL", "Power BI", "Modelagem de dados"],
    link: { href: gh("Projetos-pessoais/tree/main/RE-MAID"), label: "Modelo de dados, consultas e documentação do RE-MAID no GitHub", external: true },
  },
  {
    id: "projeto-vitrine",
    title: "Vitrine — catálogo interativo",
    description:
      "Projeto acadêmico que consome a API DummyJSON para listar, pesquisar e detalhar produtos. Inclui favoritos persistidos e sincronizados entre abas, paginação, estados de carregamento e erro, tradução de campos e layout responsivo, sem frameworks.",
    categories: ["web"],
    status: "estudo",
    stack: ["HTML", "CSS", "JavaScript", "Fetch API", "localStorage"],
    link: { href: gh("programacaoweb/tree/MaraparaXD/Projetos-pessoas/Avalia%C3%A7%C3%A3oWeb"), label: "Código da Vitrine no GitHub", external: true },
  },
];

export const FILTERS: { id: "all" | Category; label: string }[] = [
  { id: "sec", label: "segurança" },
  { id: "infra", label: "infra & automação" },
  { id: "web", label: "web" },
  { id: "app", label: "aplicações & APIs" },
  { id: "rd", label: "pesquisa & desenvolvimento" },
  { id: "all", label: "todos" },
];

/** Filtro inicial da lista de projetos. */
export const DEFAULT_FILTER = "sec" as const;

export interface SkillGroup {
  code: string;
  title: string;
  items: string[];
  tools: string[];
}

export const SKILLS: SkillGroup[] = [
  {
    code: "SEC",
    title: "Pentest & segurança de aplicações",
    items: [
      "Avaliação de segurança autorizada de aplicações web e APIs (black box)",
      "OWASP Top 10: XSS, SQL injection, controle de acesso, misconfiguration",
      "Gestão de vulnerabilidades, remediação e validação de controles",
      "Análise de headers de segurança (CSP, HSTS, X-Frame-Options)",
      "Auditoria e documentação técnica (PTES / OWASP / ISO 27002)",
    ],
    tools: ["OWASP", "PTES", "ISO 27002/27005", "Python", "Postman", "HTTPS/TLS"],
  },
  {
    code: "LINUX",
    title: "Segurança Linux & infraestrutura",
    items: [
      "Hardening de servidores Linux (SSH por chave, firewall, Fail2ban, HTTPS)",
      "Revisão de serviços expostos, usuários, privilégios e atualizações",
      "Containers Docker e pipelines de CI/CD com rollback",
      "Monitoramento, análise de logs e investigação de incidentes",
      "Backups criptografados e provisionamento com Ansible",
    ],
    tools: ["Docker", "GitLab CI", "Ansible", "Linux", "Checkmk", "AWS"],
  },
  {
    code: "DEV",
    title: "Desenvolvimento Web & APIs",
    items: [
      "APIs REST assíncronas em Python",
      "Integração com APIs externas",
      "Dashboards e aplicações web",
      "Configuração segura por variáveis de ambiente",
    ],
    tools: ["Python", "FastAPI", "Flask", "Streamlit", "React", "TypeScript", "WordPress"],
  },
  {
    code: "DADOS",
    title: "Bancos de Dados",
    items: [
      "Consultas e modelagem relacional",
      "Sustentação de ambientes Oracle",
      "Análise e tratamento de dados",
      "Controle de acesso por menor privilégio",
    ],
    tools: ["Oracle SQL", "SQL Server", "Azure SQL", "PostgreSQL", "Pandas"],
  },
  {
    code: "P&D",
    title: "IA & Visão Computacional",
    items: [
      "Revisão científica e levantamento do estado da arte",
      "Visão computacional aplicada a imagens capturadas em campo",
      "Avaliação de dispositivos de captura e requisitos de operação offline",
      "Inferência local em CPU com limites científicos explícitos",
      "Agentes de IA com políticas externas e revisão humana",
    ],
    tools: ["Python", "YAMNet", "Perch", "Ollama", "Claude API"],
  },
];

export interface Job {
  when: string;
  title: string;
  note?: string;
  org: string;
  bullets: string[];
}

export const JOBS: Job[] = [
  {
    when: "12/2026 — atual",
    title: "Consultor de Segurança da Informação",
    note: "(autônomo)",
    org: "Plataforma web do setor esportivo · contratante sob confidencialidade · remoto",
    bullets: [
      "Avaliação contratada e autorizada de segurança de uma plataforma web esportiva.",
    ],
  },
  {
    when: "11/2026 — atual",
    title: "Bolsista de Pesquisa e Desenvolvimento",
    note: "(IA e visão computacional)",
    org: "BOV IA · UFOPA/EMBRAPII",
    bullets: [
      "Pesquisa e desenvolvimento de uma solução para estimar o peso de bovinos a partir de fotografias.",
      "Revisão científica e estudo de técnicas de visão computacional aplicáveis ao problema.",
      "Avaliação de dispositivos de captura de imagens e levantamento de requisitos para operação offline em campo.",
      "Projeto em fase de pesquisa, sem solução final.",
    ],
  },
  {
    when: "11/2026 — atual",
    title: "Segurança da Informação",
    note: "(colaboração voluntária)",
    org: "TechSIGAS · UFOPA/EMBRAPII",
    bullets: [
      "Colaboração voluntária em segurança da informação.",
    ],
  },
  {
    when: "08/2026 — atual",
    title: "Engenheiro DevSecOps",
    org: "Aeterna IT Systems · remoto",
    bullets: [
      "Desenvolvimento da Ashley, assistente de atendimento e vendas no WhatsApp com IA, entregue: integração com a API oficial do WhatsApp (Meta) e a API do Claude, com VPS, banco PostgreSQL e segurança do código e do servidor configurados por mim.",
      "Segurança de um sistema multi-tenant desenvolvido pela empresa, com ambientes isolados por cliente e provisionados via Ansible.",
      "HTTPS e autenticação em dois fatores no painel de gestão; hardening com UFW, Fail2ban e SSH por chave.",
      "Auditorias interna e externa, investigação de indícios de invasão, varredura de rootkits e correção de vulnerabilidades.",
      "Backup automático criptografado.",
    ],
  },
  {
    when: "05/2026 — atual",
    title: "Especialista de Disponibilidade de Ativos Jr.",
    note: "(NOC N1)",
    org: "2COM Consulting · tempo integral · remoto",
    bullets: [
      "Apoio no desenvolvimento de agentes de IA, criando skills e playbooks para automatizar processos operacionais recorrentes.",
      "Monitoramento de ativos com Checkmk e Nagios e investigação de indisponibilidades, eventos de flapping e tickets automáticos.",
      "Responsável direto por indisponibilidades de túneis VPN/IPsec: validação de conectividade, análise de logs e escalonamento para Infra ou N2/N3 só quando necessário.",
      "Troubleshooting remoto via SSH e RDP em Linux, Windows, Docker, firewalls e enlaces WAN.",
      "Gestão de chamados com acompanhamento de SLA e comunicação direta com clientes.",
    ],
  },
  {
    when: "10/2025 — 05/2026",
    title: "Técnico de Informática",
    org: "Distribuidora Duraes · Santarém/PA",
    bullets: [
      "Integrações via API REST (Postman) automatizando cadastro de produtos e clientes e validação de pedidos, reduzindo falhas manuais e retrabalho.",
      "Administração de acessos e perfis de segurança do ERP (rotinas 530, 528 e 131) sob o princípio de menor privilégio.",
      "Gestão do ambiente Oracle SQL: monitoramento de locks e sessões críticas, eliminando gargalos que travavam o faturamento.",
      "Dashboards em Qlik Sense com KPIs de produtividade e ranking de vendas para a gestão.",
      "Ponto focal N1/N2 do ERP WinThor, com diagnósticos complexos e mediação técnica com a TOTVS.",
    ],
  },
  {
    when: "06/2025 — 10/2025",
    title: "Estagiário de TI",
    org: "Distribuidora Duraes · Santarém/PA",
    bullets: [
      "Automação de relatórios operacionais e gerenciais, integrando dados do ERP ao Qlik Sense e Excel.",
      "Suporte N1/N2 e infraestrutura para áreas críticas como Faturamento e Tesouraria.",
    ],
  },
  {
    when: "11/2024 — 04/2025",
    title: "Estagiário de TI",
    org: "SEMTRAS",
    bullets: [
      "Suporte de primeira linha, instalação e manutenção preventiva de hardware e software.",
      "Atendimento ao usuário, traduzindo necessidades operacionais em requisitos técnicos, e triagem de chamados.",
    ],
  },
  {
    when: "02/2024 — 10/2024",
    title: "Aprendiz",
    org: "Grupo EBD",
    bullets: ["Roteirização de promotores de vendas e relatórios de metas e produtividade em Excel."],
  },
];

/** Destaques da experiência. A linha do tempo completa fica em JOBS. */
export const HIGHLIGHTS: { role: string; org: string; when: string; text: string }[] = [
  { role: "Consultor de Segurança da Informação", org: "autônomo", when: "12/2026 — atual", text: "Avaliação contratada e autorizada de segurança de aplicação web, sob acordo de confidencialidade." },
  { role: "Segurança da Informação", org: "TechSIGAS · UFOPA/EMBRAPII", when: "11/2026 — atual", text: "Colaboração voluntária em segurança da informação." },
  { role: "Engenheiro DevSecOps", org: "Aeterna IT Systems", when: "08/2026 — atual", text: "Segurança de uma plataforma multi-tenant em Linux: hardening, HTTPS, 2FA, auditorias, backup criptografado e investigação de incidentes." },
  { role: "NOC · disponibilidade de ativos", org: "2COM Consulting", when: "05/2026 — atual", text: "Monitoramento e diagnóstico de ambientes Linux, Windows e Docker, firewalls e túneis VPN/IPsec, com acompanhamento de SLA." },
];

export interface Credential {
  when: string;
  title: string;
  source: string;
  kind: string;
}

export const CREDENTIALS: Credential[] = [
  { when: "06/2024 — 06/2028", title: "Bacharelado em Sistemas de Informação", source: "Universidade Federal do Oeste do Pará (UFOPA)", kind: "graduação" },
  { when: "set 2026", title: "AWS Academy Graduate — Cloud Foundations", source: "Amazon Web Services · Training Badge (não é certificação profissional AWS)", kind: "curso e badge" },
];

export const COURSES: { area: string; title: string; source: string }[] = [
  { area: "segurança", title: "Cibersegurança: fundamentos e práticas", source: "Alura" },
  { area: "segurança", title: "Tráfego seguro em comunicação web", source: "Alura" },
  { area: "devops", title: "Construindo e gerindo containers com Docker", source: "Alura" },
  { area: "devops", title: "Conceitos, comandos e scripts em Linux CLI", source: "Alura" },
  { area: "dados", title: "Praticando SQL: realizando consultas", source: "Alura" },
  { area: "dados", title: "Modelagem de dados: entidades, atributos e modelo lógico", source: "Alura" },
  { area: "dados", title: "Fundamentos de Business Intelligence", source: "DIO" },
];

export const FACTS: [string, string][] = [
  ["serviços", "Pentest web e APIs · Segurança de servidores Linux"],
  ["local", "Santarém/PA · remoto"],
  ["formação", "Sistemas de Informação · UFOPA (2024–2028)"],
  ["base", "Desenvolvimento · DevSecOps · Automação · P&D em IA"],
  ["cloud", "AWS Academy Graduate · Cloud Foundations"],
  ["vagas", "Pentest · AppSec · Segurança Linux · DevSecOps"],
];

export const PILLARS = [
  {
    id: "pentest",
    href: "/seguranca/#pentest",
    title: "Pentest de aplicações web e APIs",
    text: "Teste autorizado do que o seu sistema expõe: autenticação, sessão, permissões entre perfis, injeções, XSS, SSRF e regras de negócio. Com relatório executivo e técnico.",
    links: [
      { href: "/seguranca/pentest-web/", label: "Pentest web" },
      { href: "/seguranca/pentest-api/", label: "Pentest de APIs" },
    ],
    cta: "Ver serviços de pentest",
  },
  {
    id: "linux",
    href: "/seguranca/#linux",
    title: "Segurança de servidores e serviços Linux",
    text: "Auditoria da configuração e hardening de servidores e VPS: SSH, firewall, privilégios, Nginx e Apache, Docker, TLS, atualizações, logs e backups. Com comparativo antes e depois.",
    links: [
      { href: "/seguranca/auditoria-de-seguranca/", label: "Auditoria de segurança Linux" },
      { href: "/seguranca/hardening-linux/", label: "Hardening de servidores e VPS" },
      { href: "/seguranca/servicos-linux-e-docker/", label: "Serviços Linux e Docker" },
    ],
    cta: "Ver serviços de Linux",
  },
] as const;

/** Etapas na home. A metodologia completa fica em /seguranca/#metodologia. */
export const HOME_METHOD: { title: string; text: string }[] = [
  { title: "Escopo", text: "Definimos o que será avaliado, o que fica de fora, o período e os contatos." },
  { title: "Autorização", text: "O responsável pelo ambiente autoriza por escrito. Sem isso, nenhum teste começa." },
  { title: "Avaliação", text: "Testo a aplicação ou reviso o servidor dentro dos limites combinados, sem negação de serviço." },
  { title: "Relatório", text: "Você recebe os riscos em ordem de prioridade, com uma versão para a gestão e outra técnica." },
  { title: "Correção", text: "Sua equipe corrige com a minha orientação. Em servidores, posso aplicar as mudanças acordadas." },
  { title: "Reteste", text: "Confiro de novo os itens acordados e registro o que foi resolvido e o que falta." },
];

/** Controles de segurança deste site. */
export const SITE_CONTROLS: [string, string][] = [
  ["Cabeçalhos de proteção", "Content-Security-Policy restritiva, X-Content-Type-Options: nosniff, Referrer-Policy e Permissions-Policy."],
  ["Transporte", "HTTPS com HSTS de um ano (max-age=31536000)."],
  ["Enquadramento", "frame-ancestors 'none' e X-Frame-Options: DENY, contra clickjacking."],
  ["Isolamento", "Cross-Origin-Opener-Policy: same-origin."],
  ["Frontend", "A CSP bloqueia JavaScript inline e só aceita scripts, estilos e fontes do próprio domínio."],
  ["Privacidade", "Sem trackers, sem analytics e sem fontes externas. O formulário monta a mensagem no seu dispositivo."],
  ["Superfície de ataque", "Páginas estáticas pré-renderizadas, sem CMS e sem área de login."],
];

export type ServiceId = "automacao" | "desenvolvimento" | "seguranca" | "avaliar";

export const SERVICE_OPTIONS: { id: ServiceId; label: string }[] = [
  { id: "seguranca", label: "Pentest ou segurança Linux" },
  { id: "desenvolvimento", label: "Desenvolvimento seguro de software" },
  { id: "automacao", label: "Automação empresarial e IA" },
  { id: "avaliar", label: "Preciso de ajuda para definir" },
];

export const SOLUTIONS: {
  id: Exclude<ServiceId, "avaliar">;
  code: string;
  title: string;
  tagline: string;
  intro: string;
  items: string[];
  scope: string;
  cta: string;
  more?: { href: string; label: string };
}[] = [
  {
    id: "seguranca",
    code: "SEC",
    title: "Pentest e segurança Linux",
    tagline: "O meu serviço principal.",
    intro: "Testo aplicações web e APIs e avalio e fortaleço servidores Linux, sempre com autorização por escrito, relatório e acompanhamento das correções.",
    items: [
      "Pentest de aplicações web e de APIs REST.",
      "Auditoria de segurança e hardening de servidores Linux e VPS.",
      "Revisão de serviços expostos, Nginx, Apache e containers Docker.",
      "Gestão de vulnerabilidades, remediação e reteste.",
    ],
    scope: "Avaliações somente com autorização e escopo acordado. A proposta define os ambientes, os métodos e os limites da análise.",
    cta: "Conversar sobre segurança",
    more: { href: "/seguranca/", label: "Ver pentest e segurança Linux" },
  },
  {
    id: "desenvolvimento",
    code: "DEV",
    title: "Desenvolvimento seguro",
    tagline: "Seu processo não precisa caber em uma solução pronta.",
    intro: "Desenvolvo sistemas, APIs e portais com autenticação, permissões e segredos tratados desde o início, do planejamento à manutenção.",
    items: [
      "Sistemas web e aplicações de gestão.",
      "APIs REST e integração de sistemas.",
      "Portais internos e dashboards.",
      "Sites institucionais.",
      "Evolução e manutenção de sistemas existentes.",
    ],
    scope: "Documentação, testes, acesso e implantação fazem parte do planejamento de cada entrega.",
    cta: "Conversar sobre um sistema",
  },
  {
    id: "automacao",
    code: "AUTO",
    title: "Automação empresarial e IA",
    tagline: "Mais tempo para o trabalho que exige sua equipe.",
    intro: "Automatizo tarefas repetitivas, conecto sistemas e implemento soluções inteligentes para melhorar processos empresariais, com validações e acompanhamento.",
    items: [
      "Automação de relatórios e processamento de dados.",
      "Integração entre ERP, APIs e sistemas.",
      "Fluxos de aprovação e validação de informações.",
      "Rotinas administrativas, financeiras, de faturamento e de acompanhamento de pedidos, conforme viabilidade técnica.",
      "Assistentes de IA para tarefas empresariais e atendimento automatizado, com limites de uso e revisão humana definidos.",
    ],
    scope: "A viabilidade depende do acesso autorizado aos sistemas, da qualidade dos dados e das regras do processo.",
    cta: "Conversar sobre automação",
  },
];

export const CHALLENGES: [string, string][] = [
  ["“Não sei se minha aplicação está segura.”", "Pentest autorizado, com falhas confirmadas, impacto explicado e correções priorizadas."],
  ["“Ninguém revisou o nosso servidor desde a instalação.”", "Auditoria e hardening Linux, com mudanças documentadas e plano de reversão."],
  ["“Preciso de um sistema que se adapte ao meu negócio.”", "Desenvolvimento sob medida, com segurança prevista desde o desenho."],
  ["“Os sistemas da empresa não se comunicam.”", "Integrações e APIs autenticadas para conectar informações entre as ferramentas."],
  ["“Minha equipe perde horas preenchendo planilhas.”", "Automação de processos e relatórios, com validações e rastreabilidade."],
];

export const PROCESS: { title: string; text: string }[] = [
  { title: "Diagnóstico", text: "Conversamos sobre o desafio, os sistemas envolvidos e o resultado esperado." },
  { title: "Planejamento e proposta", text: "Defino escopo, entregas, cronograma, investimento e responsabilidades para sua aprovação." },
  { title: "Desenvolvimento ou implementação", text: "Executo o trabalho por etapas, com comunicação direta e validações ao longo do projeto." },
  { title: "Testes e entrega", text: "Verifico os critérios acordados e entrego a solução com documentação e orientação de uso." },
  { title: "Suporte e evolução", text: "Quando contratado, acompanho a solução e implemento melhorias conforme as prioridades." },
];

export interface Reference { kind: string; anchor: string; title: string; text: string }

export const RELATED: Reference[] = [
  { kind: "Projeto entregue", anchor: "projeto-ashley", title: "Ashley", text: "Atendimento e vendas no WhatsApp com IA, catálogo online e painel de atendimento para a equipe." },
  { kind: "Atuação profissional", anchor: "projeto-seguranca-plataforma-esportiva", title: "Segurança de plataforma web", text: "Avaliação de segurança autorizada, em andamento, sob acordo de confidencialidade." },
  { kind: "Projeto entregue", anchor: "projeto-instituto-marapara", title: "Instituto Marapara", text: "Presença institucional e organização de conteúdo para uma organização sem fins lucrativos." },
  { kind: "Projeto pessoal", anchor: "projeto-cnpj-analytics", title: "CNPJ Analytics", text: "Integração de fontes de dados e ERP para apoiar a análise de crédito." },
  { kind: "Projeto pessoal", anchor: "projeto-wizard-api", title: "wizard-api", text: "Tratamento de dados de vendas e identificação de inconsistências." },
  { kind: "Projeto pessoal", anchor: "projeto-zenerp", title: "ZenERP", text: "Rotinas de gestão que demonstram desenvolvimento de aplicações de negócio." },
  { kind: "Projeto pessoal", anchor: "projeto-scanner", title: "Web Vulnerability Scanner", text: "Triagem técnica de exposições e vulnerabilidades em aplicações web." },
  { kind: "Projeto pessoal", anchor: "projeto-monitor-rede", title: "Monitor de Rede e Inventário", text: "Visibilidade de dispositivos e eventos para apoiar a gestão de infraestrutura." },
  { kind: "Projeto pessoal", anchor: "projeto-checkmk-pipeline", title: "checkmk-pipeline", text: "Automação de implantação, verificação de saúde e recuperação de ambientes." },
];

export const ENGAGEMENTS: { code: string; title: string; text: string }[] = [
  { code: "projeto", title: "Projeto sob demanda", text: "Desenvolvimento ou implementação com escopo, entregas e orçamento definidos. Para resolver uma necessidade específica." },
  { code: "consultoria", title: "Consultoria técnica", text: "Diagnóstico, análise e recomendações especializadas para orientar decisões e priorizar próximos passos." },
  { code: "continuidade", title: "Contrato recorrente", text: "Manutenção, acompanhamento, melhorias e evolução contínua de soluções. Atividades, disponibilidade e prazos de atendimento acordados em contrato." },
];

/* ==========================================================================
   Página de pentest e segurança Linux (/seguranca/)
   ========================================================================== */

export const SECURITY_METHOD: { title: string; text: string }[] = [
  { title: "Escopo e autorização", text: "Definimos ativos, ambientes, janelas, contatos e limites. Nada começa sem autorização formal assinada." },
  { title: "Levantamento", text: "Mapeio o que está dentro do escopo: aplicações, APIs, servidores, serviços e acessos." },
  { title: "Análise e testes", text: "Pentest guiado por OWASP WSTG, PTES e NIST SP 800-115. Em Linux, revisão da configuração com os CIS Benchmarks como referência. Sem negação de serviço." },
  { title: "Validação e risco", text: "Cada achado é confirmado e classificado por impacto, probabilidade e contexto do negócio." },
  { title: "Relatório", text: "Entrego relatório executivo e técnico com plano de correção priorizado e apresento os resultados." },
  { title: "Remediação e reteste", text: "Acompanho as correções e retesto os itens acordados para confirmar a resolução." },
];

export const SECURITY_REFERENCES = ["OWASP WSTG", "OWASP Top 10", "OWASP API Security Top 10", "PTES", "NIST SP 800-115", "CVSS", "CIS Benchmarks"];

export const SECURITY_DELIVERABLES: { title: string; text: string; audience: string }[] = [
  { title: "Relatório executivo", text: "Visão de risco em linguagem de negócio, com os pontos principais e as prioridades.", audience: "Gestão e diretoria" },
  { title: "Relatório técnico", text: "Cada item com descrição, passos de reprodução, evidências, impacto e recomendação.", audience: "Equipe técnica" },
  { title: "Comparativo antes e depois", text: "Nos trabalhos de Linux, a configuração encontrada, a mudança aplicada e como reverter cada uma.", audience: "Equipe técnica" },
  { title: "Plano de remediação", text: "Ações ordenadas por risco e esforço, para orientar as correções.", audience: "Equipe técnica e gestão" },
  { title: "Apresentação dos resultados", text: "Reunião para explicar os resultados e tirar dúvidas da equipe.", audience: "Envolvidos no projeto" },
  { title: "Relatório de reteste", text: "Status final de cada item depois das correções, quando o reteste é contratado.", audience: "Gestão e equipe técnica" },
];

export const SECURITY_RULES: string[] = [
  "Autorização formal, por escrito, do responsável legal pelos ativos, com escopo, período e limites.",
  "Escopo definido: domínios, endpoints, IPs e ambientes incluídos, e o que está fora do escopo.",
  "Janelas de teste e contatos de emergência acordados, para interromper qualquer atividade se necessário.",
  "Anuência de terceiros quando o ambiente estiver em nuvem, SaaS ou hospedagem gerenciada, conforme a política de cada provedor.",
  "Acordo de confidencialidade e regras de tratamento de dados alinhadas à LGPD.",
];

export const SECURITY_LIMITS: string[] = [
  "Testes sem autorização do responsável pelo ambiente, mesmo quando o pedido vem de alguém da empresa.",
  "Negação de serviço, testes destrutivos ou alteração de dados de produção.",
  "Engenharia social ou phishing sem acordo específico por escrito.",
  "Acesso a dados além do mínimo necessário para comprovar um achado.",
  "Divulgação de contratantes, ambientes, achados ou evidências sem autorização por escrito.",
];

export const SECURITY_RELATED: Reference[] = [
  { kind: "Atuação profissional", anchor: "projeto-seguranca-plataforma-esportiva", title: "Plataforma web esportiva", text: "Avaliação contratada de segurança web sob acordo de confidencialidade." },
  { kind: "Colaboração voluntária", anchor: "projeto-techsigas", title: "TechSIGAS", text: "Colaboração em segurança da informação na UFOPA/EMBRAPII." },
  { kind: "Atuação profissional", anchor: "projeto-plataforma-multitenant", title: "Plataforma multi-tenant — Aeterna", text: "Hardening Linux, isolamento por cliente, auditorias e backup criptografado." },
  { kind: "Projeto entregue", anchor: "projeto-ashley", title: "Ashley", text: "Segurança do código e do servidor de um sistema entregue: HTTPS, acesso só por chave e backup criptografado." },
  { kind: "Projeto pessoal", anchor: "projeto-scanner", title: "Web Vulnerability Scanner", text: "Triagem de headers, XSS refletido, SQL injection e arquivos sensíveis expostos." },
  { kind: "Projeto pessoal", anchor: "projeto-sentinel-noc", title: "SENTINEL NOC", text: "Ingestão autenticada por HMAC, RBAC e auditoria em uma plataforma de incidentes." },
];

export interface QuoteOption { id: string; label: string }
