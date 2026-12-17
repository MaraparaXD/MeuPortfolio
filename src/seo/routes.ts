// Fonte única de SEO: rotas, metadados, dados estruturados (JSON-LD) e sitemap.
// A configuração do Vite usa as rotas para as entradas e o rodapé. O SSR monta o documento completo.
import { CONTACT, SITE_URL } from "../data/content.ts";
import { POSTS, postPath } from "../data/blog.ts";
import { SECURITY_SERVICES, securityServicePath } from "../data/security-pages.ts";

export type Kind = "home" | "servicos" | "seguranca" | "servico" | "blog" | "artigo" | "notfound";

export interface Crumb { name: string; path: string }

export interface Route {
  id: string;
  path: string;
  kind: Kind;
  slug?: string;
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  ogType: "website" | "profile" | "article";
  modified: string;
  published?: string;
  crumbs: Crumb[];
  /** false: noindex, fora do sitemap e sem canonical (página 404). */
  index: boolean;
}

export const AUTHOR = "Tiago Marapara Leão";
/** Nome usado em títulos sociais. */
export const BRAND = "Tiago Leão — Consultoria em Pentest e Segurança Linux";
export const SITE_MODIFIED = "2026-12-15";
export const CSP = "default-src 'self'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:; connect-src 'none'; base-uri 'self'; form-action 'none'";

const HOME: Crumb = { name: "Portfólio", path: "/" };
const SECURITY: Crumb = { name: "Pentest e segurança Linux", path: "/seguranca/" };
const BLOG: Crumb = { name: "Blog", path: "/blog/" };

export const ROUTES: Route[] = [
  {
    id: "home",
    path: "/",
    kind: "home",
    title: "Pentest Web, APIs e Segurança Linux | Tiago Leão",
    description: "Pentest de aplicações web e APIs, auditoria e hardening de servidores Linux, gestão de vulnerabilidades e reteste. Atendimento remoto em todo o Brasil.",
    ogTitle: BRAND,
    ogDescription: "Encontro as falhas antes de quem não foi convidado. Pentest de aplicações web e APIs, auditoria e hardening de servidores Linux, com autorização por escrito.",
    ogType: "profile",
    modified: SITE_MODIFIED,
    crumbs: [HOME],
    index: true,
  },
  {
    id: "seguranca",
    path: "/seguranca/",
    kind: "seguranca",
    title: "Consultoria em Pentest e Segurança Linux | Tiago Leão",
    description: "Contrate pentest web e de APIs, auditoria e hardening de servidores Linux. Autorização e escopo por escrito, relatório e reteste. Atendimento em todo o Brasil.",
    ogTitle: "Consultoria em pentest e segurança Linux",
    ogDescription: "Pentest de aplicações web e APIs, auditoria e hardening de servidores, VPS e serviços Linux. Metodologia, entregáveis e regras de autorização claros.",
    ogType: "website",
    modified: SITE_MODIFIED,
    crumbs: [HOME, SECURITY],
    index: true,
  },
  ...SECURITY_SERVICES.map((service): Route => ({
    id: `svc-${service.slug}`,
    path: securityServicePath(service),
    kind: "servico",
    slug: service.slug,
    title: service.metaTitle,
    description: service.metaDescription,
    ogTitle: `${service.title} | Tiago Leão`,
    ogDescription: service.metaDescription,
    ogType: "website",
    modified: service.modified ?? SITE_MODIFIED,
    crumbs: [HOME, SECURITY, { name: service.title, path: securityServicePath(service) }],
    index: true,
  })),
  {
    id: "servicos",
    path: "/servicos/",
    kind: "servicos",
    title: "Desenvolvimento Seguro e Automação | Tiago Leão",
    description: "Sistemas sob medida, APIs, integrações e automação empresarial com segurança desde o código. Serviço complementar à consultoria em pentest e segurança Linux.",
    ogTitle: "Desenvolvimento seguro e automação | Tiago Leão",
    ogDescription: "Sistemas, APIs e automações com segurança desde o código, por quem trabalha com pentest e segurança Linux. Atendimento remoto em todo o Brasil.",
    ogType: "website",
    modified: SITE_MODIFIED,
    crumbs: [HOME, { name: "Desenvolvimento e automação", path: "/servicos/" }],
    index: true,
  },
  {
    id: "blog",
    path: "/blog/",
    kind: "blog",
    title: "Blog de Pentest e Segurança Linux | Tiago Leão",
    description: "Guias sobre contratação de pentest, relatórios, auditoria de servidores Linux, hardening e proteção de VPS. Por Tiago Marapara Leão, de Santarém (PA).",
    ogTitle: "Blog de pentest e segurança Linux | Tiago Leão",
    ogDescription: "Como contratar um pentest, entender o relatório e auditar servidores Linux. Guias para quem decide e para quem implementa.",
    ogType: "website",
    modified: SITE_MODIFIED,
    crumbs: [HOME, BLOG],
    index: true,
  },
  ...POSTS.map((post): Route => ({
    id: `post-${post.slug}`,
    path: postPath(post),
    kind: "artigo",
    slug: post.slug,
    title: post.metaTitle,
    description: post.description,
    ogTitle: post.title,
    ogDescription: post.description,
    ogType: "article",
    modified: post.modified,
    published: post.published,
    crumbs: [HOME, BLOG, { name: post.title, path: postPath(post) }],
    index: true,
  })),
  {
    id: "notfound",
    path: "/404.html",
    kind: "notfound",
    title: "Página não encontrada | Tiago Marapara Leão",
    description: "O endereço acessado não existe. Veja os serviços de pentest e segurança Linux, o portfólio ou o blog.",
    ogTitle: "Página não encontrada",
    ogDescription: "O endereço acessado não existe.",
    ogType: "website",
    modified: SITE_MODIFIED,
    crumbs: [HOME],
    index: false,
  },
];

