import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { routes, render, routeFile, sitemapXml } from "../dist-ssr/entry-server.js";

const manifest = JSON.parse(await readFile("dist/.vite/manifest.json", "utf8"));

const fonts = (await readdir("dist/assets")).filter(name =>
  /^(vt323|azeret-mono)-latin-400-normal-.*\.woff2$/.test(name));

function headAssets(kind) {
  const entry = manifest[`src/entries/${kind}.tsx`];
  const css = new Set();
  const imports = new Set();
  function visit(chunk) {
    for (const key of chunk.imports ?? []) {
      if (imports.has(key)) continue;
      imports.add(key);
      visit(manifest[key]);
    }
    for (const file of chunk.css ?? []) css.add(file);
  }
  visit(entry);
  if (!css.size) throw new Error(`CSS ausente em ${kind}`);
  return [
    ...fonts.map(file => `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin>`),
    ...Array.from(css, file => `<link rel="stylesheet" href="/${file}">`),
    ...Array.from(imports, key => `<link rel="modulepreload" href="/${manifest[key].file}">`),
    `<script type="module" src="/${entry.file}"></script>`,
  ].join("\n  ");
}

const files = new Set();
for (const route of routes) {
  const path = routeFile(route);
  if (!/^(?:[a-z0-9-]+\/)*(?:index|404)\.html$/.test(path) || files.has(path)) {
    throw new Error(`Caminho inválido ou duplicado: ${path}`);
  }
  files.add(path);
  const file = join("dist", path);
  const html = render(route, headAssets(route.kind));
  if (/\sstyle="|<style\b/.test(html)) throw new Error(`Estilo inline em ${file}`);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
  console.log("prerender:", route.path);
}
await writeFile("dist/sitemap.xml", sitemapXml());
await rm("dist/.vite", { recursive: true });
await rm("dist-ssr", { recursive: true });
