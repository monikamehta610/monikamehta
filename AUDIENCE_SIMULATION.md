# 5-Audience Simulation — IB Science Learning Hub
### Monika Mehta · Cloudflare Pages (Next.js `output: "export"`)

> **Date:** 26 Dec 2026 · **Branch:** `arena/a5c364f2-monikamehta` · **Site snapshot:** 70 live slide decks (40 Biology + 30 ESS), 85 MB in `public/` (49 MB images, 74 JPGs), 8 Next.js routes, static export, no server.
>
> **How this was done:** Each persona was walked through the *actual* code paths — homepage → nav → course portal → slide HTML → Research Studio / Teachers / Students — with real URLs, real file sizes, and real contrast / performance measurements. Friction points cite the file that causes them. Scores are 1–5 (5 = excellent).

---

## Site snapshot (what exists today)

| Area | Reality in repo |
|---|---|
| **Routes** | `/`, `/students`, `/teachers`, `/research-studio`, `/science-journal`, `/premium`, `/about`, `/courses`, `/courses/[ess\|biology]` |
| **Content** | 70 decks in `public/slides/*.html` (2.0 MB HTML) + 74 images in `public/images/` (49 MB, avg ~660 KB, largest 1.2 MB) + `reson-shared.css` 59 KB / 1,891 lines |
| **Course portal** | `CourseClientPortal.tsx` (617 lines): tabs Slides / Practice Questions / IA-EE, search + unit + SL/HL filters, grouped by unit |
| **Slides** | Standalone HTML files, **not** Next.js routes. Inline CSS (Bio) or shared CSS (ESS). Keyboard ←/→ only, no touch swipe, no back-to-hub link, no `loading="lazy"` on images |
| **External deps in slides** | Google Fonts (58 files), MathJax (26), KaTeX (3), `polyfill.io` (18), Unsplash hotlinks (48 files) |
| **Newsletter** | `MailtoSubscribe.tsx` — opens mail client with pre-filled `mailto:` (base64-obfuscated address). No server, no list provider |
| **SEO / infra** | No `sitemap.xml`, no `robots.txt`, no `manifest`, no `_headers` / `_redirects`, no `not-found.tsx`, no `metadataBase`, no Twitter cards, no JSON-LD, no analytics |
| **Planned vs live** | Students page: 7 revision tools "Planned". Research Studio: 4 tools + 4/6 subsections "Planned". Science Journal: 6 articles "Planned". Premium: "nothing for sale yet" |

---

## Persona 1 — Aarav, 17 · IBDP Biology SL, Year 12 · Phone, 11:04 pm, revision night

**Context:** Searching Google for *"IB biology A1.1 water notes"*. On a mid-range Android, 4G, one thumb, 25 minutes before bed. Needs to *understand* hydrogen bonding + cohesion/adhesion in xylem, then check himself. SL only — HL extensions are noise.

**Journey:**
1. **Google → homepage** (30s). Lands on `/` — hero says "I'm a student / I'm a teacher". Good split. Taps *I'm a student* → `/students`.
2. **`/students`** (1 min). Sees "Biology in 10 Minutes" — exactly what he wants — but it's labelled *"Short Guides Coming Soon"* and the 9 cards just link to full slide decks. No 10-minute explainer exists yet. Disappointment #1.
3. **`/courses/biology`** (2 min). Portal is powerful: search, unit filter, SL/HL filter. He types "water", finds A1.1. But the portal is a heavy client component (617 lines, all practice-question data bundled). On 4G the page feels slow before he can tap anything.
4. **Opens `/slides/bio-a1-1.html`** (3 min). Cover slide is beautiful. Progress bar + dots + counter work. Keyboard nav irrelevant on phone; **no swipe** — he must tap tiny ‹ › buttons at the bottom. Images are 400–800 KB each, **no lazy loading**, so each slide stutters on 4G.
5. **Reads 4 slides** (8 min). Content is excellent — diagrams, `kt` key-takeaway boxes, HL badges. But: **no "back to Biology library" link anywhere in the deck**. Browser back is the only exit. He loses his place in the 40-deck library.
6. **Wants to test himself** (5 min). Returns to portal → *Practice Questions* tab. Only **2 Biology sets** (Paper 1B + Paper 2) for 40 topics. No per-topic quiz, no flashcards, no "mark as done". He screenshots the mark scheme and closes the tab.

