import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { Home } from "./pages/Home";
import { Security } from "./pages/Security";
import { Services } from "./pages/Services";
import { SecurityService } from "./pages/SecurityService";
import { Blog } from "./pages/Blog";
import { Article } from "./pages/Article";
import { NotFound } from "./pages/NotFound";
import { templateHtml, type Route } from "./seo/routes";

export { ROUTES as routes, routeFile, sitemapXml } from "./seo/routes";

const pages = { home: Home, servicos: Services, seguranca: Security, servico: SecurityService,
  blog: Blog, artigo: Article, notfound: NotFound };

export function render(route: Route, assets?: string) {
  const Page = pages[route.kind];
  const body = renderToString(<StrictMode><Page slug={route.slug ?? ""} /></StrictMode>);
  return templateHtml(route, body, assets);
}