/** Caminho do HTML estático relativo a dist/. */
export function routeFile(route: Pick<Route, "path">): string {
  if (route.path === "/") return "index.html";
  if (route.path.endsWith(".html")) return route.path.slice(1);
  return `${route.path.slice(1)}index.html`;
}

const url = (path: string) => `${SITE_URL}${path}`;

const escapeAttr = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** JSON seguro dentro de <script>: impede o fechamento prematuro da tag. */
const jsonForScript = (data: unknown) =>
  JSON.stringify(data, null, 2).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");

/* ---------------------------- JSON-LD ---------------------------- */

const PERSON_ID = url("/#tiago");
const SITE_ID = url("/#site");
const BLOG_ID = url("/blog/#blog");

const BUSINESS_ID = url("/#consultoria");

const personRef = { "@type": "Person", "@id": PERSON_ID, name: AUTHOR, url: url("/") };

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: AUTHOR,
  alternateName: "Tiago Leão",
  url: url("/"),
  jobTitle: "Consultor em Pentest e Segurança Linux",
  description: "Consultor independente em pentest de aplicações web e APIs e em segurança de servidores Linux, de Santarém (PA). Engenheiro DevSecOps, com experiência em NOC, desenvolvimento e pesquisa em IA aplicada.",
  address: { "@type": "PostalAddress", addressLocality: "Santarém", addressRegion: "PA", addressCountry: "BR" },
  affiliation: { "@type": "CollegeOrUniversity", name: "Universidade Federal do Oeste do Pará (UFOPA)" },
  knowsAbout: [
    "Pentest de aplicações web", "Pentest de APIs", "Auditoria de segurança Linux", "Hardening de servidores Linux",
    "Segurança de VPS", "Segurança de containers Docker", "Análise de vulnerabilidades", "Segurança da informação",
    "Revisão de código seguro", "DevSecOps",
  ],
  sameAs: [CONTACT.linkedin, CONTACT.github, CONTACT.dockerHub],
};

const website = {
  "@type": "WebSite",
  "@id": SITE_ID,
  url: url("/"),
  name: "Tiago Leão",
  alternateName: [BRAND, AUTHOR, "tiago.lat"],
  inLanguage: "pt-BR",
  publisher: { "@id": PERSON_ID },
};

