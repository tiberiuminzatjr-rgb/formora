const { chromium } = require("playwright");
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const base = process.env.FORMORA_TEST_URL || "http://127.0.0.1:3100";
assert.equal(new URL(base).hostname, "127.0.0.1");
const out = process.env.FORMORA_PREVIEWS || path.resolve(__dirname, "../test-previews");
fs.mkdirSync(out, { recursive: true });
const checks = [];
const normalize = (s) => s.replace(/\s+/gu, " ");
(async () => {
  const bundled = process.env.FORMORA_BUNDLED_CHROMIUM === "1" ? require("@sparticuz/chromium").default : null;
  const browser = await chromium.launch(bundled ? { executablePath: await bundled.executablePath(), args: bundled.args, headless: true } : {headless:true,...(process.env.FORMORA_CHROMIUM_PATH ? {executablePath:process.env.FORMORA_CHROMIUM_PATH,args:["--no-sandbox"]} : {})});
  try {
    for (const width of [1440,390,320]) {
      const context = await browser.newContext({viewport:{width,height:844}});
      await context.route("**/*",r=>r.request().url().startsWith(base) || r.request().url().startsWith("data:") ? r.continue() : r.abort());
      const page = await context.newPage();
      for (const lang of width === 1440 ? ["nb","ro","en"] : ["nb"]) {
        await page.goto(base+"/?lang="+lang,{waitUntil:"domcontentloaded"});
        await page.waitForFunction(l=>document.documentElement.lang===l,lang);
        const pricing = page.locator("#pricing");
        const values = {
          nb:["4 200 NOK","9 000 NOK","15 500 NOK","470 NOK","5 400 NOK","1 080 NOK","2 280 NOK"],
          ro:["1.290 lei","2.490 lei","4.490 lei","149 lei","1.490 lei","290 lei","590 lei"],
          en:["€350","€750","€1,290","€39","€450","€90","€190"]
        }[lang];
        await page.waitForFunction(v=>v.every(n=>document.querySelector("#pricing").innerText.replace(/\s+/gu," ").includes(n)),values);
        const text = normalize(await pricing.innerText());
        for (const v of values) assert.ok(text.includes(v),v);
        if(lang==="nb") {
          assert.ok(!text.includes("€"));
          await pricing.getByRole("link",{name:"Velg pakke"}).first().click();
          const form=page.locator("#contact form");
          await form.locator('input[name=package][value=start]').waitFor({state:"attached"});
          assert.equal(await form.locator('input[name=package][value=start]').isChecked(),true);
          assert.ok(normalize(await form.locator("fieldset").innerText()).includes("4 200 NOK"));
          await form.getByRole("button",{name:"Redesign av nettside",exact:true}).click();
          const redesign=normalize(await form.locator("fieldset").innerText());
          for(const v of ["5 400 NOK","8 300 NOK","13 800 NOK"]) assert.ok(redesign.includes(v),v);
          assert.ok(!redesign.includes("€"));
          const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
          assert.equal(overflow,false,"horizontal overflow "+width);
          await pricing.screenshot({path:path.join(out,`pricing-no-${width}.png`),style:"header{position:static!important}"});
        }
        checks.push({width,lang,currency:lang==="nb"?"NOK":lang==="en"?"EUR":"RON",ok:true});
        console.log("PASS",width,lang);
      }
      await context.close();
    }
  } finally {await browser.close();}
  fs.writeFileSync(path.join(out,"pricing-tests.json"),JSON.stringify(checks,null,2));
})().catch(err=>{console.error(err);process.exitCode=1;});