**Friction log**

| # | Friction | Severity | Evidence |
|---|---|---|---|
| 1.1 | "10 Minutes" feature is a teaser, not a product — expectation gap | High | `students/page.tsx` `BIO_TEN_MINUTES` |
| 1.2 | No swipe / tap-zone navigation on mobile; bottom buttons are small | High | `bio-a1-1.html` nav JS: `keydown` only |
| 1.3 | Images 400–800 KB, no `loading="lazy"`, no WebP — slide-by-slide jank on 4G | High | `public/images/` 49 MB; `grep loading=` = 0 |
| 1.4 | Slide decks are dead ends — no back link, no breadcrumb, no "next topic" | High | `grep "IB Science Hub" public/slides/bio-a1-1.html` = 0 |
| 1.5 | Only 2 practice sets for 40 topics; no progress / "continue where I left off" | Medium | `CourseClientPortal.tsx` `BIOLOGY_PRACTICE_QUESTIONS` |
| 1.6 | SL student must mentally filter HL badges; no "hide HL" toggle in decks | Low | `.hl-badge` always visible |

**Scorecard:** Task success 3/5 · Speed 2/5 · Confidence 4/5 · Return intent 3/5
**Verdict:** Content quality is the hero. Navigation, mobile ergonomics, and self-testing are the gaps. Aarav *will* return for the diagrams — but he'll forget which slide he was on.

---

## Persona 2 — Mei, 18 · IBDP ESS HL, Year 13 · Laptop in school library, IA due in 14 days

**Context:** ESS HL, IA draft due in 2 weeks. Needs: (a) a sharp research question, (b) data-analysis help (SD/SE, correlation), (c) the official IA criteria so she doesn't lose marks on structure. Anxious, time-poor, allergic to fluff.

**Journey:**
1. **Homepage → Research Studio** (1 min). Hero is clear: "IA & EE support across Biology and ESS". Two live CTAs: *Open Live ESS IA Criteria Guide* + *View Sample Research Questions*. Promising.
2. **`/research-studio`** (3 min). Sees the 6-subsection structure — but **4 of 6 are "Planned"** (Experimental design, Data analysis, Scientific writing, EE research). The 4 signature tools (RQ Builder, Data Analysis Centre, Evaluation Guide, Skills Library) are **all "Planned"**. The page is a roadmap, not a toolkit. Disappointment #1 — the exact help she needs is the help that doesn't exist yet.
3. **Clicks through to `/courses/ess#ia-guide`** (4 min). This *is* live and genuinely good: assessment specs + shared IA rules + sample RQs. But it lives as a **hash tab inside the course portal** — no standalone URL, no print view, no "copy checklist". She can't bookmark it, share it with her supervisor, or print it for her lab book.
4. **Tries to find data-analysis help** (3 min). Search on the ESS portal searches *slide titles only* — not IA content, not practice questions. She bounces between Research Studio → ESS portal → Biology practice questions (which *do* cover SE/error bars, but for Biology). No ESS-specific stats guide.
5. **Newsletter** (1 min). "Subscribe via Email" opens her school mail client (often blocked / not configured on Chromebooks) with a pre-filled message she must send herself. She abandons it. No RSS, no in-page alternative.

**Friction log**