/** Área de atendimento. */
const AREA_SERVED = [
  { "@type": "City", name: "Santarém", containedInPlace: { "@type": "State", name: "Pará" } },
  { "@type": "State", name: "Pará" },
  { "@type": "Country", name: "Brasil" },
];

const business = {
  "@type": "ProfessionalService",
  "@id": BUSINESS_ID,
  name: BRAND,
  url: url("/"),
  image: url("/og-image.png"),
  description: "Pentest de aplicações web e APIs e segurança de servidores e serviços Linux, com atendimento remoto em todo o Brasil.",
  founder: { "@id": PERSON_ID },
  address: person.address,
  areaServed: AREA_SERVED,
  hasOfferCatalog: {
    "@type": "OfferCatalog", name: "Pentest e segurança Linux",
    itemListElement: SECURITY_SERVICES.filter((service) => service.pillar !== "apoio").map((service) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", "@id": `${url(securityServicePath(service))}#servico`, name: service.title, url: url(securityServicePath(service)) },
    })),
  },
};

function breadcrumb(route: Route) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${url(route.path)}#breadcrumb`,
    itemListElement: route.crumbs.map((crumb, index) => ({
      "@type": "ListItem", position: index + 1, name: crumb.name, item: url(crumb.path),
    })),
  };
}

function webPage(route: Route, type: string, extra: Record<string, unknown> = {}) {
  return {
    "@type": type,
    "@id": `${url(route.path)}#page`,
    url: url(route.path),
    name: route.title,
    description: route.description,
    inLanguage: "pt-BR",
    isPartOf: { "@id": SITE_ID },
    ...(route.crumbs.length > 1 ? { breadcrumb: { "@id": `${url(route.path)}#breadcrumb` } } : {}),
    dateModified: route.modified,
    ...extra,
  };
}

const SERVICOS_OFFERS = [
  { name: "Pentest e segurança Linux", description: "Pentest de aplicações web e APIs, auditoria e hardening de servidores Linux, sempre com autorização formal.", url: url("/seguranca/") },
  { name: "Desenvolvimento seguro de software", description: "Sistemas web, APIs REST, portais internos, dashboards e sites institucionais." },
  { name: "Automação empresarial e IA", description: "Automação de relatórios, integração entre ERP, APIs e sistemas, e assistentes de IA com revisão humana." },
];

function graph(route: Route): Record<string, unknown>[] {
  const page = url(route.path);
  switch (route.kind) {
    case "home":
      return [person, business, website, webPage(route, "ProfilePage", { mainEntity: { "@id": PERSON_ID } })];
    case "servicos":
      return [
        webPage(route, "WebPage", { about: { "@id": `${page}#servicos` } }),
        {
          "@type": "Service", "@id": `${page}#servicos`, name: "Desenvolvimento seguro e automação",
          provider: personRef, areaServed: AREA_SERVED,
          hasOfferCatalog: {
            "@type": "OfferCatalog", name: "Serviços",
            itemListElement: SERVICOS_OFFERS.map((offer) => ({ "@type": "Offer", itemOffered: { "@type": "Service", ...offer } })),
          },
        },
        breadcrumb(route),
      ];
    case "seguranca":
      return [
        webPage(route, "WebPage", { about: { "@id": `${page}#servico` } }),
        {
          "@type": "Service", "@id": `${page}#servico`, name: "Consultoria em pentest e segurança Linux",
          serviceType: "Consultoria em segurança da informação", provider: personRef, areaServed: AREA_SERVED,
          hasOfferCatalog: {
            "@type": "OfferCatalog", name: "Serviços de pentest e segurança Linux",
            itemListElement: SECURITY_SERVICES.map((service) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", "@id": `${url(securityServicePath(service))}#servico`, name: service.title, url: url(securityServicePath(service)) },
            })),
          },
        },
        breadcrumb(route),
      ];
    case "servico": {
      const service = SECURITY_SERVICES.find((item) => item.slug === route.slug)!;
      return [
        webPage(route, "WebPage", { about: { "@id": `${page}#servico` } }),
        {
          "@type": "Service", "@id": `${page}#servico`, name: service.title, serviceType: service.title,
          description: service.metaDescription, url: page, provider: personRef, areaServed: AREA_SERVED,
          audience: { "@type": "BusinessAudience", audienceType: "Empresas" },
          isRelatedTo: { "@id": url("/seguranca/#servico") },
        },
        breadcrumb(route),
      ];
    }
    case "blog":
      return [
        webPage(route, "CollectionPage", { mainEntity: { "@id": BLOG_ID } }),
        {
          "@type": "Blog", "@id": BLOG_ID, name: "Blog de pentest e segurança Linux — Tiago Leão", url: page, inLanguage: "pt-BR",
          author: personRef, publisher: personRef,
          blogPost: POSTS.map((post) => ({ "@id": `${url(postPath(post))}#artigo` })),
        },
        breadcrumb(route),
      ];
    case "artigo": {
      const post = POSTS.find((item) => item.slug === route.slug)!;
      return [
        webPage(route, "WebPage", { mainEntity: { "@id": `${page}#artigo` }, datePublished: post.published }),
        {
          "@type": "BlogPosting", "@id": `${page}#artigo`, headline: post.title, description: post.description,
          datePublished: post.published, dateModified: post.modified,
          author: personRef, publisher: personRef, inLanguage: "pt-BR",
          mainEntityOfPage: { "@id": `${page}#page` }, isPartOf: { "@id": BLOG_ID },
          about: post.services.map((slug) => ({ "@id": `${url(`/seguranca/${slug}/`)}#servico` })),
        },
        breadcrumb(route),
      ];
    }
    case "notfound":
      return [];
  }
}

