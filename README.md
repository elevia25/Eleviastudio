# Elevia Studio — Website update (November 2026)

A multi-page Next.js website implementing the supplied **Elevia Website design.pdf** while preserving the previous azure-grey, champagne-gold and ivory brand theme and the original logo assets.

## Run locally

Requires Node.js 20.9+ (Node 22 recommended) and pnpm.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3000`. Production: `pnpm build` then `pnpm start`. Use a Node-capable host, not a static-only export, because the enquiry API requires a server.

## Pages

- `/`, `/about`, `/services`, `/work`, `/insights`, `/contact`
- `/[slug]` and `/insights/[slug]` — generated from published content
- `/sitemap.xml`, `/robots.txt`, custom 404
- `/stories` redirects to `/insights`; former design experiment routes redirect to home. Original experimental source is retained under `archive/` (not public routes and excluded from TypeScript checking).

## Brand and content

`app/studio.css` contains the original palette: Azure Grey `#334155`, Deep Azure `#1E293B`, Champagne Gold `#E2C9A5`, Antique Gold `#B8860B`, Warm Ivory `#FAF8F3`, Soft Azure `#CBD5E1`. Accessible darker gold text is used on light backgrounds. The original logos and portfolio images are under `public /`. Sora and DM Sans are loaded via Google Fonts, with system fallback if blocked. The build does not fetch fonts.

### Local content management

Run `pnpm content` and open `http://127.0.0.1:4174`. The browser editor can update the JSON files in `content/`: contact details and testimonials, services, projects and articles. It runs only on the local machine and writes the source files, not a deployed server. Save, review changes, rebuild and deploy. Back up or commit changes before publishing. Page-level marketing copy lives in the page source. To add an image, copy an approved file into `public`, then enter its filename in the relevant image field. Case study supplementary assets use full public paths such as `/example.webp`. Use unique, URL-safe slugs; changing a published slug requires a redirect. The editor is deliberately not a remotely accessible CMS.

### Content review before launch

- Existing portfolio projects: Elevro, KP Wood Craft, Shuruup and Anmol Medicare. Their published content comes from the supplied portfolio; confirm publication permission. Shuruup uses a typographic treatment, not a fabricated project screenshot. Case-study fields with no verified details are omitted. Design intent is distinguished from actual results.
- Aarogyatra Global Care, PTFE Seal Tape and Atelier Dot Dash Line are saved as unpublished project candidates with the PDF descriptions. Add approved visuals, scope, approach and verified results before enabling them.
- Testimonials are hidden until genuine, approved quotes are entered. LinkedIn is omitted until an official profile URL is supplied. Contact details otherwise match the portfolio.
- Three original editorial article drafts based on the PDF's proposed topics are enabled for review in this project; their dates are proposed initial publication dates. Review them, update dates to actual publication, or unpublish before deployment. No client results or statistics were invented.
- No specific advertising platform claim is included without confirmation. Confirm active platforms and update service deliverables if appropriate.

## Enquiry form

Copy `.env.example` to `.env.local` and configure `ENQUIRY_WEBHOOK_URL` and optional `ENQUIRY_WEBHOOK_TOKEN`. Your HTTPS webhook must accept POST JSON and return a 2xx status only after durable acceptance (e.g. email delivery/queue or CRM storage). The API forwards name, business, email, phone, website, industry, selected service slugs, message and receivedAt. All secrets stay server-side. The site validates required inputs, has a honeypot, basic process-local rate limiting and error states. When unconfigured, the form returns an explicit error and users can contact via email/phone. The local limiter is not a distributed spam protection mechanism; configure trusted reverse-proxy IP forwarding, production abuse controls and delivery monitoring. Test successful delivery and error handling before launch.

## SEO and analytics

Each public page has its own title, description, canonical URL and Open Graph metadata. XML sitemap includes published routes; JSON-LD includes Organization, WebSite, Article and BreadcrumbList where appropriate. Verify the domain in `components/studio/data.ts`. Set `GOOGLE_SITE_VERIFICATION` for Search Console and `NEXT_PUBLIC_GA_ID` for optional GA4. Tracking is loaded after visitor opt-in, records page views, CTA clicks and successful enquiries (no submitted form data). Configure consent/privacy requirements for your jurisdiction and verify in GA4. Submit the sitemap in Search Console; perform keyword research and Core Web Vitals testing before launch.

## Validation status

The 19 active TypeScript/TSX files were syntax-transpiled, and a static JSX preview check successfully rendered all six pages, four published projects, three articles and the 404 page; each had exactly one H1 and all referenced local brand images existed. The full Next.js dependency install, type-check, production build, actual React hydration, visual browser QA and live form delivery were not verified in the restricted build environment. Run `pnpm build` and test desktop/mobile and form delivery locally before deploying.
