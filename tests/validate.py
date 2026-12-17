"""Valida o build estatico (dist/) sem dependencias: npm run build && python tests/validate.py."""
from html.parser import HTMLParser
from pathlib import Path
from datetime import date
from urllib.robotparser import RobotFileParser
import json
import re
from urllib.parse import urljoin, urlsplit, unquote
import unittest
import xml.etree.ElementTree as ET

PROJECT = Path(__file__).resolve().parents[1]
ROOT = PROJECT / "dist"
ORIGIN = "https://tiago.lat/"
HOST = "tiago.lat"
SERVICES = ("pentest-web", "pentest-api", "remediacao-e-reteste", "auditoria-de-seguranca",
            "hardening-linux", "servicos-linux-e-docker", "revisao-de-codigo", "devsecops")
POSTS = ("quanto-custa-um-pentest", "quando-contratar-um-pentest", "como-proteger-servidor-vps-linux",
         "como-auditar-servidor-linux", "relatorio-de-pentest")
SERVICE_PAGES = tuple(f"seguranca/{slug}/index.html" for slug in SERVICES)
PAGES = ("index.html", "servicos/index.html", "seguranca/index.html", "blog/index.html",
         *SERVICE_PAGES, *(f"blog/{slug}/index.html" for slug in POSTS))
