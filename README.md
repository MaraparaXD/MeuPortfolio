# tiago.lat

Código do meu site e portfólio, no ar em **[tiago.lat](https://tiago.lat)**.

Sou Tiago Marapara Leão. Trabalho com pentest de aplicações web e APIs e com segurança de servidores Linux. O site reúne serviços, projetos, experiência, currículo e blog.

## Destaques

- Páginas em React geradas como HTML estático no build. O conteúdo aparece mesmo sem JavaScript.
- Terminal interativo no topo da home. Digite `help` para ver os comandos.
- Content Security Policy restritiva, sem scripts inline e sem trackers.
- O formulário de orçamento monta a mensagem no navegador e abre o WhatsApp ou o e-mail. Nada é armazenado no site.
- Metadados, dados estruturados e sitemap gerados a partir de uma fonte única.
- Navegação por teclado e suporte a `prefers-reduced-motion`.

## Tecnologias

React 19, TypeScript, Vite, Motion e CSS próprio. Os testes usam Python, Playwright e axe-core.

## Como rodar

Requer Node 24 e, para os testes, Python 3.13.

```sh
npm ci
npm run dev
```

Build e verificação:

```sh
npm run lint
npm run build
npm test
```

O site pronto fica em `dist/`. Para abrir o build localmente:

```sh
python -m http.server 8129 --bind 127.0.0.1 -d dist
```

Com o servidor no ar e Playwright e `@axe-core/playwright` disponíveis no `NODE_PATH`, `tests/browser.cjs` testa o build no Chrome. Defina `PORTFOLIO_URL=http://127.0.0.1:8129`.

## Estrutura

| Caminho | Função |
| --- | --- |
| `src/data/` | Textos do site, serviços e artigos |
| `src/pages/`, `src/components/` | Páginas e componentes |
| `src/seo/routes.ts` | URLs, metadados, dados estruturados e sitemap |
| `src/entry-server.tsx`, `src/entries/` | Renderização no build e hidratação por página |
| `src/styles/`, `src/lib/motion.ts` | Estilos, fontes e animações |
| `scripts/prerender.mjs` | Geração do HTML estático |
| `scripts/og/`, `resume/` | Fontes da imagem social e do currículo |
| `public/` | Arquivos estáticos |
| `tests/` | Testes do build e do navegador |

## Contato

[LinkedIn](https://www.linkedin.com/in/tiagomaraparaleao/) · [tiago.lat](https://tiago.lat/#contato)
