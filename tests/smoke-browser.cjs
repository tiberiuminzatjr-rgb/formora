const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const base = process.env.FORMORA_TEST_URL || "http://127.0.0.1:3100";
if (new URL(base).hostname !== "127.0.0.1") throw Error("Local test only");
const root = path.resolve(__dirname, ".."),
  assets = path.join(root, "public/portfolio") + "/",
  previews =
    (process.env.FORMORA_PREVIEWS || path.join(root, "test-previews")) + "/";
fs.mkdirSync(previews, { recursive: true });
const checks = [],
  errors = [];
const check = (name, ok, details) => {
  checks.push({ name, ok: !!ok, details });
  console.log(ok ? "PASS" : "FAIL", name, details ?? "");
};
(async () => {
  const bundled =
    process.env.FORMORA_BUNDLED_CHROMIUM === "1"
      ? require("@sparticuz/chromium").default
      : null;
  const browser = await chromium.launch(
    bundled
      ? {
          executablePath: await bundled.executablePath(),
          args: bundled.args,
          headless: true,
        }
      : { headless: true, ...(process.env.FORMORA_CHROMIUM_PATH ? {executablePath:process.env.FORMORA_CHROMIUM_PATH,args:["--no-sandbox"]} : {}) },
  );
  for (const [kind, w, h] of [
    ["desktop", 1440, 1000],
    ["mobile", 390, 844],
  ]) {
    const c = await browser.newContext({ viewport: { width: w, height: h } });
    await c.route("**/*", (r) =>
      r.request().url().startsWith(base) ? r.continue() : r.abort(),
    );
    const p = await c.newPage();
    await p.goto(base + "/client/login", {
      waitUntil: "domcontentloaded",
      timeout: 90000,
    });
    await p.waitForTimeout(1200);
    await p.screenshot({ path: previews + "portal-" + kind + ".png" });
    await c.close();
  }
  for (const [kind, w, h] of [
    ["desktop", 1440, 1000],
    ["mobile", 390, 844],
  ]) {
    const context = await browser.newContext({
      viewport: { width: w, height: h },
      deviceScaleFactor: 1,
    });
    await context.route("**/*", (r) =>
      r.request().url().startsWith(base) ||
      r.request().url().startsWith("data:")
        ? r.continue()
        : r.abort(),
    );
    const page = await context.newPage();
    page.on("pageerror", (e) => errors.push(kind + ": " + e.message));
    const go = async (p) => {
      let response = await page.goto(base + p, {
        waitUntil: "domcontentloaded",
        timeout: 90000,
      });
      await page.waitForTimeout(1000);
      await page
        .locator("h1")
        .first()
        .waitFor({ timeout: 20000 })
        .catch(() => {});
      return response?.status();
    };
    const switchHome = async (label, code, title) => {
      await page
        .getByRole("button", { name: label, exact: true })
        .first()
        .click();
      await page.waitForURL(
        (u) =>
          u.pathname === (code === "nb" ? "/no" : code === "en" ? "/en" : "/") && !u.search && !u.hash,
      );
      await page.waitForFunction(
        (t) => document.querySelector("h1")?.textContent?.includes(t),
        title,
      );
      await page.waitForFunction(() => window.scrollY < 10);
    };
    const fit = () =>
      page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      );
    check(
      kind + " portal login",
      (await go("/client/login")) === 200 &&
        (await page.locator("input[type=password]").count()) === 1,
    );
    await page.screenshot({ path: previews + "portal-" + kind + ".png" });
    check(
      kind + " home",
      (await go("/")) === 200 &&
        (await page
          .locator("h1")
          .innerText()
          .then((x) => x.includes("Software"))),
    );
    for (const img of await page.locator("#projects article img").all()) {
      await img.scrollIntoViewIfNeeded();
      await img.evaluate((i) => i.decode());
    }
    await page.locator("section#projects").scrollIntoViewIfNeeded();
    check(
      kind + " 7 portfolio images",
      await page
        .locator("#projects article img")
        .evaluateAll(
          (imgs) =>
            imgs.length === 7 &&
            imgs.every((i) => i.complete && i.naturalWidth > 0),
        ),
    );
    check(
      kind + " four detailed project cards",
      (await page.locator("#projects article").count()) === 4 &&
        (await page
          .getByRole("heading", { name: "REPYMO", exact: true })
          .count()) === 1,
    );
    check(
      kind + " four main IT services and secondary 3D",
      (await page.locator("#services article").count()) === 4 &&
        (await page.locator("#services aside a[href='/3d']").count()) === 1,
    );
    check(
      kind + " founders",
      (await page
        .getByRole("heading", { name: "Tiberiu Minzat", exact: true })
        .count()) === 1 &&
        (await page
          .getByRole("heading", { name: "Lavinia-Lidia Minzat", exact: true })
          .count()) === 1,
    );
    await page
      .locator("#projects")
      .screenshot({
        path: previews + kind + "-portfolio.png",
        style: "header{position:static!important}",
      });
    await page
      .locator("#services")
      .screenshot({
        path: previews + kind + "-services-ro.png",
        style: "header{position:static!important}",
      });
    await page
      .locator("#about")
      .screenshot({
        path: previews + kind + "-founders.png",
        style: "header{position:static!important}",
      });
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.waitForTimeout(700);
    await page.screenshot({ path: previews + kind + "-home-ro.png" });
    check(kind + " no horizontal overflow", await fit());
    if (kind === "mobile") {
      await page.getByRole("button", { name: "Meniu", exact: true }).click();
      check(
        "mobile navigation opens",
        await page.locator("#commercial-menu").isVisible(),
      );
      await page.getByRole("button", { name: "Meniu", exact: true }).click();
    }
    await page.locator("#services").scrollIntoViewIfNeeded();
    await switchHome("EN", "en", "Software built");
    check(
      kind + " English",
      (await page.locator("h1").innerText()).includes("Software built"),
    );
    await page.locator("#projects").scrollIntoViewIfNeeded();
    await switchHome("NO", "nb", "Programvare");
    check(
      kind + " Norwegian",
      (await page.locator("h1").innerText()).includes("Programvare"),
    );
    await page.screenshot({ path: previews + kind + "-home-no.png" });
    check(
      kind + " NO returns to home",
      new URL(page.url()).pathname === "/no" &&
        (await page.evaluate(() => scrollY < 10)),
    );
    check(kind + " Norwegian no overflow", await fit());
    const agencyStatus = await go("/no/subcontracting");
    await page.waitForFunction(
      () =>
        document
          .querySelector("h1")
          ?.textContent?.includes("Utviklingspartner"),
      {},
      { timeout: 20000 },
    );
    check(
      kind + " subcontracting page",
      agencyStatus === 200 &&
        (await page.locator("h1").innerText()).includes("Utviklingspartner"),
      agencyStatus,
    );
    check(
      kind + " subcontracting preselection",
      (await page
        .getByRole("button", { name: "IT-underleverandør", exact: true })
        .getAttribute("aria-pressed")) === "true",
    );
    await page.screenshot({ path: previews + kind + "-subcontracting-no.png" });
    check(kind + " subcontracting no overflow", await fit());
    await page.locator("#contact form").scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page
      .locator("#contact form")
      .screenshot({ path: previews + kind + "-quote-no.png" });
    await page.locator("#quote-name").fill("Local test");
    await page.locator("#quote-email").fill("test@example.invalid");
    await page.locator("#quote-market").fill("Norway");
    await page.locator("#quote-budget").fill("3000 EUR");
    await page.locator("#quote-timeline").fill("4 weeks");
    await page.locator("#quote-details").fill("Local validation only");
    let payload;
    await page.route(base + "/api/quote", async (r) => {
      payload = r.request().postData();
      await r.fulfill({
        status: 201,
        contentType: "application/json",
        body: JSON.stringify({ success: true, requestId: "local-mock" }),
      });
    });
    await page
      .getByRole("button", { name: "Send forespørsel", exact: true })
      .click();
    await page.getByRole("status").waitFor();
    check(
      kind + " form mocked success + fields",
      payload &&
        [
          "IT Subcontracting",
          "Norway",
          "3000 EUR",
          "4 weeks",
          "local",
          "nb",
        ].every((x) => payload.toLowerCase().includes(x.toLowerCase())),
    );
    await page.unroute(base + "/api/quote");
    await switchHome("RO", "ro", "Software construit");
    check(
      kind + " Romanian restored",
      (await page.locator("h1").innerText()).includes("Software construit"),
    );
    check(
      kind + " 3D route",
      (await go("/3d")) === 200 &&
        (await page
          .getByRole("button", { name: "Scanare 3D", exact: true })
          .count()) === 1,
    );
    if (kind === "mobile") check("3D mobile no overflow", await fit());
    if (kind === "desktop") {
      await switchHome("NO", "nb", "Programvare");
      check(
        "3D language switch returns home",
        new URL(page.url()).pathname === "/no",
      );
      await go("/3d?lang=nb");
      await page.waitForFunction(() =>
        document
          .querySelector("h1")
          ?.textContent?.includes("Fra fysisk objekt"),
      );
      check(
        "3D Norwegian direct URL",
        (await page.locator("h1").innerText()).includes("Fra fysisk objekt"),
      );
      await switchHome("RO", "ro", "Software construit");
      await go("/");
      await page
        .getByRole("link", { name: "Alege pachetul", exact: true })
        .first()
        .click();
      check(
        "price package preselect",
        (await page
          .getByRole("button", { name: "Site web nou", exact: true })
          .getAttribute("aria-pressed")) === "true" &&
          (await page.locator("input[name=package]:checked").count()) === 1,
      );
    }
    if (kind === "desktop") {
      await go("/subcontracting?lang=nb");
      await page.waitForFunction(() =>
        document
          .querySelector("h1")
          ?.textContent?.includes("Utviklingspartner"),
      );
      check(
        "direct Norwegian outreach link works",
        (await page.locator("html").getAttribute("lang")) === "nb",
      );
      await go("/no");
      await page.locator('a[href="/no/subcontracting"]:visible').first().click();
      await page.waitForURL(u=>u.pathname==="/no/subcontracting");
      check("Localized commercial link retains Norwegian",
        (await page.locator("h1").innerText()).includes("Utviklingspartner"));
      await go("/showcase/novadent");
      const returnLink=page.getByRole("link",{name:/Back to FORMORA/i});
      await returnLink.waitFor();
      await page.waitForFunction(()=>document.querySelector('a[href="/no#projects"]')!==null);
      await returnLink.click();
      await page.waitForURL(u=>u.pathname==="/no"&&u.hash==="#projects");
      check("Showcase returns to Norwegian portfolio",
        (await page.locator("h1").innerText()).includes("Programvare"));
      await go("/client");
      check(
        "unauthenticated client redirect",
        page.url().includes("/client/login"),
      );
    }
    await context.close();
  }
  const narrow = await browser.newContext({
    viewport: { width: 320, height: 740 },
  });
  await narrow.route("**/*", (r) =>
    r.request().url().startsWith(base) ? r.continue() : r.abort(),
  );
  const np = await narrow.newPage();
  await np.goto(base + "/subcontracting?lang=nb", {
    waitUntil: "domcontentloaded",
  });
  await np.waitForFunction(() =>
    document.querySelector("h1")?.textContent?.includes("Utviklingspartner"),
  );
  check(
    "320px Norwegian agency no overflow",
    await np.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
  );
  await np.goto(base + "/no", { waitUntil: "domcontentloaded" });
  await np.waitForFunction(() =>
    document.querySelector("h1")?.textContent?.includes("Programvare"),
  );
  await np.evaluate(() => document.fonts.ready);
  await np.waitForFunction(
    () => document.documentElement.scrollWidth <= innerWidth + 1,
    null,
    { timeout: 5000 },
  );
  check(
    "320px homepage no overflow",
    await np.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
  );
  for (const lang of ["ro", "en"]) {
    await np.goto(base + "/?lang=" + lang, { waitUntil: "domcontentloaded" });
    await np.waitForFunction((l) => document.documentElement.lang === l, lang);
    await np.evaluate(() => document.fonts.ready);
    check(
      `320px ${lang} homepage no overflow`,
      await np.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
    );
  }
  for (const slug of ["autoservice", "noir", "novadent", "northbuild"]) {
    const res = await narrow.request.get(base + "/showcase/" + slug);
    check("Existing showcase " + slug, res.status() === 200, res.status());
  }
  await narrow.close();
  check("No JS page errors", errors.length === 0, errors);
  await browser.close();
  fs.writeFileSync(
    previews + "browser-tests.json",
    JSON.stringify({ checks, errors }, null, 2),
  );
  if (checks.some((c) => !c.ok)) process.exitCode = 1;
})().catch((e) => {
  console.error(e);
  fs.writeFileSync(
    previews + "browser-tests.json",
    JSON.stringify({ checks, errors, exception: String(e) }, null, 2),
  );
  process.exit(1);
});