CATEGORIES = {"sec", "web", "app", "infra", "rd"}


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path = path
        self.nodes = []
        self.ids = []
        self.scripts = []  # (attrs, texto) de cada <script>
        self.articles = {}  # id do <article> -> texto
        self._script = None
        self._article = []
        self.feed(path.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        self.nodes.append((tag, attrs))
        if "id" in attrs:
            self.ids.append(attrs["id"])
        if tag == "script":
            self._script = (attrs, [])
        if tag == "article":
            self._article.append(attrs.get("id"))
            if attrs.get("id"):
                self.articles[attrs["id"]] = ""

    def handle_endtag(self, tag):
        if tag == "script" and self._script:
            self.scripts.append((self._script[0], "".join(self._script[1])))
            self._script = None
        if tag == "article" and self._article:
            self._article.pop()

    def handle_data(self, data):
        if self._script:
            self._script[1].append(data)
        for article in self._article:
            if article:
                self.articles[article] += data


class SiteValidation(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pages = {p.relative_to(ROOT).as_posix(): Page(p) for p in ROOT.rglob("*.html")}

    def test_unique_ids_and_one_main_heading(self):
        for name, page in self.pages.items():
            with self.subTest(page=name):
                self.assertEqual(len(page.ids), len(set(page.ids)))
                self.assertEqual(sum(tag == "h1" for tag, _ in page.nodes), 1)
                self.assertIn(("html", {"lang": "pt-BR"}), page.nodes)

    def test_local_links_assets_and_cross_page_anchors(self):
        for name, page in self.pages.items():
            for tag, attrs in page.nodes:
                href = attrs.get("href") or attrs.get("src")
                if not href:
                    continue
                url = urlsplit(urljoin(ORIGIN + name, href))
                if url.scheme not in ("http", "https") or url.netloc != HOST:
                    continue
                path = ROOT / unquote(url.path).lstrip("/")
                if path.is_dir():
                    path /= "index.html"
                with self.subTest(page=name, link=href):
                    self.assertTrue(path.is_file(), f"Missing target: {path}")
                    if url.fragment:
                        target = self.pages[path.relative_to(ROOT).as_posix()]
                        self.assertIn(unquote(url.fragment), target.ids)

    def test_existing_portfolio_and_project_filters_are_preserved(self):
        home = self.pages["index.html"]
        for identifier in ("topo", "servicos", "metodologia", "sobre", "habilidades", "projetos", "experiencia", "formacao", "contato"):
            self.assertIn(identifier, home.ids)
        cards = [attrs for tag, attrs in home.nodes if "project" in attrs.get("class", "").split()]
        self.assertEqual(len(cards), 22)
        for attrs in cards:
            self.assertTrue(set(attrs["data-cat"].split()) <= CATEGORIES)
        # Cada categoria tem ao menos um projeto e um botão de filtro com a contagem certa.
        for category in CATEGORIES:
            with self.subTest(category=category):
                matching = sum(category in attrs["data-cat"].split() for attrs in cards)
                self.assertGreater(matching, 0)
                self.assertTrue(any(tag == "button" and attrs.get("data-filter") == category for tag, attrs in home.nodes))
        for identifier in ("projeto-seguranca-plataforma-esportiva", "projeto-techsigas", "projeto-bov-ia"):
            self.assertIn(identifier, home.ids)
        self.assertTrue((ROOT / "curriculo.pdf").read_bytes().startswith(b"%PDF-"))

    def test_two_commercial_pillars(self):
        home = self.pages["index.html"]
        pillars = [a for tag, a in home.nodes if tag == "article" and a.get("class") == "pillar"]
        self.assertEqual(len(pillars), 2)
        links = {a.get("href") for tag, a in home.nodes if tag == "a"}
        for slug in ("pentest-web", "pentest-api", "remediacao-e-reteste", "auditoria-de-seguranca", "hardening-linux", "servicos-linux-e-docker"):
            self.assertIn(f"/seguranca/{slug}/", links)
        self.assertIn("seguranca-do-site", home.ids)
        # WhatsApp e orçamento na home, e ordem dos projetos.
        self.assertTrue(any(tag == "a" and a.get("data-cta") == "whatsapp" and a["href"].startswith("https://wa.me/") for tag, a in home.nodes))
        self.assertIn("/seguranca/#orcamento", links)
        ids = [a.get("id") for tag, a in home.nodes if tag == "article" and "project" in a.get("class", "").split()]
        self.assertEqual(ids[:3], ["projeto-seguranca-plataforma-esportiva", "projeto-techsigas", "projeto-plataforma-multitenant"])
        for identifier in ("pentest", "linux", "apoio", "relatorio-demonstrativo"):
            self.assertIn(identifier, self.pages["seguranca/index.html"].ids)
        # Filtro inicial: segurança. Os demais projetos continuam no HTML.
        cards = [a for _, a in home.nodes if "project" in a.get("class", "").split()]
        for attrs in cards:
            self.assertEqual("hidden" in attrs, "sec" not in attrs["data-cat"].split())

    def test_public_text_rules(self):
        security = (ROOT / "seguranca/index.html").read_text(encoding="utf-8")
        self.assertIn("nenhum teste foi executado", security)
        home = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertIn("demonstração ilustrativa", home)
        # Nenhum endereço IP nas páginas de serviço.
        for name in ("index.html", "seguranca/index.html", "servicos/index.html", *SERVICE_PAGES):
            html = (ROOT / name).read_text(encoding="utf-8")
            ips = set(re.findall(r"\b\d{1,3}(?:\.\d{1,3}){3}\b", html)) - {"127.0.0.1", "0.0.0.0"}
            self.assertFalse(ips, name)

    def test_security_page_sections(self):
        page = self.pages["seguranca/index.html"]
        for identifier in ("topo", "servicos-seguranca", "metodologia", "entregaveis", "autorizacao", "atuacao", "orcamento", "quote-form"):
            self.assertIn(identifier, page.ids)
        services = [attrs for tag, attrs in page.nodes if tag == "article" and "svc" in attrs.get("class", "").split()]
        self.assertEqual(len(services), len(SERVICES))
        self.assertTrue(any(tag == "input" and attrs.get("type") == "checkbox" and attrs.get("id") == "declaracao-autorizacao" for tag, attrs in page.nodes))

    def test_metadata_and_sitemap(self):
        expected_urls = {name: ORIGIN + name.removesuffix("index.html") for name in PAGES}
        for name, expected in expected_urls.items():
            page = self.pages[name]
            nodes = page.nodes
            with self.subTest(page=name):
                self.assertIn(("link", {"rel": "canonical", "href": expected}), nodes)
                meta = {attrs.get("property") or attrs.get("name"): attrs.get("content") for tag, attrs in nodes if tag == "meta"}
                self.assertEqual(meta["og:url"], expected)
                self.assertTrue(meta["description"])
                self.assertTrue(meta["og:title"] and meta["og:description"])
                self.assertEqual(meta["twitter:card"], "summary_large_image")
                image = urlsplit(meta["og:image"])
                self.assertEqual(image.netloc, HOST)
                self.assertTrue((ROOT / image.path.lstrip("/")).read_bytes().startswith(b"\x89PNG"))
                # Dados estruturados: JSON válido, schema.org, URLs no domínio do site.
                blocks = [json.loads(text) for attrs, text in page.scripts if attrs.get("type") == "application/ld+json"]
                self.assertEqual(len(blocks), 1)
                self.assertEqual(blocks[0]["@context"], "https://schema.org")
                for value in re.findall(r'"(https?://[^"]+)"', json.dumps(blocks[0])):
                    host = urlsplit(value).netloc
                    self.assertIn(host, {HOST, "schema.org", "www.linkedin.com", "github.com", "hub.docker.com"})
        xml = ET.parse(ROOT / "sitemap.xml")
        urls = {node.text for node in xml.findall(".//{http://www.sitemaps.org/schemas/sitemap/0.9}loc")}
        self.assertEqual(urls, set(expected_urls.values()))
        self.assertIn("Sitemap: " + ORIGIN + "sitemap.xml", (ROOT / "robots.txt").read_text())
        self.assertIn("Canonical: " + ORIGIN + ".well-known/security.txt", (ROOT / ".well-known/security.txt").read_text())

    def test_inventory_and_crawlability(self):
        self.assertEqual(set(self.pages), {*PAGES, "404.html"})
        missing = self.pages["404.html"].nodes
        self.assertIn(("meta", {"name": "robots", "content": "noindex"}), missing)
        self.assertFalse(any(attrs.get("rel") == "canonical" for _, attrs in missing))
        robots = RobotFileParser()
        robots.parse((ROOT / "robots.txt").read_text().splitlines())
        self.assertEqual(robots.site_maps(), [ORIGIN + "sitemap.xml"])
        sitemap = ET.parse(ROOT / "sitemap.xml")
        self.assertEqual(len(sitemap.getroot()), len(PAGES))
        titles, descriptions = set(), set()
        for name in PAGES:
            page = self.pages[name]
            url = ORIGIN + name.removesuffix("index.html")
            self.assertTrue(robots.can_fetch("Googlebot", url))
            self.assertEqual(sum(attrs.get("rel") == "canonical" for _, attrs in page.nodes), 1)
            self.assertFalse(any(attrs.get("name") in ("robots", "googlebot") and "noindex" in attrs.get("content", "") for _, attrs in page.nodes))
            titles.add(re.search(r"<title>(.*?)</title>", page.path.read_text(encoding="utf-8"))[1])
            descriptions.add(next(a["content"] for _, a in page.nodes if a.get("name") == "description"))
            self.assertEqual(sum(tag == "main" for tag, _ in page.nodes), 1)
            levels = [int(tag[1]) for tag, _ in page.nodes if re.fullmatch("h[1-6]", tag)]
            self.assertEqual(levels[0], 1)
            self.assertTrue(all(y <= x + 1 for x, y in zip(levels, levels[1:])), name)
        self.assertEqual(len(titles), len(PAGES))
        self.assertEqual(len(descriptions), len(PAGES))
        for item in sitemap.getroot():
            date.fromisoformat(item.findtext("{*}lastmod"))
        for removed in ("legacy", "script.js", "styles.css", "contact.js", ".vite", "src", "deploy"):
            self.assertFalse((ROOT / removed).exists(), removed)

    def test_graph_relations(self):
        for name in PAGES:
            page = self.pages[name]
            canonical = ORIGIN + name.removesuffix("index.html")
            graph = next(json.loads(text)["@graph"] for a, text in page.scripts if a.get("type") == "application/ld+json")
            nodes = {node["@type"]: node for node in graph}
            self.assertEqual(len(nodes), len(graph))
            self.assertEqual(nodes["WebSite"]["url"], ORIGIN)
            if name == "index.html":
                self.assertEqual(nodes["ProfilePage"]["mainEntity"]["@id"], nodes["Person"]["@id"])
                continue
            crumbs = nodes["BreadcrumbList"]["itemListElement"]
            self.assertEqual(crumbs[-1]["item"], canonical)
            self.assertEqual([c["position"] for c in crumbs], list(range(1, len(crumbs)+1)))
            if name == "blog/index.html":
                self.assertEqual(len(nodes["Blog"]["blogPost"]), len(POSTS))
            elif name.startswith("blog/"):
                post = nodes["BlogPosting"]
                self.assertEqual(post["author"]["@id"], ORIGIN + "#tiago")
                self.assertEqual(post["mainEntityOfPage"]["@id"], canonical + "#page")
                self.assertLessEqual(date.fromisoformat(post["datePublished"]), date.fromisoformat(post["dateModified"]))
                self.assertTrue(any(tag == "time" and a["datetime"] == post["datePublished"] for tag, a in page.nodes))
            else:
                self.assertEqual(nodes["Service"]["provider"]["@id"], ORIGIN + "#tiago")
                if name in SERVICE_PAGES:
                    self.assertEqual(nodes["Service"]["url"], canonical)
                    self.assertTrue({"faq", "escopo", "metodologia", "orcamento", "declaracao-autorizacao"} <= set(page.ids))

    def test_static_contact_and_accessible_field_labels(self):
        for name in ("servicos/index.html", "seguranca/index.html", *SERVICE_PAGES):
            page = self.pages[name]
            labels = {attrs.get("for") for tag, attrs in page.nodes if tag == "label"}
            controls = [(tag, attrs) for tag, attrs in page.nodes if tag in ("input", "select", "textarea")]
            form = next(attrs for tag, attrs in page.nodes if tag == "form")
            with self.subTest(page=name):
                self.assertIn("hidden", form)
                self.assertNotIn("action", form)
                for tag, attrs in controls:
                    self.assertIn(attrs["id"], labels)
                    if attrs["id"] == "website":
                        self.assertEqual(attrs["tabindex"], "-1")
                    elif attrs["id"] != "draft-message":
                        for identifier in attrs.get("aria-describedby", "").split():
                            self.assertIn(identifier, page.ids)
                        if tag != "select" and attrs.get("type") != "checkbox":
                            self.assertIn("maxlength", attrs)

    def test_csp_and_external_link_safety(self):
        for name in self.pages:
            page = self.pages[name]
            csp = next(attrs["content"] for tag, attrs in page.nodes if tag == "meta" and attrs.get("http-equiv") == "Content-Security-Policy")
            self.assertIn("script-src 'self'", csp)
            self.assertIn("connect-src 'none'", csp)
            self.assertIn("form-action 'none'", csp)
            self.assertNotIn("'unsafe-inline'", csp)
            for tag, attrs in page.nodes:
                # Scripts só de arquivo; o único bloco inline permitido é JSON-LD, que o navegador não executa.
                if tag == "script" and attrs.get("type") != "application/ld+json":
                    self.assertIn("src", attrs)
                if tag == "a" and attrs.get("target") == "_blank":
                    self.assertTrue({"noopener", "noreferrer"} <= set(attrs.get("rel", "").split()))
        # Codigo-fonte React/TypeScript: sem HTML cru, sem persistencia local, sem estilos inline no HTML final.
        for path in (PROJECT / "src").rglob("*.ts*"):
            code = path.read_text(encoding="utf-8")
            self.assertNotIn("innerHTML", code, path)
            self.assertNotIn("dangerouslySetInnerHTML", code, path)
            # Uso da API (não o nome da tecnologia citado num cartão de projeto).
            self.assertNotRegex(code, r"\blocalStorage\s*[.\[]", path)
        for name in self.pages:
            html = (ROOT / name).read_text(encoding="utf-8")
            self.assertNotRegex(html, r"\sstyle=\"", name)
            self.assertNotIn("<style", html, name)


if __name__ == "__main__":
    unittest.main(verbosity=2)
