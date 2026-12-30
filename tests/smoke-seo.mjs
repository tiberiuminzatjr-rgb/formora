import assert from "node:assert/strict";
const base = process.env.FORMORA_TEST_URL || "http://127.0.0.1:3100";
assert.equal(new URL(base).hostname,"127.0.0.1","Local test only");
const host = "https://www.formora.ro";
const routes = [
  ["","ro",["Software construit","Partener de dezvoltare","Din obiect real"]],
  ["/en","en",["Software built","A development partner","From a real object"]],
  ["/no","nb",["Programvare","Utviklingspartner","Fra fysisk objekt"]],
];
const pages = ["/","/subcontracting","/3d"];
const pathFor=(prefix,page)=>page==="/"?(prefix||"/"):prefix+page;
const absolute=(prefix,page)=>host+(pathFor(prefix,page)==="/"?"":pathFor(prefix,page));
const checks=[];
function tag(html, name, attributes) {
  return [...html.matchAll(new RegExp("<"+name+"\\b[^>]*>","gi"))].some(([t])=>Object.entries(attributes).every(([k,v])=>new RegExp('\\b'+k+'=', 'i').test(t) && t.match(new RegExp('\\b'+k+'="([^"]*)"','i'))?.[1]===v));
}
for (const [prefix,lang,headings] of routes) {
  for (const [i,page] of pages.entries()) {
    const path=pathFor(prefix,page);
    const res=await fetch(base+path,{headers:{"user-agent":"Googlebot","x-formora-language":"ro"}});
    const html=await res.text();
    assert.equal(res.status,200,path);
    assert.ok(tag(html,"html",{lang}),path+" html lang");
    assert.ok(tag(html,"link",{rel:"canonical",href:absolute(prefix,page)}),path+" canonical");
    for (const [p,l] of routes) {
      assert.ok(tag(html,"link",{rel:"alternate",hreflang:l,href:absolute(p,page)}),path+" "+l);
    }
    assert.ok(tag(html,"link",{rel:"alternate",hreflang:"x-default",href:absolute("",page)}),path+" x-default");
    assert.ok(tag(html,"meta",{property:"og:url",content:absolute(prefix,page)}),path+" OG url");
    assert.ok(tag(html,"meta",{property:"og:locale",content:({ro:"ro_RO",en:"en_GB",nb:"nb_NO"})[lang]}),path+" OG locale");
    assert.ok(tag(html,"meta",{property:"og:image",content:host+"/portfolio/formora-desktop.png"}),path+" OG image");
    const h1=html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1];
    assert.ok(h1?.includes(headings[i]),path+" SSR heading: "+h1);
    const ld=html.match(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)?.[1];
    assert.ok(ld,path+" JSON-LD");
    const graph=JSON.parse(ld)["@graph"];
    assert.ok(graph.some(x=>x["@type"]==="Organization"&&x.name==="FORMORA"));
    assert.ok(graph.some(x=>x["@type"]==="WebPage"&&x.inLanguage===lang&&x.url===absolute(prefix,page)));
    assert.ok(graph.some(x=>x["@type"]==="Service"));
    assert.ok(tag(html,"meta",{name:"description"})&&/<title>[^<]+<\/title>/.test(html));
    if(page==="/") {
      const expected={ro:"1.290",en:"€350",nb:"4 200"}[lang];
      assert.ok(html.replace(/\s+/gu," ").includes(expected),path+" SSR pricing");
    }
    const links = [...html.matchAll(/<a\b[^>]*href="([^"]*)"[^>]*>/gi)].map(m=>m[1]);
    if(page==="/") assert.ok(links.includes(pathFor(prefix,"/subcontracting")) && links.includes(pathFor(prefix,"/3d")),path+" localized navigation");
    if(page!=="/") assert.ok(links.includes(pathFor(prefix,"/")),path+" localized home link");
    checks.push(path+" SSR + canonical + hreflang + OG + JSON-LD + navigation");
  }
}
for (const [from,to] of [["/?lang=nb","/no"],["/3d?lang=en&utm_source=test","/en/3d?utm_source=test"],["/subcontracting?lang=ro","/subcontracting"],["/nb/3d","/no/3d"],["/ro","/"],["/no?lang=en","/no"]]) {
  const res=await fetch(base+from,{redirect:"manual"});
  assert.equal(res.status,308,from);
  assert.equal(new URL(res.headers.get("location"),base).pathname+new URL(res.headers.get("location"),base).search,to,from);
  checks.push(from+" redirects");
}
const sitemap=await (await fetch(base+"/sitemap.xml")).text();
assert.equal((sitemap.match(/<url>/g)||[]).length,9);
for(const [prefix] of routes) for(const page of pages) assert.ok(sitemap.includes("<loc>"+absolute(prefix,page)+"</loc>"));
assert.ok(sitemap.includes('hreflang="nb"')&&sitemap.includes('hreflang="x-default"'));
assert.ok(!sitemap.includes("/admin")&&!sitemap.includes("/client")&&!sitemap.includes("/showcase"));
checks.push("Sitemap 9 URLs, alternates, no private/demo URLs");
const robots=await (await fetch(base+"/robots.txt")).text();
assert.ok(robots.includes("Sitemap: "+host+"/sitemap.xml"));
assert.ok(!robots.includes("Disallow: /admin")&&!robots.includes("Disallow: /client"));
checks.push("Robots allows viewing noindex metadata");
for(const path of ["/admin/login","/client/login"]) {
  const res=await fetch(base+path,{headers:{"user-agent":"Googlebot"}});
  assert.equal(res.status,200);
  assert.match(res.headers.get("x-robots-tag")||"",/noindex/);
  const html=await res.text();
  assert.ok(tag(html,"meta",{name:"robots",content:"noindex, nofollow"}),path+" meta noindex");
  checks.push(path+" noindex");
}
for(const slug of ["autoservice","noir","novadent","northbuild"]) {
  const path="/showcase/"+slug,res=await fetch(base+path,{headers:{"user-agent":"Googlebot"}});
  assert.equal(res.status,200);
  const html=await res.text();
  assert.ok(tag(html,"link",{rel:"canonical",href:host+path}));
  assert.ok(tag(html,"meta",{name:"robots",content:"noindex, follow"}));
  checks.push(path+" demo canonical + noindex");
}
const image=await fetch(base+"/portfolio/formora-desktop.png");
assert.equal(image.status,200);assert.match(image.headers.get("content-type")||"",/image\/png/);
checks.push("OG image exists");
for(const check of checks) console.log("PASS",check);
console.log("PASS "+checks.length+" SEO checks");
