# Counseling & Coaching Website

A fast, modern, **SEO- and AI-search-optimized** marketing site for a private
counseling practice, built with **Next.js 15 (App Router)**, **TypeScript**, and
**Tailwind CSS v4**. Designed to deploy to **Vercel** in one click.

Built around five niche specialties so the practice stands out and ranks:

- **Men's Counseling & Men's Work**
- **Religious Trauma Therapy & Faith Deconstruction Support**
- **Couples Counseling**
- **Business Partner Conflict / Co-Founder Mediation**
- **Assertiveness Training**

---

## 1. Make it yours (start here)

Almost everything you need to change lives in a single file:

```
lib/site.ts
```

Open it and edit the fields marked `// EDIT` — your **name**, **credentials**,
**city/state**, **phone**, **email**, **booking link**, **fees**, and **domain**.
The rest of the site (page copy, SEO metadata, structured data, sitemap,
`llms.txt`) updates automatically from that config.

**To edit the wording of a specialty** (who it's for, signs, approach,
outcomes, FAQs), edit the `services` array in the same file.

**Add your photo:** drop a headshot at `public/therapist.jpg`, then swap the
placeholder portrait blocks on the home page (`app/page.tsx`) and about page
(`app/about/page.tsx`) for a Next.js `<Image>`.

> The site ships with realistic placeholder identity ("Bedrock Counseling /
> Jordan Rivers, LPC") so it looks finished while you customize it.

---

## 2. Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Build for production:

```bash
npm run build && npm run start
```

---

## 3. Deploy to Vercel

1. Push this repo to GitHub (already set up).
2. Go to [vercel.com/new](https://vercel.com/new) and **Import** the repo.
3. Framework preset: **Next.js** (auto-detected). No build settings to change.
4. Click **Deploy**.
5. Add your custom domain in **Project → Settings → Domains**, then set
   `url` in `lib/site.ts` to that domain and redeploy so canonical URLs,
   the sitemap, and structured data all point to the right place.

The contact form works immediately via a mailto fallback. To receive
submissions directly in your inbox, see **Contact form** below.

---

## 4. What makes it SEO + AI-search optimized

**Traditional SEO (Google, Bing)**
- Per-page `<title>`, meta descriptions, canonical URLs, and OpenGraph/Twitter
  cards via Next.js Metadata API.
- A dynamically generated 1200×630 social share image (`/opengraph-image`).
- `sitemap.xml` and `robots.txt` generated from your content.
- Semantic HTML, accessible headings, fast static pages, and image-free
  first paint for strong Core Web Vitals.
- Location-aware titles (e.g. "…in Austin, TX") for local search.

**Rich results / structured data (JSON-LD)**
- `Person` + `ProfessionalService`/`MedicalBusiness` (the anchor entity for
  Google's Knowledge Graph).
- `Service` for each specialty, `FAQPage` for every FAQ, and `BreadcrumbList`
  for navigation. These are what power Google's FAQ rich results and feed
  AI answer engines.

**AI search / answer engines (ChatGPT, Claude, Perplexity, AI Overviews)**
- **`/llms.txt`** — a clean, quotable Markdown brief of the practice,
  specialties, and FAQs (see [llmstxt.org](https://llmstxt.org)), kept in sync
  with `lib/site.ts`.
- AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended) are
  explicitly **allowed** in `robots.txt`.
- Each specialty page opens with a direct, extractable **"Who it's for"**
  sentence that answer engines can lift verbatim.
- Question-style headings and conversational FAQ copy that match how people
  ask AI assistants for a therapist.

**Findability / unique identifiers**
- Distinct niche pages and keywords ("men's work", "religious trauma therapy",
  "faith deconstruction", "co-founder conflict", "assertiveness training")
  that help the practice stand out instead of blending into generic
  "counseling near me" results.

---

## 5. Contact form

Out of the box the form opens the visitor's email client (zero setup). To
collect submissions to your inbox instead:

1. Create a free endpoint at [Formspree](https://formspree.io) or
   [Web3Forms](https://web3forms.com).
2. In Vercel, add an environment variable `NEXT_PUBLIC_FORM_ENDPOINT` with the
   URL (see `.env.example`).
3. Redeploy.

---

## 6. Post-launch checklist

- [ ] Set your real `url` (domain) in `lib/site.ts`.
- [ ] Add your headshot and swap the placeholder portraits.
- [ ] Verify the site in [Google Search Console](https://search.google.com/search-console)
      and submit `https://yourdomain.com/sitemap.xml`.
- [ ] Create/claim a Google Business Profile and a Psychology Today listing;
      link them in `site.socials` so they appear in your structured data.
- [ ] Review `app/privacy/page.tsx` with a professional for your jurisdiction.
- [ ] Confirm crisis resources (988) are accurate for your region.

---

## Project structure

```
app/
  layout.tsx            Root layout, fonts, global JSON-LD, metadata
  page.tsx              Home
  about/ approach/ faq/ contact/ privacy/
  services/             Services index
  services/[slug]/      One page per specialty (SSG)
  opengraph-image.tsx   Dynamic social share image
  sitemap.ts robots.ts manifest.ts
  llms.txt/route.ts     AI-search brief
components/              Header, Footer, UI, icons, contact form, JSON-LD
lib/
  site.ts               ★ Your content + config (edit this)
  seo.ts                Metadata + structured-data helpers
```

---

_This site is a marketing template and is not itself clinical, legal, or
compliance advice. Review copy, privacy policy, and crisis resources for your
own practice and jurisdiction before publishing._
