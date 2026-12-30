# FORMORA — commercial redesign (review candidate)

## Base and deployment status
Source: https://github.com/tiberiuminzatjr-rgb/formora
Base revision: `57321ef4a2e6e30d1595bdfc874789d1710364f3` (the supplied ZIP matched remote HEAD on 30 December 2026).
No remote branch, production deployment, database, payments or production files have been modified.
The source is ready for review, not production release approval.

## What changed
- Repositioned public homepage around custom software, web/e-commerce, integration/automation, IT subcontracting and 3D.
- Screenshots on the home/portfolio are actual captures, not generated visuals.
- Added `/subcontracting` with capabilities, an explicitly paid pilot workflow, and a preselected quote form.
- Public marketing homepage, subcontracting, pricing, quote form and 3D page support Romanian, English and Norwegian Bokmål. The existing private portal and standalone showcase demos retain their original language implementation (Romanian/English for the portal). A direct Norwegian outreach URL is `/subcontracting?lang=nb`. The current translation mechanism is client-side, not separately indexed locale pages.
- Form includes four new software services and optional market/country, budget, target timeline and existing website. Existing package selection, attachments, admin requests, client login/account pages and legacy API routes remain in the project.
- New optional fields are added to the existing `project_details` text on the server and in admin notification content. Service labels are exposed in admin translation. No database migration was made.
- Server validates services, email, origin, website protocol, field and attachment sizes; additional malware scanning/rate limiting is not included.
- Existing quote packages retain their original prices. Norway uses existing EUR pricing; users can specify NOK in the custom quote.
- The original Geist typefaces are bundled locally (OFL license in app/fonts) to avoid build-time Google Fonts dependency.
- Removed unsupported commercial performance claims from visible pricing copy (no conversion, clients, sales, or revenue figures are asserted).

## Screenshot sources
- Măiestru: screenshots from the actual application running locally from user-provided maiestru-main ZIP; no production DB or fabricated client records. The UI was tested; not all backend operations were validated.
- AUVRELAN: screenshots from https://auvrelanofficial.com on 30 December 2026, 1440x1000 and 390x844. Optional cookies declined using public storefront controls. No store settings, orders or payment data were accessed or altered.
- FORMORA: screenshots of actual local sign-in page (desktop and mobile). No customer information or fabricated client dashboard. The source account/project management routes remain.

## Run locally
Use Node.js compatible with Next.js 16 and the existing dependencies.
```bash
npm ci
npm run dev
```
For a safe preview configure only a local/nonproduction Supabase endpoint. The original code requires Supabase public URL/anon key, server service role key, and Stripe/Resend configuration for the associated services. Do not copy production credentials into a test archive. In production, rebuild using the existing deployment platform's approved environment variables; never deploy the local test build.

## Reproducible tests
Build: `npm run build -- --webpack` from source; use placeholders with a loopback Supabase URL for local verification. See tests/smoke-api.mjs and tests/smoke-browser.cjs.
For smoke tests start the app at http://127.0.0.1:3100 with NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:59999, dummy NEXT_PUBLIC_SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY, and no RESEND_API_KEY while submitting. Set other required build credentials to local dummy strings only.
- `node tests/smoke-api.mjs`: starts a fixture HTTP server on loopback port 59999. It intercepts database/storage writes, checks the nine services, new text fields, legacy package compatibility and rejected requests. It must not be run with a production Supabase URL or real email credentials.
- `node tests/smoke-browser.cjs`: requires Playwright and installed Chromium (install in a separate test environment, or use NODE_PATH). It verifies responsive layouts, localization, navigation, images, preselected service/packages and a mocked form submission. Optional FORMORA_BUNDLED_CHROMIUM=1 uses installed @sparticuz/chromium. The browser test blocks external network requests.
- Browser and API JSON reports and final preview images are delivered separately.

## Before publishing
1. Review the revised copy, pricing and images.
2. Confirm staging database `project_requests.service` supports the new service values (no schema/migrations in supplied source). If there is a restrictive CHECK/enum, update it only in a staging environment and review a migration. Check RLS and storage policies.
3. Validate a real request and email delivery with staging credentials; validate client/admin access, quote lifecycle, file access, and checkout in test mode. No live Stripe, Supabase or Resend credentials were used.
4. Production release only after explicit user approval; do not merge to main or deploy automatically.

## Revision 2 — team, capabilities and portfolio
- Restored the founder's original professional biography and portrait, including studies at University of Agder and industrial automation experience at Jæder Espeland.
- Added Lavinia-Lidia Minzat, with her final-year Business Informatics background and mobile development skills. Co-founder is the proposed public role; it should be confirmed before release. Initials are used until she supplies an approved portrait.
- Promoted four core software disciplines into a balanced, responsive capability grid, and separated 3D scanning/printing as complementary services.
- Added REPYMO using its existing original app icon from the user's project archive; the icon is explicitly labelled as visual identity, not an app screenshot. Features are based on the previous REPYMO project work; no current app-store availability or sales claims.
- The four own projects have detail lists, technology stacks, and accurate validation notes. Original portfolio captures and demo links remain.
- The public RO/EN/NO selector navigates to the HOME route with the selected language and scroll at the top, even when pressed on another public page. This is intentionally a full navigation to avoid stale language/content and scroll position. Private portal RO/EN switching still stays on the current portal page.
- Existing direct localized URLs (such as /subcontracting?lang=nb and /3d?lang=nb) remain supported.
- All changes are local; no deployment or production database modifications.

## Revision 3 — Norwegian market pricing
- Norwegian (`nb`, selector NO) uses explicit NOK prices, including website packages, redesign options, maintenance, extras and package labels within the enquiry form. Romanian RON and English EUR values are unchanged.
- Proposed commercial prices (not a live foreign-exchange conversion): Start NOK 4,200; Business NOK 9,000; online store NOK 15,500; maintenance NOK 470/month. All amounts are editable in `lib/pricing.ts`; confirm them before deployment.
- Budget placeholder is in NOK. Quote submission continues to use the established package IDs; no production payment or billing system changes.
- REPYMO original icon remains until authentic interface files can be recovered; the two available earlier screen recordings show FORMORA, not REPYMO, and the available REPYMO translation archive is not the complete runnable app. No simulated screenshot was added.
- Lavinia keeps her initials until an approved photograph is available.
