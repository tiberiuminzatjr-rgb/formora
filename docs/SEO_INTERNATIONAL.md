# FORMORA — SEO internațional (V4)

Actualizare locală pentru arhiva V3, fără deploy și fără modificări ale tarifelor, layout-ului, serviciilor, integrărilor sau bazei de date.

## Rute canonice
| Română | English | Norsk bokmål |
|---|---|---|
| / | /en | /no |
| /subcontracting | /en/subcontracting | /no/subcontracting |
| /3d | /en/3d | /no/3d |

Norvegiana Bokmål folosește codul HTML/SEO `nb`; prefixul URL este `/no`. Prefixele /ro și /nb și parametrii vechi `?lang=ro/en/nb/no` redirecționează 308 la rutele echivalente; restul parametrilor de campanie rămân. Un prefix explicit are prioritate. Limba paginilor publice este determinată de URL, nu de localStorage; portalurile păstrează selectorul și preferința locală. Selectorul comercial continuă să trimită spre homepage, conform comportamentului anterior.

## SEO
- Metadate individuale, canonical, hreflang reciproc ro/en/nb/x-default, Open Graph/Twitter, imagine existentă FORMORA.
- Conținutul tradus este randat pe server, fără JavaScript la citire; HTML are lang corect.
- Sitemap cu 9 adrese și alternate; fără date de actualizare inventate.
- JSON-LD Organization, WebSite, WebPage, Service; fără date juridice, recenzii, cifre, adrese stradale sau acreditări inventate.
- Canonical distinct pentru demonstrațiile showcase. Aceste pagini demonstrative sunt noindex, follow și nu intră în sitemap, pentru a evita indexarea brandurilor demonstrative ca afaceri reale. Nu sunt șterse.
- Portalurile admin/client/auth și checkout: noindex, nofollow prin metadate și/sau X-Robots-Tag. Robots.txt permite citirea semnalului noindex; API este blocat. Noindex nu înlocuiește autentificarea, care nu a fost modificată.
- Host canonical păstrat: https://www.formora.ro. Verifică dacă acesta este hostul final al producției înainte de push.
- Layout-ul comun utilizează headers() pentru limba HTML; publicul este SSR dinamic, sitemap și robots sunt statice. Impactul asupra Core Web Vitals trebuie măsurat pe hosting real.

## Teste locale
Build cu Node și dependențele din lockfile. Sunt necesare variabilele de mediu ale proiectului (Supabase, Stripe, Resend). Pentru test local folosește numai valori dummy, nu chei reale.
- `npm run build`
- Pornește aplicația pe 127.0.0.1:3100 cu Supabase local 127.0.0.1:59999 și fără RESEND_API_KEY pentru smoke API. Nu utiliza credențiale de producție.
- `node tests/smoke-seo.mjs`: validează HTML, 9 adrese, canonical/hreflang, JSON-LD, OG, redirect, sitemap, robots, noindex și prețurile SSR.
- `node tests/smoke-api.mjs`: pornește un fixture local Supabase pentru validarea formularului; nicio scriere în baza reală.
- `node tests/smoke-browser.cjs` și `node tests/smoke-pricing.cjs`: Playwright + Chromium (dependențe locale pentru test, nu producție). Se poate seta FORMORA_CHROMIUM_PATH pentru un browser instalat sau FORMORA_BUNDLED_CHROMIUM=1 pentru @sparticuz/chromium. Testele folosesc exclusiv URL de localhost.

## După aprobarea și publicarea manuală
1. Verifică redirectul domeniului apex → www și toate cele 9 rute.
2. În Google Search Console, confirmă proprietatea și trimite https://www.formora.ro/sitemap.xml.
3. Inspectează URL-urile /no și /no/subcontracting; cere indexare după verificare.
4. Verifică datele structurate și previzualizarea socială; măsoară Core Web Vitals pentru RO, EN, NO.
5. Monitorizează indexarea și traficul organic; SEO nu garantează poziționare.

## Rezultatul verificării acestei versiuni
- Build de producție Next.js 16.3.4 (Turbopack) și TypeScript: PASS.
- SEO: 24/24 verificări PASS, inclusiv 9 rute publice (HTML fără JS).
- Browser: 52/52 verificări PASS, desktop 1440 px, mobil 390 px și 320 px; zero erori JS capturate.
- Prețuri: 5/5 scenarii PASS, RON/EUR/NOK și selecția pachetului.
- API: 20/20 verificări PASS cu Supabase mock local, fără trimitere email.
- ESLint pe fișierele noi de SEO/routing și componentele relevante: PASS.
- Capturi de prețuri comparate cu V3: aceleași dimensiuni și nicio diferență vizuală semnificativă (prag 10/255 pe canal).
- Nu s-au verificat baze de date, facturări, autentificare cu conturi reale, plăți sau email în producție; nu s-a publicat nimic.
