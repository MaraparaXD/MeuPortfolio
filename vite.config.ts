import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { ROUTES } from "./src/seo/routes.ts";

// O rodapé precisa só dos links. Evita enviar todos os artigos e serviços à home.
const links = (kind: "artigo" | "servico") => ROUTES.filter(r => r.kind === kind)
  .map(r => ({ href: r.path, title: r.crumbs.at(-1)!.name }));

export default defineConfig({
  appType: "mpa",
  define: {
    __SITE_LINKS__: JSON.stringify({ services: links("servico"), posts: links("artigo") }),
  },
  plugins: [react(), {
    name: "portfolio-pages",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = req.url?.split("?")[0] ?? "";
        if (path === "/sitemap.xml") {
          const { sitemapXml } = await server.ssrLoadModule("/src/seo/routes.ts");
          res.setHeader("Content-Type", "application/xml");
          res.end(sitemapXml());
          return;
        }
        if (!req.headers.accept?.includes("text/html")) return next();
        try {
          const { render, routes } = await server.ssrLoadModule("/src/entry-server.tsx");
          const clean = path.replace(/\/index\.html$/, "/");
          const route = routes.find((r: typeof ROUTES[number]) => r.path === clean || r.path === clean + "/");
          const html = render(route ?? routes.find((r: typeof ROUTES[number]) => !r.index));
          res.statusCode = route?.index ? 200 : 404;
          res.setHeader("Content-Type", "text/html; charset=utf-8");
          res.end(await server.transformIndexHtml(path, html));
        } catch (err) { next(err); }
      });
    },
  }],
  build: {
    manifest: true,
    rollupOptions: {
      input: Object.fromEntries(ROUTES.map(({ kind }) => [kind, "src/entries/" + kind + ".tsx"])),
    },
  },
});