| # | Friction | Severity | Evidence |
|---|---|---|---|
| 2.1 | 66% of Research Studio is "Planned" — the IA student's core need is unmet | **Critical** | `research-studio/page.tsx` `SUBSECTIONS` + `TOOLS` |
| 2.2 | IA guide is a hash tab (`#ia-guide`), not a shareable/printable page | High | `CourseClientPortal.tsx` `applyHash` |
| 2.3 | Portal search covers slide titles only, not IA/EE/practice content | Medium | `filteredSlides` in `CourseClientPortal.tsx` |
| 2.4 | Mailto newsletter fails on school Chromebooks (no mail client) | Medium | `MailtoSubscribe.tsx` `window.location.href = mailto:` |
| 2.5 | No downloadable planner / checklist (PDF) for lab book | Medium | No print CSS, no PDF assets |

**Scorecard:** Task success 2/5 · Speed 3/5 · Confidence 3/5 · Return intent 4/5 (she'll keep checking for "Planned" → live)
**Verdict:** The IA criteria guide proves the concept. The gap between *roadmap* and *resource* is the single biggest trust risk on the site — students arrive with a deadline and find a promise.

---

## Persona 3 — Ms. Patel, 34 · IB Biology + ESS teacher, 8 years · Planning tomorrow's lesson, 7:30 am

**Context:** Teaches both subjects. Needs for today's lesson: (a) a projector-ready deck, (b) learning objectives + syllabus points to paste into her scheme of work, (c) a practical/inquiry idea, (d) a printable handout. Values alignment to Bio 2025 / ESS 2026 guides.

**Journey:**
1. **`/teachers`** (2 min). Strong first impression: "Aligned to Bio (First assessment 2025) and ESS (First assessment 2026)". The *One Concept, Two Perspectives* pairs (Biodiversity, Carbon cycle, Population, Water) are a genuinely distinctive idea — Bio deck + ESS deck side by side.
2. **Teacher Toolkit Browser** (5 min). 2,290 lines of educator data (`educator-biology.ts` 948 + `educator-ess.ts` 715 + `educator-toolkit.ts` 627) with subject tabs, category tabs, search, expandable lesson plans. This is the deepest content on the site. She finds a practical (e.g. catalase rate-of-reaction) with tools, inquiry focus, safety/ethics.
3. **Tries to project the deck** (3 min). Opens `/slides/bio-c1-1.html` on the classroom projector. Works — but the deck's bottom nav bar + dots eat vertical space, there's no fullscreen / presentation mode, no "presenter notes", and the font is fixed-size (no zoom for back row). She can use it, but it's not *designed* for projection.
4. **Tries to print a handout** (2 min). Ctrl+P → **disaster**: `.slide { display: none }` means only the active slide prints; the rest are invisible. No `@media print` anywhere in `src/` or slide HTML. She screenshots instead.
5. **Tries to copy objectives** (2 min). Toolkit cards are expandable but there's no "Copy" button, no export, no downloadable scheme-of-work. She manually retypes. Also: the toolkit is client-rendered — if she shares the URL, colleagues land on the same default tab, not the lesson she found (no deep-linking).

**Friction log**

| # | Friction | Severity | Evidence |
|---|---|---|---|
| 3.1 | Print is broken — hidden slides don't print, no print stylesheet | **Critical** | `.slide{display:none}` in every deck; `grep "@media print"` = 0 |
| 3.2 | No copy/export for objectives & lesson plans; no deep links to a specific lesson | High | `TeacherToolkitBrowser.tsx` (826 lines, no copy handler) |
| 3.3 | No projector / presentation mode (fullscreen, large type, hide nav) | Medium | Slide nav is fixed bottom bar, no `requestFullscreen` |
| 3.4 | Toolkit state (subject/category/search) isn't in the URL — unshareable | Medium | `useState` only, no `searchParams` |
| 3.5 | "40 / 30 decks" counts are hard-coded in copy — will drift from `courses.ts` | Low | `teachers/page.tsx` hard-coded strings |

**Scorecard:** Task success 3/5 · Speed 3/5 · Confidence 5/5 (syllabus alignment is credible) · Return intent 5/5
**Verdict:** The toolkit data is a moat — no competitor has this. The last mile (print, copy, share, project) is where teacher value leaks out.

---

## Persona 4 — Daniel, 16 · Low-bandwidth school, shared Chromebook, English L2 · 3G, older device

**Context:** Pre-IB / early IBDP in a school with shared Chromebooks and patchy 3G. English is his second language. Uses a screen magnifier; colour-vision deficiency in the family. Needs: low data, plain language, keyboard + screen-reader friendly, works when the connection drops.

**Journey:**
1. **Homepage on 3G** (slow). The Next.js shell is light, but the moment he opens a deck, he downloads 400–800 KB images + Google Fonts + (on 26 decks) MathJax from CDN. A single deck session can exceed **3–5 MB**. On a shared device with a data cap, that's a real cost. No "lite mode", no offline.
2. **Reads a deck** (5 min). Language is clear and diagrams carry meaning — good for L2. But: **48 decks hotlink Unsplash cover images** — if Unsplash is slow/blocked at school, covers break. **18 decks load `polyfill.io`** — a domain that changed ownership and is now considered risky; school filters may block it, breaking those decks entirely.
3. **Keyboard-only test** (3 min). Next.js pages: nav has `aria-label`s, toolkit has `aria-pressed`/`aria-selected` — decent. Slide decks: dots are `<button>`s but the ‹ › nav has no visible focus style, no skip link, no slide counter for screen readers (`aria-live` missing). Arrow keys work, but there's no Home/End, no number-key jump.
4. **Contrast check** (measured). Body text `#2C1810` on `#FDF8F3` = **15.98:1** (excellent). Secondary `#7A5C52` = **5.72:1** (passes AA). But accent `#C1604A` = **3.95:1** and subtle `#A8887E` = **3.07:1** — both **fail WCAG AA for small text** (need 4.5:1). Captions, badges, and "Featured" labels in terracotta are hard to read for low-vision users and in bright classrooms.
5. **Connection drops mid-deck** (2 min). No service worker, no offline cache, no PWA manifest. He loses the deck. On Cloudflare Pages this is fixable *without a server* — a static service worker can cache decks + images.

**Friction log**

| # | Friction | Severity | Evidence |
|---|---|---|---|
| 4.1 | 3–5 MB per deck session; no compression, no WebP, no lazy load, no offline | **Critical** | 49 MB images; `images.unoptimized: true` in `next.config.ts` |
| 4.2 | `polyfill.io` (18 decks) is a supply-chain risk + school-filter risk | High | `grep -l polyfill.io` = 18 files |
| 4.3 | Accent/subtle text fails WCAG AA (3.95:1 / 3.07:1 vs 4.5:1 needed) | High | Measured contrast (see above) |
| 4.4 | No offline / PWA — connection drop = total loss | High | No `manifest`, no service worker |
| 4.5 | Slide nav lacks screen-reader announcements, focus styles, Home/End | Medium | Inline nav JS in each deck |

**Scorecard:** Task success 2/5 · Speed 1/5 · Accessibility 2/5 · Return intent 3/5 (he *needs* this content — there's little else free)
**Verdict:** Daniel is the audience with the most to gain and the least margin for error. Performance + accessibility fixes here help *every* persona, but they are existential for him.

---

## Persona 5 — Ms. Lee, Head of Science + Googlebot · Evaluating the hub for department adoption

**Context:** Two jobs at once. (a) *Human:* deciding whether to recommend this hub to her department — needs credibility, licensing clarity, syllabus proof, and a way to share it. (b) *Machine:* Googlebot needs to discover, crawl, and rank 70 decks so students can find them. She arrives via LinkedIn / a teacher WhatsApp group, not via search.

**Journey (human):**
1. **Homepage** (2 min). "9+ years of IBDP teaching, university lecturing, lab research" + About page with skills (PCR, Western blot, Vernier sensors) builds credibility. YouTube channel link helps. But: **no testimonials, no school logos, no "used by X schools", no licensing statement** (can she legally project/print these? "All rights reserved" in the footer actually *discourages* classroom reuse). No contact form — just mailto.
2. **Tries to share** (1 min). No share buttons, no Open Graph image (link previews in WhatsApp/LinkedIn will be blank/generic), no QR code for the classroom wall. She copies the URL manually.
3. **Premium page** (1 min). "Free first. Nothing is for sale yet." — honest, but leaves her unsure: *will this stay free? Who funds it? What happens if Monika stops updating it?* No sustainability / succession note.

**Journey (Googlebot):**
1. **Discovery:** No `sitemap.xml` → Google must crawl from homepage links. The 70 decks are linked via `<a href="/slides/*.html">` from the portal — crawlable, but **each deck has only a `<title>`, no meta description, no canonical, no structured data**. Ranking for "IB biology A1.1 water" will be weak vs. established revision sites.
2. **Freshness:** No `lastmod`, no `changefreq`, no RSS/Atom feed for the Science Journal (which has 0 published articles anyway). No `metadataBase`, so OG URLs can't resolve.
3. **404 handling:** No `not-found.tsx` — a mistyped deck URL (e.g. `/slides/bio-a1-9.html`) returns Cloudflare's default 404, not a helpful "browse all decks" page. Soft-404 risk for SEO.
4. **Performance signals:** 49 MB of unoptimized images + render-blocking Google Fonts hurt Core Web Vitals (LCP/CLS). Cloudflare Pages serves from the edge, but the *bytes* are still the bytes.

**Friction log**

| # | Friction | Severity | Evidence |
|---|---|---|---|
| 5.1 | No sitemap / robots / metadataBase / OG images / JSON-LD — invisible to search + blank link previews | **Critical** | `find src -name "*sitemap*"` = 0; `layout.tsx` has OG title only |
| 5.2 | No custom 404 — dead deck URLs hit Cloudflare default | High | No `src/app/not-found.tsx` |
| 5.3 | "All rights reserved" + no classroom licence — adoption blocker for schools | High | `Footer.tsx` |
| 5.4 | No social proof, no share affordances, no sustainability note | Medium | Homepage / About / Premium |
| 5.5 | No analytics — Monika can't tell which decks teachers actually use | Medium | No analytics snippet anywhere |

**Scorecard:** Human trust 3/5 · Machine discoverability 1/5 · Shareability 1/5 · Return intent 4/5
**Verdict:** The content deserves an audience it currently can't reach. SEO + shareability + licensing clarity are the cheapest high-leverage fixes on the entire site.

---

## Cross-cutting findings (all 5 personas)

1. **Dead-end decks.** 70 decks, 0 back links. Every persona hits this. Fix once in the slide template + backfill, or inject via a shared script.
2. **"Planned" overhang.** Students (7 tools), Research Studio (4 tools + 4 subsections), Journal (6 articles) — the site promises more than it ships. Each "Planned" card is a small trust withdrawal. Either ship a v1, or reframe as "roadmap" with dates.
3. **Performance debt.** 85 MB `public/`, unoptimized images, no caching headers, no lazy loading, CDN sprawl (Fonts + MathJax + KaTeX + polyfill.io + Unsplash). Cloudflare edge delivery helps, but bytes are bytes.
4. **No global search.** Search exists *inside* the course portal and *inside* the teacher toolkit, but there's no site-wide "find anything" (deck + IA guide + toolkit + journal). Aarav, Mei, and Ms. Patel all need it.
5. **No feedback loop.** No analytics, no feedback form (only mailto), no "was this helpful?" — Monika is flying blind on what to build next.
6. **Accessibility is half-done.** Next.js shell is decent; slide decks and colour contrast lag behind. Small text in terracotta fails AA.
7. **Print/projector is an afterthought.** Teachers live in print + projection. Both are broken/missing.

---

## Cloudflare Pages constraint box — what "still Cloudflare Pages" means

Your current setup is **ideal** for Pages: `output: "export"` + `images.unoptimized: true` = pure static. Everything below respects that.

| You CAN add (static-safe) | How |
|---|---|
| Caching + security headers | `public/_headers` (immutable cache for `/images/*`, `/slides/*`; CSP, HSTS, `X-Frame-Options`) |
| Redirects / clean URLs | `public/_redirects` (e.g. `/slides` → `/courses`, legacy deck URLs) |
| Sitemap / robots / manifest | `src/app/sitemap.ts`, `robots.ts`, `manifest.ts` — generated at build, served static |
| Custom 404 | `src/app/not-found.tsx` — exported as `404.html` |
| Client-side search | Fuse.js / Pagefind over a static JSON index — zero server |
| Progress / bookmarks | `localStorage` (per-device, no account) — "continue where you left off" |
| Offline / PWA | Static service worker + web manifest — cache decks + images |
| Privacy-friendly analytics | Cloudflare Web Analytics (free, no cookie banner) or Plausible/Umami script tag |
| Image optimisation | Cloudflare Image Resizing (Pages) or pre-convert to WebP/AVIF at build; `next/image` stays unoptimized |
| Lightweight forms | Cloudflare Pages Functions (`/functions/api/*.js`) + KV / D1 for newsletter + feedback — still edge, no Node server |
| Print / projector | Pure CSS (`@media print`, fullscreen toggle) |

| You must NOT add (breaks static) | Why |
|---|---|
| SSR / `getServerSideProps` / Server Actions | No Node runtime on Pages static export |
| Next.js API routes (`app/api/*` with Node) | Use Pages Functions instead |
| Server sessions / auth DB | Use KV/D1 via Functions, or keep auth-free (localStorage) |
| `next/image` optimisation server | Already `unoptimized: true` — keep it; use Cloudflare resizing |

---

## Prioritised improvement roadmap

### P0 — Do this week (each < 1 day, all static-safe)

| # | Improvement | Helps | Effort | Cloudflare fit |
|---|---|---|---|---|
| P0-1 | `public/_headers`: immutable cache (1y) for `/images/*` + `/slides/*`, security headers, `Cache-Control: public, max-age=0, must-revalidate` for HTML | All (esp. Daniel) | 30 min | Native Pages feature |
| P0-2 | `sitemap.ts` + `robots.ts` + `metadataBase` + Twitter/OG + canonical in `layout.tsx` | Ms. Lee / Googlebot | 2 hrs | Build-time static |
| P0-3 | `not-found.tsx` with "browse decks" + search | All | 1 hr | Exported `404.html` |
| P0-4 | `manifest.ts` + icons (PWA installable) | Daniel, Aarav | 1 hr | Static |
| P0-5 | Global search (⌘K) over decks + pages + IA guides (client-side, static JSON index) | Aarav, Mei, Patel | 1 day | Pure client |
| P0-6 | Slide back-link + "next topic" + swipe + Home/End + `aria-live` counter — fix template, backfill 70 decks with a script | All | 1 day | Static HTML |
| P0-7 | Print stylesheet (`@media print`: show all slides, hide nav) + projector mode (fullscreen + large type) | Patel | Half day | Pure CSS/JS |
| P0-8 | Remove `polyfill.io` (18 decks), self-host or drop MathJax/KaTeX where unused, replace Unsplash hotlinks with local images | Daniel, Lee | Half day | Static |
| P0-9 | Contrast fix: darken small-text colours to ≥4.5:1 (`#A8887E` → `#8A6A5E`, accent text → `#A84A35` for small sizes) + skip link + focus-visible | Daniel | 2 hrs | CSS |
| P0-10 | Cloudflare Web Analytics snippet (free, cookieless) — know which decks matter | Monika / Lee | 30 min | Native |

### P1 — Next 2–4 weeks

| # | Improvement | Helps | Effort |
|---|---|---|---|
| P1-1 | Image pipeline: convert 74 JPGs → WebP/AVIF + responsive sizes (target <150 KB each; 49 MB → ~8 MB), add `loading="lazy"` + `decoding="async"` + width/height (CLS) | Daniel, Aarav | 2–3 days (scripted) |
| P1-2 | Ship Research Studio v1: RQ Builder (multi-step form, localStorage) + Data Analysis guide (static pages) — turn 2 "Planned" cards live | Mei | 1 week |
| P1-3 | Standalone IA/EE guide pages (`/research-studio/ia-criteria`, `/research-studio/rq-lab`) — shareable, printable, deep-linkable | Mei, Patel | 3 days |
| P1-4 | Progress tracking: localStorage "last slide + deck" + "Continue where you left off" on homepage + deck checkmarks in portal | Aarav, Mei | 3 days |
| P1-5 | Teacher toolkit: deep-link via `?subject=&category=&lesson=` + "Copy objectives" button + downloadable PDF handouts (print CSS → PDF) | Patel | 3 days |
| P1-6 | Newsletter without mail client: Pages Function + KV (double opt-in) with mailto as fallback; RSS feed for Journal | Mei, Lee | 3–4 days |
| P1-7 | Per-topic practice: expand from 2 sets → 1 set per unit (8–10 sets) with "show mark scheme" toggle | Aarav | 1 week (content) |
| P1-8 | Licensing + sustainability page: explicit classroom licence ("free to project/print for teaching"), funding/succession note | Lee / schools | Half day (writing) |

### P2 — Future (only if P0/P1 land)

- **PWA offline pack:** "Download this unit for offline" (service worker precaches a unit's decks + images).
- **Classroom mode:** URL param `?present=1` → fullscreen, hide nav, 120% type, auto-advance timer.
- **Student accounts (optional):** Pages Functions + D1 for cross-device progress — only if localStorage proves insufficient.
- **Journal v1:** Publish 2–3 articles with dates, authors, references, RSS — kill the "0 articles" SEO drag.
- **i18n / plain-language toggle:** L2-friendly simplified summaries per deck (Daniel).

---

## Status of changes (updated after implementation)

The "this week" P0 list is implemented on `arena/a5c364f2-monikamehta`. Everything stays static (`output: "export"`).

| Item | Status | Where |
|---|---|---|
| P0-1 Cache + security headers | Done | `public/_headers` |
| P0-2 Sitemap, robots, metadata | Done (80 URLs in sitemap) | `src/app/sitemap.ts`, `robots.ts`, `src/lib/site.ts`, `layout.tsx` |
| P0-3 Custom 404 | Done (exports `404.html`) | `src/app/not-found.tsx` |
| P0-4 Web manifest | Done | `src/app/manifest.ts` |
| P0-5 Site-wide search (Ctrl/⌘K) | Done, client-side static index | `src/components/GlobalSearch.tsx`, in `Navbar.tsx` |
| P0-6 Deck back-link, swipe, Home/End, live counter | Done for all 70 decks | `public/slides/site-enhance.js` |
| P0-7 Print stylesheet | Done (print shows all slides, no chrome) | `public/slides/site-enhance.css` |
| P0-7 Projector mode | Partial: press F for fullscreen | `site-enhance.js` |
| P0-8 Remove polyfill.io | Done (18 decks) | all affected decks |
| P0-8 Replace Unsplash hotlinks, self-host MathJax/KaTeX | **Not done** | Needs image downloads; the build sandbox cannot reach Unsplash |
| P0-9 Contrast | Done for text: `#A8887E` to `#8A6A5E` (3.07 to 4.62:1), accent text `#C1604A` to `#A84A35` (3.95 to 5.38:1) | `src/**` |
| P0-9 Button backgrounds | **Not done** | White on `#C1604A` is 4.17:1. Changing the brand button colour is a design decision |
| P0-9 Skip link and focus styles | Done | `layout.tsx`, `globals.css` |
| P0-10 Web Analytics | Built, **off until a token is set** | `src/components/WebAnalytics.tsx`; set `NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN` at build |

**Extra fixes found during the work:**
- Three decks (`bio-d1-1`, `bio-d2-2`, `bio-d3-1`) were bare HTML fragments with no document shell, styles, or navigation. They are now wrapped in a minimal page. Their content is still unstyled, so they need a proper design pass.

**Verification:**
- `tsc --noEmit` and `eslint src` pass.
- `next build --webpack` passes. Turbopack can't build offline because it fetches Sora from Google Fonts. The sandbox cannot reach Google, so the build used a font mock (`NEXT_FONT_GOOGLE_MOCKED_RESPONSES`), which is not in the repo. Confirm a normal build on Cloudflare.
- Deck script tested in jsdom: back-link, live counter, Home/End, and swipe all work on Biology and ESS decks. No real browser was available, so layout and visual checks were not done.

**Not in this round:** image recompression (49 MB to about 8 MB), Research Studio tools, newsletter backend, canonical URLs per page, and a Content Security Policy (the decks use inline scripts and several CDNs, so a CSP needs a deliberate allowlist).

**Claims that are judgement, not measured:** persona journeys, time estimates, and severity ratings.

## Round 2: full user-journey pass (Don Norman principles)

No subagent tool was available in this session, so the review applied Don Norman's principles directly, not through a separate agent. Each change is tied to a principle:

| Principle | Problem found | Change |
|---|---|---|
| **Signifiers / honest labels** | "Planned", "Coming Soon", and "(Planned)" appeared on about 25 items, in page titles, the footer, and search results. A visitor reads this as an unfinished site. | Renamed to "In development" across the site. Removed "(Planned)" from titles, footer, and search. |
| **Conceptual model / wayfinding** | A deck had no sense of where it sits in its course. | Each deck's top bar shows the position ("13 of 40") and previous/next topic links. Order comes from `src/data/courses.ts`, generated into `public/slides/deck-order.json` by `scripts/gen-deck-order.mjs` on every build. |
| **Visibility / feedback** | A deck's first-slide images loaded eagerly even when hidden. | Every deck image is `loading="lazy"`. |
| **Feedback / performance** | 49 MB of images. | Images resized to a 1400px max edge at quality 80, with metadata stripped: 49 MB to 12 MB, same filenames. |
| **Error recovery** | Deck links from the 404 page and search pointed nowhere useful. | Previous/next links and the back bar let a visitor recover from a wrong deck. |

**Also checked:** the deck script still runs when topic-link fetching is unavailable, so keyboard and swipe navigation are unaffected.

**Verified:** `tsc` and `eslint` pass. The deck navigation and topic-link tests pass in jsdom on Biology and ESS decks.

**Not verified, and why it matters:** I can't measure how students, teachers, or parents actually feel about the site. A top-notch impression needs real users. Suggested check: give five real students, two teachers, and one parent these tasks, and time each one: (1) find a Biology topic on water, (2) open an ESS IA criteria guide and print it, (3) find a lesson plan for a practical, (4) subscribe to the newsletter, (5) find the next topic after one they've finished.

**Still open:** the three bare fragment decks (`bio-d1-1`, `bio-d2-2`, `bio-d3-1`) need proper styling. Newsletter still uses `mailto:`, which fails on managed Chromebooks. Unsplash hotlinks remain in 48 decks. Button colour contrast needs a brand decision.

## Appendix — evidence index

- Deck counts: `src/data/courses.ts` — 30 ESS + 40 Bio `htmlFile` entries, 12 YouTube links
- Image weight: `du -sh public/images` = 49 MB, 74 files, largest `electron_micrograph_cell.jpg` 1.2 MB
- Slide weight: `public/slides/*.html` = 2.0 MB total; `reson-shared.css` 59 KB
- External deps: `grep -ho 'https://[^"]*' public/slides/*.html` — Fonts 58, MathJax 26, polyfill.io 18, Unsplash 48 files
- Contrast: `#C1604A`/`#FDF8F3` 3.95:1, `#A8887E`/`#FDF8F3` 3.07:1, `#7A5C52`/`#FDF8F3` 5.72:1, `#2C1810`/`#FDF8F3` 15.98:1
- Missing infra: no `_headers`, `_redirects`, `sitemap`, `robots`, `manifest`, `not-found`, analytics, print CSS, service worker