export function structuredData(route: Route) {
  const nodes = graph(route);
  if (!nodes.length) return null;
  if (route.kind !== "home") nodes.push(website);
  return { "@context": "https://schema.org", "@graph": nodes };
}

/* ------------------------------ <head> ------------------------------ */

export function headHtml(route: Route): string {
  const page = url(route.path);
  const tags = [
    `<title>${escapeAttr(route.title)}</title>`,
    `<meta name="description" content="${escapeAttr(route.description)}">`,
    `<meta name="author" content="${AUTHOR}">`,
    route.index ? `<link rel="canonical" href="${page}">` : `<meta name="robots" content="noindex">`,
    `<meta property="og:site_name" content="Tiago Leão">`,
    `<meta property="og:title" content="${escapeAttr(route.ogTitle)}">`,
    `<meta property="og:description" content="${escapeAttr(route.ogDescription)}">`,
    `<meta property="og:type" content="${route.ogType}">`,
    ...(route.index ? [`<meta property="og:url" content="${page}">`] : []),
    `<meta property="og:locale" content="pt_BR">`,
    `<meta property="og:image" content="${url("/og-image.png?v=pentest-linux")}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="Encontro as falhas antes de quem não foi convidado. Tiago Leão, consultoria em pentest e segurança Linux.">`,
    ...(route.published ? [
      `<meta property="article:published_time" content="${route.published}">`,
      `<meta property="article:modified_time" content="${route.modified}">`,
      `<meta property="article:author" content="${url("/")}">`,
    ] : []),
    `<meta name="twitter:card" content="summary_large_image">`,
  ];
  const data = structuredData(route);
  if (data) tags.push(`<script type="application/ld+json">\n${jsonForScript(data)}\n  </script>`);
  return tags.join("\n  ");
}

export function templateHtml(route: Route, body: string, assets?: string): string {
  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  ${assets ? `<meta http-equiv="Content-Security-Policy" content="${CSP}">` : ""}
  <meta name="referrer" content="strict-origin-when-cross-origin">
  ${headHtml(route)}
  <meta name="theme-color" content="#050807">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <noscript><link rel="stylesheet" href="/nojs.css"></noscript>
  ${assets ?? `<script type="module" src="/src/entries/${route.kind}.tsx"></script>`}
</head>
<body>
  <div id="root" data-page="${route.id}">${body}</div>
</body>
</html>
`;
}

export function sitemapXml(): string {
  const urls = ROUTES.filter((route) => route.index).map((route) =>
    `  <url><loc>${url(route.path)}</loc><lastmod>${route.modified}</lastmod></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}
