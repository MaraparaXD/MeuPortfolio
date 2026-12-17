// QA opcional: Playwright e axe-core instalados fora do projeto, via NODE_PATH.
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const path = require("node:path");
const { chromium } = require("playwright");
const AxeBuilder = require("@axe-core/playwright").default;

(async () => {
  const base = process.env.PORTFOLIO_URL || "http://127.0.0.1:8000";
  const browser = await chromium.launch({ channel: process.env.QA_CHANNEL || "chrome", headless: true });
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const artifacts = process.env.QA_ARTIFACTS;
  if (artifacts) await fs.mkdir(artifacts, { recursive: true });

  try {
    const redirect = await context.request.get(`${base}/servicos`, { maxRedirects: 0 });
    assert.equal(redirect.status(), 301);
    // O servidor local usa Location relativo; outros servidores podem retornar uma URL absoluta.
    assert.equal(new URL(redirect.headers().location, base).href, new URL("/servicos/", base).href);
    const paths = [...(await (await context.request.get(base + "/sitemap.xml")).text()).matchAll(/<loc>https:\/\/tiago\.lat([^<]+)<\/loc>/g)].map(match => match[1]);
    assert.equal(paths.length, 17);
    paths.push("/404.html");
    for (const url of paths) {
      for (const width of [320, 375, 768, 961, 1024, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(base + url);
        await page.evaluate(() => document.fonts.ready);
        if (/^\/seguranca\/.+\/$/.test(url)) {
          const slug = url.split("/")[2];
          const ids = { "auditoria-de-seguranca": "auditoria", "remediacao-e-reteste": "reteste", "revisao-de-codigo": "codigo", "hardening-linux": "hardening", "servicos-linux-e-docker": "servicos-linux" };
          assert.equal(await page.locator("#servico").inputValue(), ids[slug] || slug);
          assert.equal(await page.locator("#declaracao-autorizacao").count(), 1);
          assert.equal(new URL(await page.locator('[data-cta="whatsapp"]').first().getAttribute("href")).host, "wa.me");
        }
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${url} overflows at ${width}px`);
        if (width <= 960) {
          const toggle = page.locator(".nav__toggle");
          await toggle.click();
          assert.equal(await toggle.getAttribute("aria-expanded"), "true");
          await page.keyboard.press("Escape");
          assert.equal(await toggle.getAttribute("aria-expanded"), "false");
          assert.equal(await page.evaluate(() => document.activeElement === document.querySelector(".nav__toggle")), true);
          await toggle.click();
          const local = page.locator('#menu a[href^="#"]').last();
          if (await local.count()) await local.click();
          else await toggle.click();
          assert.equal(await toggle.getAttribute("aria-expanded"), "false");
        }
        // Axe é injetado pelo harness de teste; a CSP do site permanece restritiva.
        const accessibility = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
        assert.deepEqual(accessibility.violations.map(v => ({ id: v.id, targets: v.nodes.map(n => n.target) })), [], `${url} accessibility at ${width}px`);
        if (artifacts && [375, 1440].includes(width)) {
          await page.goto(base + url);
          await page.screenshot({ path: path.join(artifacts, `${url === "/" ? "home" : url.replaceAll("/", "")}-${width}.png`), fullPage: true });
          await page.screenshot({ path: path.join(artifacts, `${url === "/" ? "home" : url.replaceAll("/", "")}-${width}-top.png`) });
        }
      }
    }
    await page.goto(base + "/");
    assert.equal(await page.locator(".project").count(), 22);
    // Segurança é o filtro inicial; um link direto para outro projeto mostra a lista completa.
    assert.equal(await page.locator('[data-filter="sec"]').getAttribute("aria-pressed"), "true");
    assert.equal(await page.locator("#projeto-cnpj-analytics").isVisible(), false);
    await page.evaluate(() => { location.hash = "#projeto-cnpj-analytics"; });
    await page.locator("#projeto-cnpj-analytics").waitFor({ state: "visible" });
    assert.equal(await page.locator('[data-filter="all"]').getAttribute("aria-pressed"), "true");
    await page.goto(base + "/blog/");
    await page.goto(base + "/#projeto-zenerp");
    await page.locator("#projeto-zenerp").waitFor({ state: "visible" });
    await page.waitForTimeout(500);
    const landed = await page.locator("#projeto-zenerp").evaluate((el) => el.getBoundingClientRect().top);
    assert(landed >= 0 && landed < 300, `link direto parou em ${landed}px`);
    for (const category of ["sec", "web", "app", "infra", "rd", "all"]) {
      await page.locator(`[data-filter="${category}"]`).click();
      const matching = await page.locator(".project").evaluateAll((cards, cat) => cards.filter(c => cat === "all" || c.dataset.cat.split(" ").includes(cat)).length, category);
      assert.equal(await page.locator(".project:visible").count(), matching);
    }

    // Shell interativo: comandos filtram projetos e respondem no log, sem HTML injetado.
    const shell = page.locator("#shell-input");
    await shell.fill("projetos rd");
    await shell.press("Enter");
    assert.equal(await page.locator('[data-filter="rd"]').getAttribute("aria-pressed"), "true");
    assert.equal(await page.locator(".project:visible").count(), 3);
    await shell.fill("echo <img src=x onerror=alert(1)>");
    await shell.press("Enter");
    assert.equal(await page.locator(".shell__log img").count(), 0);
    assert((await page.locator(".shell__log").textContent()).includes("<img src=x onerror=alert(1)>"));
    await shell.fill("nmap app.local");
    await shell.press("Enter");
    assert.equal(await page.locator('.shell__log a[href="/seguranca/#autorizacao"]').count() > 0, true);
    await shell.fill("projetos all");
    await shell.press("Enter");

    // Página de pentest e segurança Linux: oito serviços, autorização obrigatória no orçamento.
    await page.goto(base + "/seguranca/");
    assert.equal(await page.locator(".svc").count(), 8);
    await page.locator('[data-service="reteste"]').click();
    assert.equal(await page.locator("#servico").inputValue(), "reteste");
    await page.locator('button[value="email"]').click();
    assert.equal(await page.locator("#declaracao-autorizacao").getAttribute("aria-invalid"), "true");
    await page.locator("#nome").fill("Pessoa de Teste");
    await page.locator("#empresa").fill("Empresa de Teste");
    await page.locator("#descricao").fill("Precisamos avaliar a API pública antes do lançamento.");
    await page.locator('button[value="email"]').click();
    assert.equal(await page.locator("#quote-draft").isVisible(), false);
    assert.equal(await page.evaluate(() => document.activeElement.id), "declaracao-autorizacao");
    await page.locator("#declaracao-autorizacao").check();
    await page.locator('button[value="email"]').click();
    assert.equal(await page.locator("#quote-draft").isVisible(), true);
    assert((await page.locator("#draft-message").inputValue()).includes("Reteste") || (await page.locator("#draft-message").inputValue()).includes("reteste"));
    const securityAxe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    assert.deepEqual(securityAxe.violations.map(v => ({ id: v.id, nodes: v.nodes.map(n => [n.target.join(" "), n.any.map(a => a.message).join(" ")]) })), [], "Security draft accessibility");

    await page.goto(base + "/servicos/");
    // O topo da página leva direto ao WhatsApp, com mensagem inicial codificada.
    const heroWhatsapp = new URL(await page.locator('.services-hero [data-cta="whatsapp"]').getAttribute("href"));
    assert.equal(heroWhatsapp.host, "wa.me");
    assert.equal(heroWhatsapp.pathname, "/5592992762711");
    assert(heroWhatsapp.searchParams.get("text").startsWith("Olá, Tiago!"));
    await page.locator('[data-service="seguranca"]').click();
    assert.equal(await page.locator("#servico").inputValue(), "seguranca");
    const sendEmail = page.locator('button[value="email"]');
    const sendWhatsapp = page.locator('button[value="whatsapp"]');
    await sendEmail.click();
    assert.equal(await page.evaluate(() => document.activeElement.id), "nome");
    // Nome, empresa e descrição; o e-mail é opcional.
    assert.equal(await page.locator('[aria-invalid="true"]').count(), 3);
    await page.locator("#nome").fill("Pessoa de Teste");
    await page.locator("#empresa").fill("Empresa de Teste & Revisão");
    await page.locator("#email").fill("invalid");
    await page.locator("#descricao").fill("Quero integrar os relatórios e o sistema de pedidos da empresa.");
    await sendEmail.click();
    assert.equal(await page.evaluate(() => document.activeElement.id), "email");
    await page.locator("#email").fill("teste@example.com");
    await page.locator("#website").fill("bot");
    await sendEmail.click();
    assert.equal(await page.locator("#quote-draft").isVisible(), false);
    await page.locator("#website").fill("");
    // Texto semelhante a HTML continua sendo texto no rascunho e na URI.
    await page.locator("#descricao").fill('Preciso integrar pedidos. <img src=x onerror=alert(1)> &body=malicioso');
    await sendEmail.click();
    assert.equal(await page.locator("#quote-draft").isVisible(), true);
    assert.equal(await page.locator("#open-whatsapp").isVisible(), false);
    const uri = new URL(await page.locator("#open-email").getAttribute("href"));
    assert.equal(uri.protocol, "mailto:");
    assert.equal(uri.pathname, "tiagomaraparaleak475@gmail.com");
    assert.equal(uri.searchParams.getAll("body").length, 1);
    assert(uri.searchParams.get("body").includes("<img src=x onerror=alert(1)>"));
    assert((await page.locator("#draft-help").textContent()).includes("aplicativo de e-mail"));
    assert(!/enviado com sucesso|orçamento enviado/i.test(await page.locator("#orcamento").textContent()));
    assert.equal(await page.locator("#quote-draft img").count(), 0);
    assert.equal(await page.evaluate(() => document.activeElement.id), "draft-title");
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.locator("#copy-message").click();
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    assert.equal(copied.replace(/\r\n/g, "\n"), await page.locator("#draft-message").inputValue());
    // Exercita a alternativa quando clipboard é negado ou indisponível.
    await page.evaluate(() => Object.defineProperty(navigator, "clipboard", { configurable: true, value: undefined }));
    await page.locator("#copy-message").click();
    assert((await page.locator("#copy-status").textContent()).includes("Ctrl+C"));
    assert.equal(await page.evaluate(() => document.activeElement.id), "draft-message");
    await page.locator("#prazo").fill("Próximo trimestre");
    assert.equal(await page.locator("#quote-draft").isVisible(), false);
    assert.equal(await page.locator("#open-email").getAttribute("href"), null);
    await sendWhatsapp.click();
    assert.equal(await page.locator("#quote-draft").isVisible(), false);
    assert((await page.locator("#form-status").textContent()).includes("Aguarde"));
    await page.waitForTimeout(5100);

    // Fluxo do WhatsApp: a nova aba é interceptada, sem tráfego real para wa.me.
    await context.route("https://wa.me/**", (route) => route.fulfill({ status: 200, contentType: "text/plain", body: "wa.me (simulado)" }));
    const popupPromise = context.waitForEvent("page");
    await sendWhatsapp.click();
    const popup = await popupPromise;
    await popup.waitForURL(/^https:\/\/wa\.me\//);
    const wa = new URL(popup.url());
    await popup.close();
    assert.equal(wa.pathname, "/5592992762711");
    assert.deepEqual([...wa.searchParams.keys()], ["text"]);
    const text = wa.searchParams.get("text");
    for (const line of ["Olá, Tiago! Tudo bem?", "Gostaria de solicitar um orçamento para um serviço.", "Empresa: Empresa de Teste & Revisão", "Nome: Pessoa de Teste", "Serviço desejado: Pentest ou segurança Linux", "Prazo desejado: Próximo trimestre", "Aguardo seu retorno!"]) {
      assert(text.includes(line), `WhatsApp sem a linha: ${line}`);
    }
    assert(text.includes("Descrição do projeto: Preciso integrar pedidos. <img src=x onerror=alert(1)> &body=malicioso"));
    assert.equal(await page.locator("#quote-draft").isVisible(), true);
    assert.equal(await page.locator("#open-whatsapp").getAttribute("href"), wa.href);
    assert.equal(await page.locator("#open-email").isVisible(), false);
    assert((await page.locator("#draft-help").textContent()).includes("ainda não foi enviado"));
    assert((await page.locator("#form-status").textContent()).includes("Conclua o envio no WhatsApp"));
    assert.equal(await page.locator("#quote-draft img").count(), 0);

    const accessibility = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    assert.deepEqual(accessibility.violations.map(v => ({ id: v.id, nodes: v.nodes.map(n => ({ target: n.target, summary: n.failureSummary })) })), [], "Draft accessibility");
    if (artifacts) await page.locator("#orcamento").screenshot({ path: path.join(artifacts, "servicos-orcamento.png") });
    const noJs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 375, height: 900 } });
    const fallback = await noJs.newPage();
    for (const url of paths) {
      await fallback.goto(base + url);
      assert.equal(await fallback.locator("#menu").isVisible(), true);
      assert.equal(await fallback.locator(".nav__toggle").isVisible(), false);
    }
    await fallback.goto(base + "/seguranca/pentest-web/");
    await fallback.locator("summary").first().click();
    assert.equal(await fallback.locator("details[open]").count(), 1);
    await fallback.goto(base + "/");
    assert.equal(await fallback.locator(".shell__prompt").isVisible(), false);
    assert.equal(await fallback.locator(".project:visible").count(), 22);
    assert((await fallback.locator(".shell__log").textContent()).includes("report.json"));
    await fallback.goto(base + "/servicos/");
    assert.equal(await fallback.locator("#quote-form").isVisible(), false);
    const noscriptLinks = await fallback.locator("noscript a").evaluateAll((links) => links.map((a) => a.getAttribute("href")));
    assert.deepEqual(noscriptLinks, ["https://wa.me/5592992762711", "mailto:tiagomaraparaleak475@gmail.com?subject=Solicita%C3%A7%C3%A3o%20de%20or%C3%A7amento"]);
    assert(await fallback.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await noJs.close();
    assert.deepEqual(errors, []);
    // Com animação: o shell escreve as linhas sem mudar de altura e o glitch de "falhas" existe.
    const animatedContext = await browser.newContext({ reducedMotion: "no-preference", viewport: { width: 1440, height: 900 } });
    const animated = await animatedContext.newPage();
    animated.on("pageerror", error => errors.push(error.message));
    await animated.goto(base + "/");
    await animated.evaluate(() => document.fonts.ready);
    const terminalHeight = await animated.locator(".shell").evaluate(el => el.getBoundingClientRect().height);
    await animated.waitForTimeout(4600);
    assert.equal(await animated.locator(".t-line").last().evaluate(el => getComputedStyle(el).opacity), "1");
    assert.equal(await animated.locator(".shell").evaluate(el => el.getBoundingClientRect().height), terminalHeight);
    assert((await animated.locator(".shell__log").textContent()).includes("report.json"));
    assert.equal(await animated.locator(".glitch").getAttribute("data-text"), "falhas");
    assert.equal(await animated.locator(".hexrain.is-live").count(), 1);
    assert.equal(await animated.locator("#corte").count(), 0);
    assert.deepEqual(errors, []);
    await animatedContext.close();
    console.log("PASS: 18 pages x 6 widths, accessibility, navigation, filters, interactive shell, security form authorization, contact validation, WhatsApp and mailto encoding, clipboard, fallback, no-JS and animated shell.");
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
