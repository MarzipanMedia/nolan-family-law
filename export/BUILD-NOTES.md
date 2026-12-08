# Nolan Family Law & Mediation — Build notes
**4 Nov 2026, updated 27 Nov 2026 · Pages: Homepage, Child custody (Sydney), Mediation (Sydney), Property settlement (Sydney), Melbourne hub (the city hub template), Sydney hub, Melbourne prenuptial agreements, Melbourne mediation (stub), Sydney prenuptial agreements, Sydney divorce, Sydney de facto relationships · Design rules: `DESIGN.md` v2.0**

> **URL structure (decided 12 Nov 2026, D-23):** service pages move to `/sydney/...` and `/melbourne/...` in one hit at launch, with `URL_MODE=B` and the option B columns of `REDIRECT-MAP.csv`. If the redirect test isn't passing 100% at the go/no-go on 11 December, launch with `URL_MODE=A`. Every URL comes from one routes file (D-25). Where older notes below mention today's URLs for a moved page, the routes file wins.

> **Before building anything, read `DECISIONS.md`.** It records every decision so far and the evidence behind it. If a request conflicts with an entry, stop and ask Ben rather than overriding it. Add a new entry for any new decision.

## What's in this folder
| File | What it is |
|---|---|
| `DECISIONS.md` | Decision log with evidence and the pre-rebuild baseline. Check it before changing anything |
| `DESIGN.md` | Source of truth for colour, type, layout, components, motion, compliance |
| `BUILD-NOTES.md` | This file |
| `LAUNCH-PLAN.md` | Launch schedule (target Tue 15 Dec 2026), URL decisions, pages not being redesigned, QA and launch-day checklists |
| `REDIRECT-MAP.csv` | Every known URL with its launch treatment under option A and option B. See the Redirects section |
| `homepage.html` | Approved homepage (Terracotta). Self-contained: images and fonts inlined, opens offline |
| `child-custody-sydney.html` | Child custody inner page, rebuilt to DESIGN.md §8 inner-page template |
| `mediation-sydney.html` | Mediation (Sydney) inner page, same template. See the Mediation section |
| `property-settlement-sydney.html` | Property settlement (Sydney), approved 12 Nov. See the Property section |
| `melbourne-family-law.html` | Melbourne hub, approved 12 Nov, and the reference for the city hub template. Introduces the site-wide header phone strip (D-30). See the Melbourne hub and City hub template sections |
| `melbourne-hub-gsc-baseline.csv` | Search Console queries for `/melbourne-family-law/` (749 queries, Nov 2025 to Oct 2026), the hub's baseline |
| `sydney-family-law.html` | Sydney hub, approved 14 Nov. See the Sydney hub section |
| `prenuptial-agreements-melbourne.html` | Melbourne prenuptial agreements, approved 22 Nov. See the Melbourne prenuptial agreements section |
| `melbourne-prenup-draft-v2.md` | The approved copy for that page, with section map, anchors, routing cards and schema. The page follows it word for word |
| `prenuptial-agreements-sydney.html` | Sydney prenuptial agreements, 23 Nov. See the Sydney prenuptial agreements section |
| `sydney-prenup-draft-v1.md` | The approved copy for that page. The page follows it word for word |
| `sydney-prenup-gsc-baseline.csv` | Search Console prenup-type queries for page 8427 and `/prenuptial-agreements/` (21 Nov 2025 to 20 Nov 2026), the page's baseline (D-57) |
| `sydney-divorce-lawyer.html` | Sydney divorce, 27 Nov. See the Sydney divorce section. Add `?notes=0` to hide the review notes |
| `sydney-divorce-draft-v1.md` | The approved copy for that page. The page follows it word for word |
| `sydney-divorce-gsc-baseline.csv` | **Not yet uploaded.** Search Console baseline for divorce queries and page 8327 (27 Nov 2025 to 26 Nov 2026), the page's baseline (D-58) |
| `sydney-de-facto-relationship-lawyer.html` | Sydney de facto relationships, 27 Nov. See the Sydney de facto relationships section. Add `?notes=0` to hide the review notes |
| `sydney-de-facto-draft-v1.md` | The approved copy for that page. The page follows it word for word |
| `sydney-de-facto-gsc-baseline.csv` | Search Console baseline: every query for page 8287, plus every "facto" query on other pages (27 Nov 2025 to 26 Nov 2026), the page's baseline (D-60) |

Unless noted, the HTML prototypes are plain HTML with images inlined, and open offline. Uploaded hand-off folders and prompts are merged into this folder and removed once built; they stay in the git history.

The HTML files are design prototypes, not production code. Rebuild them in the site's CMS or theme, using DESIGN.md for values. Each section carries a `data-screen-label` you can reference in tickets.

---

## Hosting for shared review links (GitHub Pages)
1. Create a repo (for example `nolan-redesign`) and upload `homepage.html` as **`index.html`**, plus `child-custody-sydney.html`.
2. Go to Settings → Pages → Deploy from branch → `main` / root.
3. The links will be `https://<org>.github.io/nolan-redesign/` and `.../child-custody-sydney.html`.
4. In `index.html`, the "Protecting my children" nav link points at `./Child Custody Sydney.dc.html`. Change it to `./child-custody-sydney.html` for the hosted demo. Other nav links point at production paths and will 404 on the demo.
5. Add `<meta name="robots" content="noindex">` or keep the repo private with restricted Pages access, so the demo and its placeholder copy are not indexed.

---

## Production URLs and SEO
| Page | URL | Title tag | H1 |
|---|---|---|---|
| Homepage | `/` | Nolan Family Law & Mediation \| Sydney & Melbourne | Navigating family change with complete clarity. |
| Child custody | `/sydney/child-custody-lawyer/` | Child Custody Lawyer Sydney \| Parenting Arrangements \| Nolan | Child custody lawyer Sydney & parenting agreements |
| Mediation | `/sydney/mediation/` (301 from `/sydney-family-law-mediation/`, D-23) | Family Mediation Sydney \| Family Law Mediators \| Nolan | Family law mediation in Sydney |
| Property settlement | `/sydney/property-settlement/` (301 from `/property-settlement/`, `/property-settlements/`) | Property Settlement Lawyers Sydney \| Consent Orders \| Nolan | Property settlement lawyers in Sydney |
| Melbourne hub | `/melbourne/family-law/` (301 from `/melbourne-family-law/`, D-23) | Family Lawyers & Mediation Melbourne \| Nolan Family Law | Family lawyers and mediation in Melbourne |

- Each page has one H1, a unique title (~60 characters) and a unique meta description (~155 characters).
- **Schema (JSON-LD, already in each page's head):**
  - Homepage: `LegalService` for Sydney and Melbourne.
  - Child custody: `BreadcrumbList`, `LegalService` (Sydney) and `FAQPage`. The FAQPage currently lists 4 of the 10 questions; extend it to all 10 once the answers are signed off.
  - The `LegalService` name, address and phone must match the Google Business Profile exactly.
- Every heading anchor has `scroll-margin-top: 104px` for the sticky header.

---

## Functionality to wire up
| Feature | Where | Prototype behaviour | Production need |
|---|---|---|---|
| Google rating | `[data-google-rating]` (ribbon, reviews) | Shows "loads live" text | Pull the rating and count from the Google Business Profile (Places API or a review widget) and write in "Google rating 4.9 from N reviews". Never hard-code it |
| Reviews | Reviews section | 3 placeholder quotes, cross-fade every 7s, pauses on hover, dot nav | Replace with real verified Google reviews. Respect reduced motion (the prototype already disables autoplay) |
| Enquiry form | `#book` on child custody | Fakes success on submit | POST to the CRM or email. Fields: name (required), phone, email, topic, message, safe-to-leave-message (yes/no). Show the success state, no redirect. Confidential: no third-party analytics on field values |
| "Talk to us about costs" | Costs section, FAQ | Pre-selects "Costs" in the form and scrolls to `#book` | Keep. Fee links open a conversation, never a price list |
| Grandparents card | "How can we help" | Opens the grandparents FAQ and jumps to it | Keep |
| Quick exit | Removed | Pulled from the site (Nov 2026). The child custody prototype still shows it | **Do not build.** Remove it from the child custody build |
| "On this page" | Sticky left at ≥1100px, collapsible list below that | Highlights the current section on scroll | Keep |
| Sticky header | All pages | 82px → 72px on scroll, menu button at ≤1320px | Keep |
| Scroll reveal | `[data-reveal]`, `[data-clip]` | IntersectionObserver, 55ms stagger | Optional in production. Must respect `prefers-reduced-motion` |

---

## Compliance changes made in the child custody rebuild
- Removed "Accredited Specialist" from the trust ribbon and "Accredited … specialists" from the footer (DESIGN.md §7).
- "Why families choose us" copy now says "experienced family lawyers".
- Footer replaced with the approved footer: Sydney / Melbourne / The firm / Offices, the Professional Standards line, Disclaimer, "Website by Marzipan" (`rel="nofollow"`), and no suburb links.
- The Doyle's recognition point links to `/about-us/`.
- Body copy uses "parenting arrangements". "Child custody" is kept in H1, headings and FAQs for SEO.

## Open items before go-live
Toggle **Review → showReviewNotes** to show or hide these notes on the page.
1. **Phone:** resolved 8 Nov 2026. Sydney is (02) 8014 5885, matching the live site and Google Business Profile. Updated in both prototypes.
2. **"Hundreds of Sydney families":** this claim is unverified. Confirm it or soften it.
3. **Legal review:** the May 2024 change (equal shared parental responsibility presumption repealed), the s60I exceptions and the s60CC factors list.
4. **Reviews:** the quotes are placeholders. Star and review display needs Law Society of NSW advertising sign-off.
5. **FAQ:** the relocation and consent-orders-without-a-lawyer questions are new and need lawyer review.
6. **Images:** the parent-and-child hero and Tash's portrait are placeholders. Swap in final photography.
7. The homepage nav lists "Our People" and "Mediation" (6 links). The child custody page matches.

---

## Mediation (Sydney): build notes
**Added 10 Nov 2026 · Prototype: `mediation-sydney.html` · Design canvas: "Nolan Mediation Sydney" in Claude Design**

Mediation is the firm's renewed focus, so this page is built to rank and to be quoted by AI search. Treat the content structure, headings and schema as part of the spec, not decoration. Build it from the same components as the child custody page (DESIGN.md §8 inner-page template).

### URL, title and meta
| Item | Value |
|---|---|
| URL | `/sydney/mediation/` (decided 12 Nov, D-23). 301s from `/sydney-family-law-mediation/` and `/mediation/`. Take every URL from the routes file, never hard-code |
| Canonical | `https://www.nolanlawyers.com.au/sydney/mediation/` (self-referential) |
| Title tag | `Family Mediation Sydney \| Family Law Mediators \| Nolan` (54 characters) |
| Meta description | `Disputes over children or property can drag on for months in court. Our Sydney family lawyer mediators help you reach your own agreement, privately.` (PAS, 150 characters) |
| H1 | `Family law mediation in Sydney` |

"Family mediation" is searched more than "family law mediation", so the title leads with it and the H1 carries the other form. Keep both.

### Fix inbound links
- The homepage and child custody prototypes now link the "Mediation" nav item, footer item and process step to `/sydney/mediation/` (updated 12 Nov). In the build, every link comes from the routes file.
- On the live articles `/role-of-the-mediator/` and `/how-to-prepare-for-mediation/`, add a contextual link back to this page with the anchor text "family law mediation in Sydney". This page already links out to both.

### Section map (`data-screen-label` → anchor id)
Navigation · Hero · Accreditations · How can we help you (`#help`) · Guide wrapper with sticky "On this page" · What mediation is (`#what`) · Is mediation right for you (`#suitable`) · What we mediate (`#matters`) · Process (`#process`) · Is mediation compulsory (`#compulsory`) · How to prepare (`#prepare`) · Your mediators (`#mediators`) · The day itself (`#day`) · Fees (`#fees`) · FAQ (`#faq`) · Consultation CTA (`#book`) · Trust ribbon footer · Footer.

Every H2 in the guide is the question people type into Google or ask an AI assistant ("What does a family law mediator do?", "Is mediation compulsory before going to court?" and so on). Keep them as real `<h2>` elements with the answer directly underneath, and keep each "In short" box as plain text. That is what AI Overviews and assistants lift.

### Schema (JSON-LD, already in the prototype's head)
`WebPage` (with `dateModified` and `reviewedBy` Tash) · `BreadcrumbList` · `LegalService` (Sydney office) · `Service` (family law mediation, provider = Sydney office, area served Sydney and NSW, in person or by video) · `Person` for Tash Nolan (Principal; Nationally Accredited Mediator; Master of Applied Law (Family Law); three 2026 Doyle's listings) · `Person` for Jessica Swain (Partner; Nationally Accredited Mediator; degrees; four professional memberships) · `FAQPage` with all 12 questions.

- Generate the `LegalService` block from the office config (see the call-experience brief) so the phone and address always match the Google Business Profile.
- Use absolute `@id` URLs as in the prototype, and reuse the same `Person` `@id`s on the people pages so Google joins them up.
- Update `dateModified` and the visible "Updated November 2026" byline whenever the content changes.

### New components on this page (not on child custody)
| Component | Notes |
|---|---|
| Hero fact strip | Three cells under the hero photo ("Half or full day", "Private rooms", "Or by video"). Grid `minmax(min(100%, 100px), 1fr)` so all three sit in one row on a phone |
| Reviewed-by byline | Sits in the breadcrumb row: "Reviewed by Tash Nolan, Principal · Updated November 2026". Links to her profile |
| Suitability pair | Two Bone cards: "Mediation tends to work when" / "It may not be right when". Short sentences, not bullets |
| Safety panel | Paper card with a 1px `--accent` border. Contains 000 and 1800RESPECT (1800 737 732) as `tel:` links. Plain content, not a fixed control |
| Mediator cards | Photo 148px square, name (H3), role line in `--accent`, bio paragraphs, link to profile. Stack to one column at ≤900px |
| Image block | 2:1 photo of the mediation room with clip reveal, above the "day itself" facts list |
| Fee rows | Conversation version only (see compliance). Same `data-fee-row` pattern as child custody |

### Functionality
| Feature | Production need |
|---|---|
| Phone numbers | Use the shared `PhoneLink` component and office config, never a hard-coded `tel:`. Sydney is (02) 8014 5885. Use `click_location` `header`, `body` (hero and CTA band) and `footer` |
| Enquiry form `#book` | Same handling as child custody (POST to the CRM or email, success state, no redirect, no third-party analytics on field values). Fields: name (required), phone, email, `topic` select, "Has the other party agreed to mediate?" (yes / not yet / not sure, default not sure), message (optional), safe to leave a message (yes/no) |
| Topic values | `book` Booking a mediation · `suitable` Whether mediation suits us · `lawyer` I am a lawyer arranging mediation for a client · `fees` Fees and availability · `other` Something else |
| Topic pre-select | The "I am a lawyer booking for a client" card sets `topic=lawyer`. "Talk to us about costs" links (fees section and cost FAQ) set `topic=fees`. Both scroll to `#book` |
| Quick exit | **Not on this page.** It has been pulled from the site |
| Back to top | Bottom right, appears after 900px of scroll |
| Scroll reveal | As DESIGN.md §6, but note the fix below |

**Reveal bug to avoid.** Browsers treat an element that starts at `clip-path: inset(0 0 100% 0)` as having no visible area, so an IntersectionObserver never fires for a `[data-clip]` image that starts below the fold. On phones this left the hero photo blank. Either keep a scroll and resize "sweep" that reveals anything above 92% of the viewport (as the prototype does), or observe the image's parent instead of the clipped element. Check the homepage and child custody builds for the same issue.

### Images
All are real photos from the firm's site, saved in `Nolan Website/mediation-assets/`. Serve them as responsive WebP/AVIF in production.
| Use | File | Alt text |
|---|---|---|
| Hero | `room-2-rgb.jpg` | A quiet lounge with a soft sofa and armchair at our Bligh Street offices, next to a mediation room |
| The day itself | `room-1-rgb.jpg` | A mediation room at Nolan Family Law & Mediation, with a long timber table and city views over the Sydney CBD |
| Mediators | `tash-mediation.png`, `jessica-swain.jpg` | Tash Nolan, Principal / Jessica Swain, Partner |
| Accreditation strip | AIFLAM badge first (served from `public/wp-content/uploads/2025/12/Aiflam.jpg`), then the same six badges as child custody (7 columns, 3 at ≤1100px, 2 at ≤520px) | As in the prototype |

The originals of the room photos were CMYK JPEGs. The `-rgb` versions are converted, so use those (the CMYK copies were removed 23 Nov; they are in the git history).

### Content and compliance decisions (do not undo)
- **No fixed fees or dollar figures.** Chad confirmed on 28 Sep 2026 that the firm no longer offers fixed fees, mediation included. The old page's $3,000 / $5,500 / $785 figures are gone. Fees open a conversation.
- **Mediator credentials.** Tash and Jessica are both Nationally Accredited Mediators and AIFLAM members (confirmed by Ben, 10 Nov 2026). Neither is stated to be a registered Family Dispute Resolution practitioner, so the page explains section 60I certificates without offering to issue them. Do not add "we can issue your certificate" unless that changes.
- **Titles.** Tash is Principal (the old page said Director). Jessica is Partner (the old page said Special Counsel).
- **Wording.** No "specialist". "Parenting arrangements" in body copy. British English, no em dashes, calm second person.
- **Confidentiality** is described as "generally" confidential "with limited exceptions set by law". The old page's "nothing can be used in court" overstated it.

### Open items before go-live
1. **Legal review (Tash):** the section 60I exceptions, the property pre-action wording, the confidentiality wording, and the new FAQs (cost, compulsory, section 60I, what to bring).
2. **Confirm:** that Nolan offers separate-room (shuttle) mediation, and that the firm will not act for either party after mediating their matter (process steps 1 and 4).
3. **Melbourne:** does the Bourke St office offer mediation? If so, add a Melbourne line and a location link, and plan a Melbourne mediation page under `/melbourne-family-law/`.
4. **Melbourne address:** the call-experience brief says L33/385 Bourke St; the prototypes say Level 23. Confirm against the Google Business Profile and fix the office config.
5. **Images:** a proper portrait of Jessica to match Tash's; a current AIFLAM badge (the one on file is dated 2024/2025).
6. **Jessica's live profile** shows four Doyle's badges whose alt text names Tash. Move or relabel them as firm recognition.
7. **Search Console:** after launch, request indexing and watch "family mediation sydney", "mediation lawyers sydney", "family law mediators" and "family dispute resolution sydney" (baseline, Aug to Oct 2026: positions roughly 26 to 62, three clicks in total).

Review notes on the prototype: use the "Hide review notes" button (top right), or open the file with `?notes=0`.

---

## Property settlement (Sydney): build notes
**Approved by Ben 12 Nov 2026 · Prototype: `property-settlement-sydney.html` · Full design notes: `claude/property-settlement-page-build-notes-nov-2026.md` in the Nolan project**

Build it from the same inner-page template as child custody and mediation. This is the longest page on the site (about 6,700 words), and the one with the most new legal content, so the structure and the review notes matter as much as the design.

### URL, title and meta
| Item | Value |
|---|---|
| URL | `/sydney/property-settlement/` (D-23). 301s from `/property-settlement/` and `/property-settlements/`. Take it from the routes file |
| Canonical | `https://www.nolanlawyers.com.au/sydney/property-settlement/` (self-referential) |
| Title tag | `Property Settlement Lawyers Sydney \| Consent Orders \| Nolan` (59 characters) |
| Meta description | `Unsure what you are entitled to after separation? Time limits apply, and informal deals are not binding. Our Sydney family lawyers help you settle properly.` (PAS, 154 characters) |
| H1 | `Property settlement lawyers in Sydney` |
| Sub-heading | `Property settlement after separation in NSW, and how to divide things fairly.` (keeps the client-approved wording) |

"Consent orders" is in the title on purpose: "consent orders lawyer sydney" drew 575 impressions to the homepage at position 9.6, while the old `/consent-orders/` page sat around position 60.

### Section map (`data-screen-label` → anchor id)
Navigation · Hero · Accreditations · How can we help you (`#help`) · Guide wrapper with sticky "On this page" · What it is (`#what`) · What is in the pool (`#included`) · Time limits (`#timelimits`) · Making it final (`#how`) · Consent orders or a BFA (`#consent-vs-bfa`) · How the court decides (`#divide`) · Superannuation (`#super`) · The family home (`#home`) · De facto couples (`#defacto`) · Pets (`#pets`) · Working with us (`#process`) · When to get advice (`#advice`) · What it costs (`#costs`) · Your lawyers · Melbourne and related reading · Rooms image · FAQ (`#faq`) · Consultation CTA (`#book`) · Trust ribbon · Footer.

Keep the `#consent-vs-bfa` anchor exactly: it's a possible redirect target for `/consent-orders/` (Q-3).

### Schema (already in the prototype's head)
`WebPage` (Tash as `author` and `reviewedBy`, `dateModified`) · `BreadcrumbList` · `LegalService` (Sydney office) · `Service` with an `OfferCatalog` (consent orders, BFAs, superannuation splitting, complex and high net-worth matters, de facto settlements) · `Person` for Tash (leading with Doyle's 2026 High Net-Worth and Complex Financial Matters) · `FAQPage` with all 12 questions, worded exactly as on the page. Office and Person `@id`s are the same as on the mediation page. Generate them from the routes file and the office config.

### Components new on this page
| Component | Notes |
|---|---|
| Comparison table (consent orders vs BFA) | Scrolls sideways inside its own container on phones. Never let it widen the page |
| Header CTA | "Talk to us" (kept short so the header fits at 1440px) |
| Melbourne link | "Our Melbourne office also handles property settlements" → `/melbourne/property-settlement/`. The Melbourne page must link back (week 4) |
| Related reading | Links to the 50/50 myth, stamp duty, tax, inheritances and superannuation articles (URLs unchanged) |
| Footer disclaimer | General-information disclaimer, new on this page. Use it site-wide |

### Content and compliance decisions (do not undo)
- **The legal framework is updated to the Family Law Amendment Act 2024 (in force 10 June 2025).** The client-approved text described the old section 75(2) and four-step framework. The page now reflects the restructured section 79, family violence and wastage as express considerations, companion animals, and the Federal Circuit and Family Court of Australia (not "Family Court"). **Tash must confirm these before go-live** (open items below).
- No dollar figures, fixed fees or payment plans (D-02): eleven figures and a fee table were removed. Costs open a conversation.
- No "specialist" anywhere (D-05): thirteen removed, including "specialist valuation", which became "expert valuation".
- "Hundreds of Sydney couples" stays out until it's verified.
- "Our recommendation" was reframed so it doesn't read as legal advice.

### Testing done (12 Nov 2026)
1440px and 390px: no horizontal overflow, one H1, no quick exit, no console errors. Every reveal and clip element appears when scrolled (the scroll sweep from the mediation prototype is included). The FAQ accordions, mobile menu and back to top all work.

### Open items before go-live
1. **Tash (legal review):** the restructured section 79 and the four stages; family violence and wastage; companion animals (including whether to state that the court doesn't order shared care of animals); both time limits and "one month and one day"; de facto eligibility and the geographic requirement; inheritance after separation; superannuation splitting and the "no automatic discount" statement; pre-action requirements and the grounds for setting aside a BFA. Each has a yellow note on the page.
2. **Chad:** the costs section changed most from the approved copy.
3. **Q-3:** whether `/consent-orders/` redirects to `#consent-vs-bfa`, stays as a hub, or is split. The map currently sends it to `/sydney/consent-orders/`.
4. Whether a second property lawyer appears beside Tash, and a portrait to match the mediation crop.
5. A warmer hero photograph, if one exists.
6. The Melbourne address (Q-4). The footer currently says Bourke Street without a level.
7. Footer links differ between prototypes (`/privacy-policy/` here, `/privacy` on mediation). The routes file decides; the live URL is `/privacy-policy/`.

---

## Melbourne hub: build notes
**Approved by Ben 12 Nov 2026 · Prototype: `melbourne-family-law.html` · Design canvas: "Nolan Melbourne Hub" (https://claude.ai/artifact/FBB63vLpBAPA2crmijVmNt) · Decisions D-26 to D-31**

This is the first **city hub**, and its layout is the template for the Sydney hub (see the next section). It is also the **most valuable page that moves**: 145 clicks and 45,588 impressions from March to October 2026 (baseline in `DECISIONS.md`). Treat its redirect, title and FAQ schema as launch-critical.

### URL, title and meta
| Item | Value |
|---|---|
| URL | `/melbourne/family-law/` (D-23). One 301 from `/melbourne-family-law/` (WordPress page 15711). Take it from the routes file |
| Canonical | `https://www.nolanlawyers.com.au/melbourne/family-law/` (self-referential) |
| Title tag | `Family Lawyers & Mediation Melbourne \| Nolan Family Law` (55 characters) |
| Meta description | `Separating in Victoria and unsure where to start? Time limits run from separation and divorce. Our Melbourne family lawyers and mediators can help you.` (PAS, 151 characters) |
| H1 | `Family lawyers and mediation in Melbourne` |
| Breadcrumb | Home / Melbourne family law. Byline: reviewed by Anastasia Simes, Partner |

Why this title and H1: the page already ranks on page one for mediation ("family mediation melbourne" position 2.2, "family law mediation melbourne" 3.4, about 12,100 impressions in total) and on page two for the head terms ("family lawyers melbourne" 13.8 from 3,145 impressions). Both phrases go in the H1, and "& Mediation" stays in the title (D-27). The old meta description said "specialists" (D-05).

### Section map (`data-screen-label` → anchor id)
Navigation (with the phone strip) · Hero · Accreditations · How can we help you (`#help`) · Guide wrapper with sticky "On this page" · Separating (`#separation`) · Divorce (`#divorce`) · Children (`#children`) · Property (`#property`) · De facto couples (`#defacto`) · Mid-page prompt · Mediation (`#mediation`) · Going to court (`#court`) · What it costs (`#costs`) · Your Melbourne lawyer · Reviews · Sydney toggle and Melbourne guides · FAQ (`#faq`) · Consultation CTA (`#book`) · Trust ribbon · Footer.

### Schema (already in the prototype's head)
`WebPage` (Anastasia as `reviewedBy`, `dateModified`) · `BreadcrumbList` · `LegalService` for the Melbourne office (`@id` `/melbourne/family-law/#office`, address "385 Bourke St, Melbourne VIC 3000" with **no level** until Q-4 is answered, phone +61 3 9088 8889) with a `hasOfferCatalog` of the six Melbourne services and their URLs · `Person` for Anastasia (`@id` `/our-team/anastasia-simes/#person`, jobTitle Partner, `worksFor` the Melbourne office) · `FAQPage` with all 12 questions, worded exactly as on the page. Same `@id` pattern as the Sydney pages. Generate the office from the office config and the URLs from the routes file. The profile page for Anastasia must carry the same Person `@id`.

### Components new on this page
| Component | Notes |
|---|---|
| **Phone strip and header call buttons (D-30), site-wide** | At 1321px and wider a 36px strip sits above the sticky header (not inside it, so `scroll-margin-top` stays 104px): local office and number first, the other city second. From 901 to 1320px a phone link sits beside "Talk to us". At 900px and below a "Call" button sits beside Menu; under 381px it shows the icon only and the logo drops to 38px. Every number comes from the office config: Melbourne pages lead with Melbourne, Sydney pages with Sydney, pages with no city with Sydney first. Tested with no overflow from 320px to 1440px. Inline in the nav it overflowed by 90px at 1321 to 1440px, which is why the strip exists. **Add it to every page's header, not just this one.** |
| Hero portrait | Anastasia's cut-out portrait on a soft blue-to-stone gradient, with a name card. Source: `Nolan Website/melbourne-assets/anastasia-simes-hub-live.png` (RGB PNG, 450px, from the live hub). Ask for a larger original before launch |
| Routing cards | Six cards: children, property, mediation, separation and divorce (in-page), prenups, "not sure where to start" (form) |
| Mid-page prompt (D-31) | A light card halfway down the guide with Anastasia's photo, "Not sure how this applies to you?", the primary button and the phone. Links carry `data-cta-position="mid"`. **One per page at most.** Not the deep navy band: the page keeps one `--deep` section |
| City lead plus Principal | Anastasia's card, then a slim card for Tash and the firm's Doyle's recognition |
| Reviews | Three slots and the rating, all loaded live from the Google Business Profile. Never hard-coded or written. Prefer Melbourne reviews; fall back to firm-wide and say so |
| Location toggle | "In New South Wales instead?" card to `/sydney/family-law/`. The shared component for every page with a twin in the other city (brief, point 4) |
| Enquiry form | Same form as the other pages. Topics are children, property, divorce, mediation, BFA, fees, other. Delivers to the Melbourne team. "Where are you up to" adds "Thinking about separating" |
| Accreditations | Four badges (Doyle's, Law Council, Family Law Section, AACP). The NSW-only logos are left off. Each city hub lists the bodies that fit it |

### Content and compliance decisions (do not undo)
- Anastasia Simes is **Partner** (D-26), never Special Counsel, never "specialist" (D-05).
- No office level anywhere in the copy or schema (Q-4). The office config supplies it once confirmed against the GBP.
- No fees or figures (D-02). No quick exit (D-07).
- The Victorian law is stated for 2026: the presumption of equal shared parental responsibility is gone (from 6 May 2024), the property framework follows the Family Law Amendment Act 2024 (from 10 June 2025), de facto couples who separated on or after 1 March 2009 are under the Family Law Act, and the Melbourne registry is at 305 William Street (Owen Dixon Commonwealth Law Courts Building).
- The page does not claim the firm issues section 60I certificates (D-13), and names no Melbourne mediator until Q-11 is answered.
- Four of the six Melbourne guides come from WordPress drafts and go into the build at launch only once reworked and signed off (D-28). Their slugs are proposals in `REDIRECT-MAP.csv`. Until then the cards link to URLs that don't exist yet, so the build must either include the articles or hide those cards.

### Testing done (12 Nov 2026)
1440px and 390px: no horizontal overflow, one H1, valid JSON-LD, no console errors, no quick exit, and all 93 reveal and clip elements appear when scrolled (the scroll sweep from the mediation export is included). Header tested at 320, 390, 900, 901, 1100, 1320, 1321, 1366 and 1440px with no overflow.

### Open items before go-live
1. **Tash (legal review):** divorce (counselling for marriages under two years, one month and one day, the 12 month limit), the best interests summary and the 6 May 2024 date, the section 79 summary and 10 June 2025, the de facto referral, gateways and geographic requirement, the Dandenong registry and the intervention order paragraph, and all 12 FAQ answers. Each has a yellow note.
2. **Q-11 (Chad):** who mediates in Melbourne, and their accreditation. Then the Melbourne mediation page (`/melbourne/mediation/`, new) needs designing before launch, or the mediation card points at a 404.
3. **Q-4:** Level 23 or Level 33. Office config only.
4. Anastasia's experience: "more than a decade" until her years are confirmed. Whether any other Melbourne lawyers appear beside her. A larger portrait.
5. Whether Tash should also appear as author, as on the Sydney pages.
6. Victorian memberships for the accreditations strip (for example the Law Institute of Victoria), if any.
7. ~~Whether the main nav should switch to `/melbourne/` links on Melbourne pages.~~ Resolved by D-49: it does, and it is built (22 Nov). See the City hub template section.
8. The four new Melbourne articles (D-28): rework, legal review, then import. Bin WordPress draft 15999 once merged into 15998 (D-29).
9. Launch day: update the Melbourne Google Business Profile website link to `/melbourne/family-law/` with UTM tags.

---

## City hub template (Melbourne first, then Sydney)
**Added 12 Nov 2026.** Build one city hub template and feed it per-city content. The Melbourne hub is the reference.

**Template (identical structure in every city):** header with the phone strip (D-30) · hero (eyebrow, H1, PAS lede, primary and phone buttons, city lead portrait, three fact tiles) · breadcrumb with reviewer byline · sub-heading and Quick Answer box · accreditations strip · six routing cards · guide with sticky "On this page", question-led H2s and an "In short" box per section · one mid-page prompt · city lead card plus the Principal card · live Google reviews · location toggle to the other city · city guides grid · FAQ (10 to 12, all in FAQPage schema) · consultation CTA band and form · trust ribbon · footer (identical everywhere, no suburb links).

**Per city (content and config):** every word of copy, the state's law and courts (registry address, state intervention orders, de facto referral), the city lead and their portrait, the office (address, phone, map) from the office config, the routing card URLs, the accreditation badges that apply, the city articles, the FAQ, title, meta and H1, and the schema (`LegalService` office `@id`, `Person`, offer catalog).

**What the Sydney hub will need** (`/sydney/family-law/`, takes over from `/family-lawyer/` and `/family-law-services/`, D-24):
- Its own Search Console baseline first: `/family-lawyer/` had 22,900 impressions and `/family-law-services/` 16,000 over 12 months, with few clicks. Find out what they rank for, and keep it.
- It must not cannibalise the homepage, which holds "family lawyers sydney" at position 1.7 to 2.6. Lean the hub towards separation and divorce ("Separation and divorce" in the nav), and let the homepage keep the brand and head terms. Decide the title and H1 with that in mind.
- NSW content: the Sydney registry (Lionel Bowen Commonwealth Law Courts, Goulburn Street) and Parramatta, NSW apprehended violence orders instead of intervention orders, and the NSW de facto referral.
- City lead: Tash Nolan, Principal, with the Doyle's 2026 listings. Second card: Jessica Swain, Partner.
- Routing cards to `/sydney/child-custody-lawyer/`, `/sydney/property-settlement/`, `/sydney/mediation/`, `/sydney/prenuptial-agreements/`, `/sydney/divorce-lawyer/` and the form.
- Badges: add back the Law Society of NSW and Collaborative Professionals (NSW & ACT).
- Location toggle back to `/melbourne/family-law/`.
- The Sydney articles (the divorce checklist, the 11 questions to ask your divorce lawyer, the 50/50 myth, the spousal maintenance pair) in the guides grid.

**Navigation follows the city (D-49, built 22 Nov).** Every page has a city in the routes file (`melbourne`, `sydney` or none). The five service links in the header and mobile menu come from `mainNavFor(city)` in `src/config/nav.ts`: Melbourne pages (anything under `/melbourne/`, Melbourne and Victorian articles, Anastasia's profile) link to the Melbourne pages, everything else to Sydney. "Our People" is `/our-team/` in both. The city switch ("Also in Sydney →" or "Also in Melbourne →") links to the same service in the other city, or to that city's hub where the page has no twin or the twin is not built; it sits in the phone strip at ≥1321px and at the top of the mobile menu below that. Pages with no city show links to both hubs there. All plain server-rendered links from the routes file: no location detection, no cookies, no redirects, no `hreflang`. The footer still lists both cities. Checked by `npm run test:nav`.

---

## Sydney hub: build notes
**Approved by Ben 14 Nov 2026 · Prototype: `sydney-family-law.html` · Design canvas: "Nolan Sydney Hub" in Claude Design · Decisions D-41 to D-46 · Built from the City hub template (above)**

Second city hub, same template as Melbourne with Sydney content. It replaces two old URLs that rank mostly for head terms the homepage already holds, so the page is positioned on **separation**, not "family lawyers sydney". Treat the title, H1 and the redirects as launch-critical.

### URL, title and meta
| Item | Value |
|---|---|
| URL | `/sydney/family-law/` (D-24). One 301 each from `/family-lawyer/` (page 12267) and `/family-law-services/`. Take it from the routes file |
| Canonical | `https://www.nolanlawyers.com.au/sydney/family-law/` (self-referential) |
| Title tag | `Separation Lawyers Sydney \| Nolan Family Law & Mediation` (55 characters) |
| Meta description | `Separated, or thinking about it? Early decisions are hard to undo and time limits apply. Our Sydney family lawyers can guide you through each step.` (PAS, 147 characters) |
| H1 | `Separation lawyers in Sydney` |
| Breadcrumb | Home / Sydney family law. Byline: written and reviewed by Tash Nolan, Principal |

Why: the homepage holds "family lawyers sydney" (2.4), "family lawyer sydney" (2.9) and "divorce lawyer(s) sydney" (2.5 to 3.3). "separation lawyers sydney" (5,764 impressions, 4.6) and "separation lawyer sydney" (5,001, 4.1) also land on the homepage but earn about one click. The hub takes separation and leaves the head and divorce terms alone (D-17, D-41). Baseline in `DECISIONS.md`.

### Section map (`data-screen-label` → anchor id)
Navigation (phone strip, Sydney first) · Hero · Accreditations · How can we help you (`#help`) · Guide wrapper with sticky "On this page" · Separating (`#separation`) · Time limits (`#timelimits`, new, not on Melbourne) · Divorce (`#divorce`, short, links out) · Children (`#children`) · Property (`#property`) · De facto couples (`#defacto`) · Mid-page prompt · Mediation (`#mediation`) · Going to court (`#court`) · What it costs (`#costs`) · Your Sydney lawyer · Reviews · Melbourne toggle and Sydney guides · FAQ (`#faq`) · Consultation CTA (`#book`) · Trust ribbon · Footer.

### Schema (already in the prototype's head)
`WebPage` (Tash as `author` and `reviewedBy`, `dateModified` 2026-11-14) · `BreadcrumbList` · `LegalService` for the Sydney office (`@id` `/sydney/family-law/#office`, the same `@id` the Sydney service pages already use; Suite 3, Level 22, 25 Bligh St, Sydney NSW 2000; +61 2 8014 5885) with a `hasOfferCatalog` of six Sydney services (child custody, property, mediation, divorce, prenups and BFAs, de facto) · `Person` for Tash (`@id` `/our-team/tash-nolan/#person`, Principal, her three Doyle's 2026 listings) · `FAQPage` with all 12 questions, worded exactly as on the page. Generate the office from the office config and URLs from the routes file.

### What differs from the Melbourne hub
| Slot | Sydney |
|---|---|
| City lead | Tash Nolan, Principal (portrait from the 450px JPEG on a white ground, blended into the panel with `mix-blend-mode: multiply`). Second card: Jessica Swain, Partner |
| Routing cards | `/sydney/child-custody-lawyer/`, `/sydney/property-settlement/`, `/sydney/mediation/`, `/sydney/divorce-lawyer/` (replaces Melbourne's in-page separation card), `/sydney/prenuptial-agreements/`, `#book` |
| Accreditations | Six badges: Doyle's, Law Society of NSW, Law Council, Family Law Section, AACP, Collaborative Professionals (NSW & ACT). The grid is 6 columns at desktop (3 at 1100px and below, 2 at 520px and below) |
| Law and courts | FCFCOA Sydney registry (Lionel Bowen Commonwealth Law Courts, 97-99 Goulburn St) and Parramatta (Garfield Barwick Commonwealth Law Courts, 1-3 George St). Apprehended violence orders (Local Court). NSW de facto referral, Property (Relationships) Act 1984 for pre-2009 separations, Relationships Register Act 2010 |
| Location toggle | "In Victoria instead?" to `/melbourne/family-law/` |
| Guides | Divorce checklist, 11 questions, 50/50 myth, dividing assets, understanding spousal maintenance, family law and dads, all at their current URLs. `/do-i-have-to-pay-spousal-maintenance/` is linked from the property section |
| De facto | Links to `/sydney/de-facto-relationship-lawyer/` (REDIRECT-MAP option B) |
| Mid-page prompt | Same place as Melbourne, Tash's photo, `data-cta-position="mid"` (D-31) |
| Enquiry form | Same form; delivers to the Sydney team |

### Content and compliance decisions (do not undo)
- Tash is **Principal**, Jessica **Partner** (D-14). Never "specialist" (D-05). Both are named as Nationally Accredited Mediators; no claim to issue section 60I certificates (D-13).
- No fees or figures (D-02). No quick exit (D-07).
- The divorce section is deliberately short and links out (D-43). Don't expand it on this page.
- Parramatta appears only in the court section and one FAQ, as a registry. There is no Parramatta office, so it is not in the serving line or schema (D-44).
- Law stated for 2026: no presumption of equal shared parental responsibility (from 6 May 2024); property under the Family Law Amendment Act 2024 (from 10 June 2025).

### Testing done (14 Nov 2026)
1440px and 390px: no horizontal overflow, one H1, valid JSON-LD, no console errors, no quick exit, and every reveal and clip element appears (the scroll sweep from the Melbourne export is kept unchanged). Images are inlined, so the file is self-contained.

### Open items before go-live
1. **Tash (legal review):** time limits (new section), divorce, best interests and 6 May 2024, section 79 and 10 June 2025, the NSW de facto referral, gateways and geographic requirement, the Parramatta wording and the AVO paragraph, and all 12 FAQ answers. Each has a yellow note.
2. **Sydney registry address:** confirm 97-99 Goulburn St on the court's NSW registry page (Parramatta already checked).
3. **Portrait:** a larger original or cut-out of Tash.
4. **Jessica's summary:** confirm the one line drawn from her Person schema.
5. **Breadcrumb label:** this page says "Sydney family law", the Sydney mediation export says "Sydney". Pick one in the routes file.
6. **Articles:** the 50/50, dads and both spousal maintenance articles predate the 2023 and 2024 Acts. Check them before import. Q-10 (the checklist PDF) is still open.
7. **Launch day:** update the Sydney Google Business Profile website link if it points at `/family-lawyer/` or `/family-law-services/`.

---

## Melbourne prenuptial agreements: build notes
**Approved by Ben 22 Nov 2026 · Prototype: `prenuptial-agreements-melbourne.html` · Copy: `melbourne-prenup-draft-v2.md` · Decisions D-48 to D-55 (see the numbering note in `DECISIONS.md`)**

Forked from the property settlement (Sydney) page and built from the same inner-page template, with the Melbourne hub's header, accreditations, city lead card, mid-page prompt, location toggle and enquiry form. Only the copy, anchors, routing cards and schema are new. **No new components.** It is a Victorian rewrite, not a city swap of the Sydney page (D-52): the local substance is wills and estates, de facto registration, land transfer duty and the Melbourne registries. About 3,300 words.

### URL, title and meta
| Item | Value |
|---|---|
| URL | `/melbourne/prenuptial-agreements/` (D-23). 301s from `/melbourne-family-law/prenuptial-agreement-melbourne/` (WP 15889) and `/prenuptial-agreement-melbourne/`. Both rows are already in `REDIRECT-MAP.csv`. Take it from the routes file (`melbournePrenups`) |
| Canonical | `https://www.nolanlawyers.com.au/melbourne/prenuptial-agreements/` (self-referential) |
| Title tag | `Prenup Lawyers Melbourne \| Binding Financial Agreements \| Nolan` (61 characters) |
| Meta description | `Bringing a home, business or inheritance into a relationship? Without a valid agreement, a court decides who keeps what. Talk to our Melbourne team.` (PAS, 152 characters) |
| H1 | `Prenups and binding financial agreements in Melbourne` |
| Sub-heading | `Agreeing now, calmly, on what happens to your property if things change.` |
| Breadcrumb | Home / Melbourne / Prenups and binding financial agreements. Byline: written with Anastasia Simes, Partner · reviewed by Tash Nolan, Principal · updated November 2026 |

"Prenup" leads the title because it drew about 10,600 impressions against about 5,700 for "prenuptial" (D-54). This page now owns "binding financial agreements melbourne", which the hub held at position 1.0 with no clicks. **Hub change:** on `/melbourne/family-law/` the prenup routing card's anchor becomes "binding financial agreements in Melbourne" (one line in `src/site/city-hubs/melbourne.tsx`).

### Section map (`data-screen-label` → anchor id)
Navigation (phone strip, Melbourne first, city-aware links) · Hero · Breadcrumb and byline · Quick Answer · Accreditations · How can we help you (`#help`) · Guide wrapper with sticky "On this page" · Who it is for (`#who`) · What it is (`#what`) · What makes it binding (`#binding`) · De facto and registered relationships (`#defacto`) · Your will and estate (`#wills`) · Mid-page prompt · Property and duty (`#property`) · What it can't do (`#limits`) · If you've been asked to sign one (`#asked`) · How it works with us (`#process`) · If an agreement is challenged (`#challenge`) · Raising it with your partner (`#talking`) · Your Melbourne lawyer · Sydney toggle and related reading · FAQ (`#faq`) · Consultation CTA (`#book`) · Trust ribbon · Footer.

There is no "What it costs" section and no rooms image (see Images). Costs are one line in `#process` with "Talk to us about costs".

### Schema (already in the prototype's head)
`WebPage` (Anastasia as `author` by `/our-team/anastasia-simes/#person`, Tash as `reviewedBy` by her existing `@id`, `dateModified` 2026-11-22) · `BreadcrumbList` · `Service` "Binding financial agreements", `provider` `/melbourne/family-law/#office`, `areaServed` Victoria · `Person` for Anastasia (the hub's `@id`) · `FAQPage` with all 12 questions, worded exactly as on the page. No `priceRange`, no `alumniOf` (D-53). The `LegalService` node is not repeated: it lives on the hub and is referenced by `@id`. Generate everything from the office config, `people.ts` and the routes file; read the FAQPage text from the visible answers, as the hubs do (D-47).

### Components (all existing)
| Component | Source | Notes for this page |
|---|---|---|
| Header with phone strip and Call buttons | Melbourne hub (D-30) | Melbourne number first. **Nav follows the city (D-49):** the five service links go to `/melbourne/` pages, "Prenups and BFAs" is `aria-current`. City switch "Also in Sydney →" to `/sydney/prenuptial-agreements/`, in the strip at ≥1321px and at the top of the mobile menu below that |
| Hero with portrait and name card | Melbourne hub | Anastasia's cut-out, "Partner · Melbourne". Fact strip has three cells with titles only: Before or after the wedding · De facto couples too · Bourke Street or by video. Buttons: "Talk to us" (to `#book`, sets topic BFA, `data-cta-position="hero"`) and the Melbourne PhoneLink (`click_location=body`, `position=hero`) |
| Quick answer box | Property and hubs | On-screen label "Quick answer" only (D-56), with no question heading (the draft gives none) |
| Accreditations | Melbourne hub | Four badges: Doyle's, Law Council, Family Law Section, AACP. The Law Institute of Victoria only once Q-16 is answered yes (D-53) |
| Routing cards | Property and hubs | Six, to `#binding`, `#defacto`, `#wills`, `#property`, `#asked` and `#book` (the last sets topic BFA) |
| Comparison table | Property (`#consent-vs-bfa`) | The section 90 table in `#what`: three rows, married and de facto columns. Scrolls inside its own container on phones |
| "In short" boxes | Property | One per guide section |
| Mid-page prompt (D-31) | Melbourne hub | After `#wills`. Anastasia's photo, "Thinking about an agreement before a wedding or a move?", "Talk to us" and the phone, both `data-cta-position="mid"`. No eyebrow (the draft gives none) |
| City lead plus Principal | Melbourne hub | Anastasia's card ("Your Melbourne lawyer"), then the slim card for Tash as reviewer |
| Location toggle | Melbourne hub | "In New South Wales instead?" to `/sydney/prenuptial-agreements/`. The Sydney page must link back |
| Related reading | Property | Family law in Melbourne · Property settlement in Melbourne · De facto property rights in Victoria (D-28: **hidden until the article is live**, use `LiveLink` / `liveOnly`) · Anastasia's profile. Titles only |
| FAQ | Property and hubs | 12 questions |
| Consultation CTA band and form | Melbourne hub (`CtaBand`) | Heading "Talk it through with someone who has seen it before.", Melbourne address and phone. Topic **pre-selected to BFA** (`bfa`). Submit button reads "Book a consultation". **No "Where are you up to?"** (its options are about separating). Delivers to the Melbourne team |
| Trust ribbon and footer | All pages | Footer disclaimer reads "general information about family law in Victoria" |

### Content and compliance decisions (do not undo)
- Copy is `melbourne-prenup-draft-v2.md` word for word. Change wording only with Ben's sign-off.
- Removed from the brief and the live page: 13 em dashes, "specialist" (6), the office level (2), "hundreds of couples", the 50% statistic, witnessing as a section 90G requirement, sworn disclosure, and the "different states have different property rules" FAQ (D-52).
- No fees or figures (D-02). No "specialist" (D-05). No quick exit (D-07). No office level (Q-4). Anastasia is Partner (D-26), with "more than a decade" until her years are confirmed.
- Thorne v Kennedy is the reason for the timing advice. No promised timeframes.
- The court is the Federal Circuit and Family Court of Australia, Melbourne registry (Owen Dixon Commonwealth Law Courts Building, William Street) and Dandenong, matching the hub.
- **Twin test (D-51):** draft v2 measured 0.6% against Sydney page 8427 and 0.7% against Melbourne page 15889. Rerun against the new Sydney prenup page once it exists. Limit 30%.

### Images
| Use | File | Alt text |
|---|---|---|
| Hero portrait | `melbourne-assets/anastasia-simes-hub-live.png` (the hub's `images.anastasia`) | "Anastasia Simes, Partner, who leads Nolan Family Law and Mediation's Melbourne office" |
| Mid-page prompt, lead card | `public/images/anastasia-simes-partner-who-leads-nolan-family-l-51ac1b30.webp` | "" (mid prompt) · "Anastasia Simes, Partner at Nolan Family Law and Mediation in Melbourne" |
| Principal card | `images.tashSmall` | "Tash Nolan, Principal" |
| Badges | `badges.doyles`, `lawCouncil`, `familyLawSection`, `aacp` | As on the hub |

**No rooms image.** The property page's rooms photo is Bligh Street and there are no Bourke Street photos on file. Leave the slot out unless Ben supplies one. A larger original of Anastasia's portrait is still needed.

### Testing to do in the build
1440px and 390px: no horizontal overflow, one H1, valid JSON-LD, no console errors, no quick exit, every reveal and clip element appears (keep the scroll sweep). Header at 320, 381, 390, 900, 901, 1320, 1321 and 1440px with the "Also in Sydney" link in the strip: no overflow. City-aware nav check (D-49): no `/sydney/` link in the header or menu except the city switch. Twin test (D-51). Redirect test for both old URLs.

### Open items before go-live
1. **Tash (legal review):** the section 90 table framing (90D after a divorce order, 90C after separation but before divorce) and superannuation splitting; section 90G including 90G(1)(ca), "not witnessed" and "not filed with a court"; the section 90K grounds; the Thorne v Kennedy summary; the 1 March 2009 wording, Part VIIIAB, section 90UJ, section 90SB and Victorian registration, and whether to name Births, Deaths and Marriages Victoria; Wills Act sections 13 and 14, section 90H and Part IV claims; Duties Act section 44 and transfers under an agreement; section 90F; the registry wording; all 12 FAQ answers, especially registration, estate claims, overseas agreements, termination (section 90J) and duty. Each has a yellow note.
2. **Ben, checks:** Anastasia happy to be named for wills; "regularly acts for the partner who receives an agreement" or soften to "can act for"; Anastasia's years (her live profile says 11).
3. **Q-16:** Law Institute of Victoria membership for the firm and Anastasia, and official artwork.
4. The de facto property rights in Victoria article (D-28): the related reading card appears once it is live.
5. ~~The Sydney twin~~ Built 23 Nov (D-57). Its toggle links back here; twin test 5.9%.
6. A Bourke Street photo, if one exists, and a larger portrait of Anastasia.

---

## Melbourne property settlement: build notes
**Approved by Ben 3 Dec 2026 · Prototype: `property-settlement-melbourne.html` · Copy: `melbourne-property-draft-v1.md` · Decisions D-67 to D-69 (`DECISIONS-additions-melbourne-property.md`)**

Forked from `prenuptial-agreements-melbourne.html` (the Melbourne service page template, D-55). `child-custody-melbourne.html` had not been exported on 3 Dec, so the prenup page is the fork. Header, accreditations, Anastasia lead card, mid-page prompt (`MidPrompt`), consultation band (`CtaBand`) and form are the prenup page's. Three components are borrowed from `property-settlement-sydney.html` with new words: the comparison table (in `#divide` and `#consent-vs-bfa`), the numbered step list (in `#court`) and the rooms image slot (now Bourke Street). **No new components.** It is a Victorian page, not a city swap of the Sydney page (D-51): the local substance is Land Use Victoria, the State Revenue Office exemption, intervention orders, the Victorian Relationships Register, the Wills Act 1997 (Vic), the Melbourne registry and property in two states. About 4,700 words including FAQs.

### URL, title and meta
| Item | Value |
|---|---|
| URL | `/melbourne/property-settlement/` (D-23). 301 from `/melbourne-family-law/property-settlement-melbourne/` (WP 15915). Row already in `REDIRECT-MAP.csv` (option B), with the safety-net row for the prototype path. Take it from the routes file (`melbourneProperty`) |
| Canonical | `https://www.nolanlawyers.com.au/melbourne/property-settlement/` (self-referential) |
| Title tag | `Property Settlement Lawyers Melbourne \| Consent Orders \| Nolan` (62 characters) |
| Meta description | `Separated and unsure what happens to the house, super and debts? Time limits run, and informal deals don't bind. Our Melbourne team helps you settle it.` (PAS, 152 characters) |
| H1 | `Property settlement lawyers in Melbourne` |
| Sub-heading | `Clear advice on dividing a home, super and debts after separating in Victoria.` |
| Breadcrumb | Home / Melbourne / Property settlement. Byline: written with Anastasia Simes, Partner · reviewed by Tash Nolan, Principal · updated December 2026 |

**Hub change:** on `/melbourne/family-law/` the "Dividing property and assets" routing card text becomes "Property settlement lawyers in Melbourne" (one line in `src/site/city-hubs/melbourne.tsx`). The inline link in the hub's `#property` section is unchanged.

### Section map (`data-screen-label` → anchor id)
Navigation (phone strip, Melbourne first, city-aware links, "Dividing property and assets" current) · Hero · Breadcrumb and byline · Quick answer (`#quick-answer`) · Accreditations · How can we help you (`#help`) · Guide wrapper with sticky "On this page" · What it covers (`#what`) · Time limits (`#timelimits`) · How it is decided (`#divide`) · Making it final (`#consent-vs-bfa`) · Superannuation (`#super`) · The home and Victorian land (`#home`) · Mid-page prompt · Family violence (`#safety`) · De facto couples (`#defacto`) · Wills and nominations (`#wills`) · Before court (`#before-court`) · Court in Melbourne (`#court`) · Property in two states (`#two-states`) · How we help (`#how`) · Your Melbourne lawyer · Bourke Street · Related reading · FAQ (`#faq`) · Consultation CTA (`#book`) · Trust ribbon · Footer.

Keep `#consent-vs-bfa` exactly: it matches the Sydney page and is a possible `/consent-orders/` target (Q-3).

### Schema (already in the prototype's head)
`WebPage` (Anastasia as `author`, Tash as `reviewedBy`, `dateModified` 2026-12-03) · `BreadcrumbList` · `Service` "Property settlement" (`alternateName` "Consent orders", `serviceType` "Family law property settlement", `provider` `/melbourne/family-law/#office`, `areaServed` Victoria) · `Person` for Anastasia (the hub's `@id`) · `FAQPage` with all 12 questions, read from the visible answers (checked by script: exact match). No `LegalService` node repeated, no `priceRange`, no `alumniOf` (D-53).

### Differences from the prenup template
| Item | What changed |
|---|---|
| City switch | "Also in Sydney" goes to `/sydney/property-settlement/` (strip and mobile menu). **No "In New South Wales instead?" toggle card in the body**: the hand-off asks for the Sydney twin to be reached only through the city switch. The Sydney page's "Our Melbourne office also handles property settlements" link points here |
| Form | Topic pre-selected to Property (`property`). **"Where are you up to?" is shown** (its options are about separating), with `thinking` as the value for "Thinking about separating" (D-47). Submit reads "Book a consultation" |
| Actions | `pickBfa` replaced by `pickProperty`. "Talk to us about costs" in `#how` uses `pickFees` |
| Hidden article links | Two D-28 articles (de facto property rights in Victoria; family violence and property settlements in Victoria) appear as related reading cards and as one sentence each in `#safety` and `#defacto`, all `hidden` with `data-live-only` until imported. Use `LiveLink` / `liveOnly`. The family violence article's URL is a proposal: confirm against `REDIRECT-MAP.csv` |
| Bourke Street | The Sydney page's rooms image slot, with `public/images/entrance-to-385-bourke-street-melbourne-d25a221d.webp`. **Licence to confirm (D-68)**; if unclear, drop the section |
| Tables | Both tables sit in `[data-table-scroll]` containers that scroll sideways on phones (560px and 640px minimum widths) |

### Content and compliance decisions (do not undo)
- Copy is `melbourne-property-draft-v1.md` word for word. Change wording only with Ben's sign-off.
- Dropped from the live page (15915): "hundreds of couples", "recognised specialists" and "specialist valuation" (D-05), "$100,000+" and "$1 to 2 million" (D-02), fixed timeframes, the four-step process and section 75(2), consent orders as a "public record", "Our Recommendation", "we are expanding our services to Melbourne", every em dash.
- The law is stated as at 10 June 2025 (restructured section 79 and 90SM, family violence, wastage, liabilities, housing children, companion animals). Post-separation financial agreements are sections 90C, 90D and 90UD (the hand-off's "90UC" was corrected).
- No duty figure (D-02). No office level (Q-4). Anastasia is Partner (D-26), "more than a decade" (Ben, 3 Dec). Tash's Doyle's listing is worded as Sydney. No Melbourne mediator named (Q-11), no section 60I claim (D-13). No quick exit (D-07). No Law Institute of Victoria logo (Q-16).

### Testing done (3 Dec 2026, prototype)
1440px and 390px: no horizontal overflow, one H1, valid JSON-LD (5 nodes), no console errors, no quick exit, all 126 reveal and clip elements appear after a scroll sweep. Both tables scroll inside their containers at 390px (340px wide, 560px and 640px content). City-aware nav: no `/sydney/` link in the header or menu except the city switch, and no `/sydney/` link in the body. FAQPage text matches the visible answers exactly. Twin test on the built prototype (main content, review notes excluded, names neutralised, five-word shingles): **3.1%** against `property-settlement-sydney.html`, 4.7% against the Melbourne prenup page, 6.1% against the Melbourne hub (limit 30%).

### Open items before go-live
1. **Tash (legal review):** every yellow note: the Quick answer; time limits and leave (section 44); the restructured section 79 and 90SM and the five-row table; consent orders and sections 90C, 90D and 90UD, setting aside (79A, 90K); Part VIIIB; Duties Act 2000 (Vic) section 44 and whether an order or agreement is needed; family violence, the exclusion condition and the pre-action exemption; section 90SB, 90SK and Victorian registration; Wills Act sections 13 and 14 and super nominations; Family Law Rules 2021 rule 4.01 and Schedule 1; the court steps and Dandenong; two states; all 12 FAQ answers.
2. **Ben / Anastasia:** the property description and "Clients value..." in the lead card; "we will go at your pace" in `#safety`; the two-office sentence in `#two-states`; wills mention.
3. **Ben and Chad:** the costs sentence and the fees FAQ (D-02).
4. **D-68:** the Bourke Street photograph's licence.
5. **D-28:** the two Victorian articles; their cards and sentences appear once live.
6. **Q-3:** `/consent-orders/` still goes to `/sydney/consent-orders/`. Victorian consent orders searches now have a home here.
7. **Hub change** (routing card text) and the Sydney page's two review notes (D-69).

---

## Sydney prenuptial agreements: build notes
**Built 23 Nov 2026 · Prototype: `prenuptial-agreements-sydney.html` · Copy: `sydney-prenup-draft-v1.md` · Decision D-57 (D-40 in the Claude Design copy; see the numbering note in `DECISIONS.md`)**

Forked from the property settlement (Sydney) page, with the Sydney header, accreditations, mid-page prompt, location toggle and enquiry form. **No new components.** A NSW rewrite, not a city swap of the Melbourne page: the local substance is wills under the Succession Act 2006 (sections 12, 13 and 95), notional estate, relationship registration, the Property (Relationships) Act, Duties Act section 68 and the Sydney and Parramatta registries.

### URL, title and meta
| Item | Value |
|---|---|
| URL | `/sydney/prenuptial-agreements/` (`sydneyPrenups` in the routes file). 301s from `/prenuptial-agreement-sydney/` (WP 8427) and `/prenuptial-agreements/`, one hop each, already in `REDIRECT-MAP.csv` |
| Title tag | `Prenup Lawyers Sydney \| Prenuptial Agreements & BFAs \| Nolan` (60 characters) |
| Meta description | `Bringing a home, business or family trust into a marriage? In NSW, marrying can also cancel your will. Our Sydney team helps you plan both properly.` (148 characters) |
| H1 | `Prenups and binding financial agreements in Sydney` |
| Breadcrumb | Home / Sydney / Prenups and binding financial agreements. Byline: written and reviewed by Tash Nolan, Principal · updated November 2026 |
| Homepage | The prenup card's link text is now "Prenup lawyers in Sydney" (was "Learn more"). Homepage title unchanged |

### Section map
As the draft: Hero · Breadcrumb and byline · Quick Answer · Accreditations · `#help` · guide (`#when`, `#law`, `#hold`, `#will`, `#notional`, mid-page prompt, `#defacto`, `#trusts`, `#duty`, `#outside`, `#handed`, `#cost`, `#process`, `#court`) · Your lawyers · Melbourne toggle and related reading · Rooms image · `#faq` (12) · `#book`.

### Schema
`WebPage` (Tash as author and `reviewedBy`, `dateModified` 2026-11-23) · `BreadcrumbList` · `LegalService` `/sydney/family-law/#office` (repeated, as on the property page) · `Service` "Binding financial agreements", alternateName "Prenuptial agreements", `areaServed` New South Wales · `Person` Tash (the property page's awards) · `FAQPage` read from the visible answers. No `priceRange`, no `alumniOf`.

### How it was built
`tools/convert-prototype.mjs --notes`, then by hand: the shared `MidPrompt` (eyebrow "Every situation is different", topic BFA) and `CtaBand`. `CtaBand` gained optional `promises`, `topics` and `stages`, so this page's four promises, five topics ("A prenup or binding financial agreement", "I've been asked to sign one", "Wills alongside an agreement", "Fees and how this works", "Something else") and three stages ("A wedding date is set", "Moving in or registering", "Just exploring") use the one form; every other page is unchanged. The page's own trust ribbon is left to the footer. Tash's photo is `images.tashSmall` (the prototype used a silhouette). The BFA article link comes from the routes file (the prototype guessed its slug). All 23 review notes show on staging only.

### Content and compliance decisions (do not undo)
- Copy is `sydney-prenup-draft-v1.md` word for word (checked by script, every sentence present). The prototype adds a few short labels the draft did not give (fact-strip sub-lines, Quick answer heading, table caption, related reading sub-lines, FAQ heading); each has a CHECK note for Ben.
- No fees or figures (D-02), no "specialist" (D-05), no quick exit (D-07), no office level. Thorne v Kennedy is the reason for the timing advice; no promised timeframes.
- **Hero image:** a placeholder for a real or commissioned photograph of a Sydney couple aged about 45 or over (Ben, 23 Nov; D-57). It is marked `data-placeholder`, so a production build refuses to run until it is replaced.

### Testing done (23 Nov 2026, local build)
1440 and 390px: no overflow, one H1, valid JSON-LD, no console errors, all 123 reveal and clip elements appear; height within 46px of the prototype at 1440. No overflow at 320, 381, 900, 901, 1320 and 1321px. Twin test 5.9% against Melbourne (limit 30%). Nav check ok (85 pages). Redirect test: both old URLs reach the page in one 301; the only failures are the known footer links to `/fees/` and `/disclaimer/`.

### Open items before go-live
1. **Tash (legal review):** every yellow LEGAL REVIEW note, especially the section 90 table, 90G and 90K, Thorne v Kennedy, Succession Act sections 12, 13, 57, 74 to 80 and 95, section 90SB and NSW registration, Duties Act section 68, section 90F, the registry wording, and all 12 FAQ answers.
2. **Ben and Chad, checks:** "nearly 17 years"; that she leads BFAs and is happy to be named for wills; whether the firm prepares wills and holds originals; "can act for" or "regularly acts for" the partner asked to sign; whether Jessica Swain appears beside Tash; the new short labels above.
3. **The hero photograph** (Chad to confirm the brief).
4. Q-3 (`/consent-orders/`) is unchanged by this page.

---

## Sydney divorce: build notes
**Built 27 Nov 2026 · Prototype: `sydney-divorce-lawyer.html` · Copy: `sydney-divorce-draft-v1.md` · Decisions D-58 and D-59**

> The hand-off's own build notes section (`BUILD-NOTES-divorce-section.md`) and `DECISIONS-additions-divorce.md` were not in the upload. This section was written by Claude Code from the draft, the prototype and the build. Replace or merge it when those files arrive.

Forked from the Sydney prenup page, with the Sydney header, accreditations, mid-page prompt and enquiry form, and the Sydney hub's second lawyer card for Jessica. **No new components.** No location toggle: there is no Melbourne divorce page. Written on the law from 10 June 2025 (D-59).

### URL, title and meta
| Item | Value |
|---|---|
| URL | `/sydney/divorce-lawyer/` (`sydneyDivorce` in the routes file). 301s from `/divorce-lawyer/` (WP 8327) and `/divorce/`, one hop each, already in `REDIRECT-MAP.csv` |
| Title tag | `Divorce Lawyers Sydney \| Nolan Family Law & Mediation` (52 characters) |
| Meta description | `Divorce ends a marriage but settles nothing else, and it starts a 12 month clock on property claims. Our Sydney family lawyers help you with both.` (146 characters) |
| H1 | `Divorce lawyers in Sydney` |
| Breadcrumb | Home / Sydney / Divorce (the routes file label is now "Divorce"). Byline: written and reviewed by Tash Nolan, Principal · updated November 2026 |
| Homepage | The "Separation & Divorce" card keeps "Learn more" (to the hub) and gains "Divorce lawyers in Sydney →". Homepage title and H1 unchanged (D-33) |

### Section map
As the draft: Hero · Breadcrumb and byline · Quick answer · Accreditations · `#help` · guide (`#what`, `#eligible`, `#oneroof`, `#short`, `#apply`, mid-page prompt, `#children`, `#hearing`, `#clock`, `#lawyer`, `#how`) · Your lawyers (Tash, then Jessica) · Related reading · Rooms image · `#faq` (12) · `#book`.

### Schema
`WebPage` (Tash as author and `reviewedBy`, `dateModified` 2026-11-27) · `BreadcrumbList` (Home > Sydney > Divorce) · `LegalService` `/sydney/family-law/#office` (repeated, as on the other Sydney service pages) · `Service` "Divorce", alternateName "Divorce applications", provider the office `@id`, `areaServed` New South Wales · `Person` Tash (`/our-team/tash-nolan/#person`) · `Person` Jessica (`/our-team/jessica-swain/#person`, the Sydney mediation page's node) · `FAQPage` read from the visible answers. No `priceRange`, no `alumniOf`.

### How it was built
`tools/convert-prototype.mjs --notes`, then by hand: the shared `MidPrompt` (eyebrow "Every situation is different", topic divorce) and `CtaBand` with this page's four promises, six topics ("Applying for a divorce", "I've been served with a divorce application", "Property and money after separation", "Arrangements for our children", "Fees and how this works", "Something else") and three stages ("Separated 12 months or more", "Separated recently", "Just exploring"). Hero is the homepage's lobby photo (`lobby-of-25-bligh-street-sydney-b488661d.webp`); Tash is `images.tashSmall`; Jessica is `images.jessica` through `Picture`, as on the hub. The converter's three new copies of those photos were deleted. The trust ribbon is the footer's. All 20 review notes show on staging only.

### Links added elsewhere
- **Homepage:** second link on the "Separation & Divorce" card (above).
- **Three articles** link here with the anchor "divorce lawyers in Sydney", from `scripts/lib/added-links.mjs`, which `npm run import` applies after cleaning each article (and warns if an article has changed so a link cannot be placed). The checklist article's existing words "experienced divorce lawyers in Sydney" became the link. The other two had no such words, so each gained one new sentence, after a paragraph near its end: "Our page for divorce lawyers in Sydney explains how we help with the application and with everything a divorce leaves open." **Ben to approve that sentence.**
- **D-12 (mediation):** `/role-of-the-mediator/` and `/how-to-prepare-for-mediation/` now link to `/sydney/mediation/` with the anchor "family law mediation in Sydney", each through one new sentence: "Our page on family law mediation in Sydney explains how mediation works with our Sydney team, and what it involves." **Ben to approve.**
- **Article corrections (D-59, D-02):** `/the-divorce-process-explained/` (counselling certificate, attendance and the $865 fee) and `/separation-checklist-melbourne/` (reconciliation) are corrected by `scripts/lib/article-fixes.mjs`, which the import applies after cleaning, so a re-import cannot undo them. Only those passages change, using the divorce page's approved copy. Every correction and every new sentence is listed in a review note at the top of the article on staging (the article template now shows an article's `reviewNotes`).
- **D-59 on the hubs:** see D-59. The city hub template gained optional review notes on guide sections (`notes`) and FAQ answers (`note`), using the existing `ReviewNote`, so each change carries its LEGAL REVIEW note.

### Content and compliance decisions (do not undo)
- Copy is `sydney-divorce-draft-v1.md` word for word (checked by script, every sentence present). The prototype adds short labels the draft did not give (fact-strip sub-lines, Quick answer heading, related reading heading and sub-lines); each has a CHECK note for Ben.
- Current law only (D-59). No fees or figures (D-02), no "specialist" (D-05), no quick exit (D-07), no promised timeframes.
- Jessica's card links her name, as the hub's second card does, rather than a separate "Read Jessica's profile" link (the draft's wording; the prototype follows the hub).

### Testing done (27 Nov 2026, local build)
1440, 390 and 320px: no overflow, one H1, valid JSON-LD (WebPage, BreadcrumbList, LegalService, Service, two Person, FAQPage), no console errors, all 103 reveal and clip elements appear; height within 105px of the prototype at 1440 (the prototype carries its own header and ribbon). The homepage, both hubs and the divorce process article pass the same check at all three widths. Twin test: no Melbourne twin; 3.8% against the Sydney hub, and the hubs pair is 47.5% after the D-59 changes (limit 50%). Nav check ok (85 pages). Redirect test: `/divorce-lawyer/` and `/divorce/` (with and without the slash, any case, query string kept) reach the page in one 301; the only failures are the known footer links to `/fees/` and `/disclaimer/`.

### Open items before go-live
1. **Tash (legal review):** every yellow LEGAL REVIEW note on the page, especially sections 39(3), 44(3), 48, 50, 55 and 55A, the one-roof affidavits, service periods and substituted service, rule 15.15 and section 98A, Succession Act section 13, and all 12 FAQ answers. Also the four D-59 notes on the hubs.
2. **Ben, checks:** the new short labels; Jessica's wording; that the firm acts on simple divorce applications; the article sentence above; the Melbourne hub's rewritten "Do I have to go to court" answer; whether the two client videos from page 8327 come back.
3. **Tash:** the three corrections to `/the-divorce-process-explained/` and the one to `/separation-checklist-melbourne/` (notes at the top of each article on staging). Also flagged there, unchanged: "a Divorce Order will be sent to you" (orders are now downloaded from the Portal). The live WordPress articles still carry the old wording until launch.
4. The missing hand-off files: `BUILD-NOTES-divorce-section.md`, `DECISIONS-additions-divorce.md`, `sydney-divorce-gsc-baseline.csv`.

---

## Sydney de facto relationships: build notes
**Designed and built 27 Nov 2026 · Prototype: `sydney-de-facto-relationship-lawyer.html` · Copy: `sydney-de-facto-draft-v1.md` · Decisions D-60 to D-62**

Forked from the Sydney divorce page, with the Sydney header and phone strip (D-30, D-49), accreditations, routing cards, sticky "On this page", mid-page prompt, both lawyer cards with Tash's and Jessica's real photos, related reading cards, FAQ, enquiry form, trust ribbon and footer. The location toggle is the hubs' existing card. **No new components.**

**Current law.** Property and maintenance follow the Family Law Act as amended on 10 June 2025 (Family Law Amendment Act 2024): economic effect of family violence, children's housing needs, companion animals, statutory duty of disclosure. Part VIIIAB applies these to de facto couples.

### URL, title and meta
| Item | Value |
|---|---|
| URL | `/sydney/de-facto-relationship-lawyer/` (`sydneyDeFacto` in the routes file, already a carry-over at this URL). One 301 from `/de-facto-relationship-lawyer/` (WP 8287), already in `REDIRECT-MAP.csv`, option B |
| Title tag | `De Facto Relationship Lawyers Sydney \| Nolan Family Law` (55 characters) |
| Meta description | `Separated, never married, and unsure what you're entitled to? A two year time limit applies. Our Sydney de facto lawyers explain where you stand.` (145 characters) |
| H1 | `De facto relationship lawyers in Sydney` |
| Breadcrumb | Home / Sydney / De facto relationships. Byline: written and reviewed by Tash Nolan, Principal · updated November 2026 |
| Homepage | The "Separation & Divorce" card keeps "Learn more" to `sydneyHub` and the divorce link (D-58), and gains "De facto relationship lawyers in Sydney →" to `sydneyDeFacto` (`src/site/pages/home/content.tsx`). Homepage title and H1 unchanged (D-33) |
| Article | `/the-family-court-and-de-facto-relationships/` gets one link to this page with the anchor "de facto relationship lawyers in Sydney" (D-12 pattern), added in the import step |
| Location toggle | "In Victoria instead?" to `articleDeFactoVictoria`, rendered only when that route is live (D-61) |

### Section map
Hero · Breadcrumb and byline · Quick answer · Accreditations · `#help` (six routing cards, one of them a safety card) · guide (`#status`, `#whichlaw`, `#claim`, `#evidence`, mid-page prompt, `#property`, `#deadline`, `#maintenance`, `#children`, `#agreements`, `#wills`, `#how`) · Your lawyers (Tash, then Jessica's second card, wording as the divorce page) · Location toggle and related reading (six cards) · Rooms image · `#faq` (12) · `#book` · Trust ribbon · Footer.

### Schema
`WebPage` (Tash as author and `reviewedBy`, `dateModified` 2026-11-27) · `BreadcrumbList` · `LegalService` `/sydney/family-law/#office` · `Service` "De facto relationships", alternateName "De facto lawyers", "Defacto lawyers", "De facto separation lawyers", `areaServed` New South Wales · `Person` Tash (the divorce page's node, `knowsAbout` led by "De facto relationships") · `Person` Jessica (`/our-team/jessica-swain/#person`) · `FAQPage` with all 12 questions, worded as on the page. No `priceRange`, no `alumniOf`.

### How to build it
- Reuse the divorce page's components exactly: `MidPrompt` (eyebrow "Every situation is different", topic De facto), `CtaBand` with this page's `promises`, `topics` and `stages`, the routing cards, the related reading grid, the FAQ list and Jessica's second card. The location toggle is the city hubs' toggle card.
- Form: promises "Run a conflict check before anything else", "Look at whether you were de facto, and whether a claim can be made", "Check the dates, and the two year deadline", "Tell you how our fees work, and put an estimate in writing". Topics: "De facto separation and property" (`defacto`, pre-selected), "Whether we were in a de facto relationship" (`status`), "A former partner has made a claim against me" (`claimed`), "Arrangements for our children" (`children`), "Fees and how this works" (`fees`), "Something else" (`other`). Stages: "Already separated" (`separated`), "Thinking about separating" (`considering`), "Just exploring" (`exploring`, default). Add the new topic values to the enquiry schema if it needs them.
- `#claim`: the four gateways are four paragraphs, each opening with its first sentence in bold (the divorce page's `<strong>` pattern), not a list.
- Images: hero is the 25 Bligh Street entrance (`public/images/entrance-to-25-bligh-street-sydney-552a47f9.webp`, 768 × 512; Ben may supply a larger original); Tash is `images.tashSmall`; Jessica is `jessica-swain-partner-160`; the rooms band is the divorce and prenup pages'. Nothing new, no placeholders.
- Hero, mid-page and both `#book` routing cards carry `data-cta-position` (hero, mid) where the divorce page does, and set the topic to `defacto`. "Talk to us about costs." in the last FAQ sets `fees`.
- Header: no `aria-current` (de facto is not a nav item). Footer unchanged.
- Copy is `sydney-de-facto-draft-v1.md` word for word. The prototype adds a few short labels the draft did not give (fact-strip sub-lines, Quick answer heading, related reading heading and sub-lines, FAQ heading, form options); each has a CHECK note.

### Content and compliance decisions (do not undo)
- No fees or figures (D-02), no "specialist" (D-05), no quick exit (D-07), no office level in copy, no unverified claims. "Parenting arrangements" in body copy.
- Time limits get one paragraph and link to `/sydney/family-law/#timelimits`; property detail links to the property page; agreements for couples moving in link to the prenup page's `#defacto` (D-60).
- The safety routing card follows the child custody page's wording ("In an emergency, call 000"). Gentle tone throughout.
- The two client videos on page 8287 are left out (no video component; consent and currency unknown).
- "De facto" two words everywhere except once in `#status` and in schema (D-62).

### How it was built (27 Nov 2026)
`tools/convert-prototype.mjs --notes`, then by hand, as the divorce page: the shared `MidPrompt` (eyebrow "Every situation is different", topic `defacto`) and `CtaBand` with this page's promises, topics and stages; the hero is the existing `entrance-to-25-bligh-street-sydney-552a47f9.webp`, the rooms band the existing Bligh Street rooms file, Tash `images.tashSmall`, Jessica `images.jessica` through `Picture`. The converter's eleven new image copies were not kept. The trust ribbon is the footer's. All 21 review notes show on staging only (one note reworded from "Never \"specialist\"" to "Wording follows D-05", because the rule check reads notes too). The Victoria card is in the page behind `isLive("articleDeFactoVictoria")`, so it is not rendered until that article is imported (D-61).
- **Enquiry form:** the enquiry route accepts any topic and stage value (cleaned, up to 60 characters), so `defacto`, `status` and `claimed` needed no schema change. The topic buttons use the shared `data-pick-topic` handler.
- **Article back-link:** `scripts/lib/added-links.mjs` inserts one new sentence after the conclusion paragraph that starts "There are a range of factors": "Our page for de facto relationship lawyers in Sydney explains whether a claim can be made in NSW, how long you have to make it, and how we help." The article had no such words to wrap. **Ben to approve the sentence.** Applied to the imported article now, and by `npm run import` from here on.
- **Scripts:** `check-hardcoding.mjs`, `generate-decisions.mjs`, `convert-prototype.mjs` and `make-responsive-image.mjs` now find the repo with `fileURLToPath`. Before, a checkout in a folder with a space in its name made the rule check pass on 0 files and the converter write to a `%20` folder.

### Testing done (27 Nov 2026, local staging build)
1440, 390 and 320px: no horizontal overflow, one H1, valid JSON-LD (WebPage, BreadcrumbList, LegalService, Service, two Person, FAQPage), FAQPage's 12 questions match the 12 on the page, every in-page anchor resolves, no broken images, title, 145-character description and self-referential canonical as above, no `aria-current` in the header. Copy checked against the draft sentence by sentence (the only misses were slot labels and sentences split around links). Twin overlap (built pages, `test:twins` method): 5.1% against the Sydney hub, 3.6% Sydney prenups, 2.8% Sydney property, 8.5% Sydney divorce, 4.3% the Melbourne hub; `npm run test:twins` has no Melbourne de facto twin to pair it with. Nav check ok (85 pages). Redirect test: `/de-facto-relationship-lawyer/` (with and without the slash, any case, query string kept) reaches the page in one 301; the only failures are the known footer links to `/fees/` and `/disclaimer/`. Homepage card and article link render. **Not checked:** the reveal sweep and console errors at each width (Playwright is not installed on this machine, and the in-app browser was hidden, so reveals did not fire there for this page or the divorce page). Run `node tools/check-page.cjs` on staging.


### Open items before go-live
1. **Tash (legal review):** every yellow LEGAL REVIEW note, especially sections 4AA, 44(5) and (6), 90RD, 90SB, 90SE, 90SF, 90SK, 90SM as amended, 90UB to 90UD and 90UJ, the referral and the 1 March 2009 start, the Property (Relationships) Act 1984, Relationships Register Act 2010 registration, companion animals, and Succession Act sections 12 and 13. All 12 FAQ answers.
2. **Ben and Chad, checks:** the safety card (and 1800RESPECT); that the firm acts for respondents in de facto claims; the new short labels and form options; Jessica's card wording (shared with divorce); a larger entrance photo.
3. **Homepage card link, article back-link and the Victoria toggle** as above.

---

## Melbourne child custody: build notes
**Built 3 Dec 2026 · Hand-off: `docs/Melbourne child custody page build.zip` (prototype `Child Custody Melbourne.dc.html`, `README.md`, `REVIEW_NOTES.md`) · Legal review by Tash still open**

Built in the layout of the Melbourne prenups page, with the Melbourne header and phone strip (D-30, D-49), accreditations, routing cards, sticky "On this page", the shared `MidPrompt` and `CtaBand`, Anastasia's and Tash's existing photos, related reading, FAQ, trust ribbon and footer. **No new shared components.** The hand-off's design-system pieces were mapped to the site's own: Button and PhoneLink to the site buttons and `PhoneLink`, Callout to the safety panel used on the Sydney mediation and property pages, FAQAccordion to the `<details>` list, ConsultationForm to `CtaBand`, the fortnight figure and court steps to the Sydney child custody page's patterns (Home A navy, Home B light blue, numbered circles).

### URL, title and meta
| Item | Value |
|---|---|
| URL | `/melbourne/child-custody-lawyer/` (`melbourneChildCustody`, now a designed page instead of the carry-over). The old `/melbourne-family-law/child-custody-lawyer-melbourne/` 301s here in one hop (already in `REDIRECT-MAP.csv`) |
| Title tag | `Child Custody Lawyers Melbourne \| Parenting Orders \| Nolan` |
| Meta description | `Separating and worried about the children? Without a clear plan, arrangements drift or a court decides. Our Melbourne team helps you agree what works.` |
| H1 | `Child custody and parenting lawyers in Melbourne` |
| Breadcrumb | Home / Melbourne / Child custody and parenting (route label changed to match). Byline: written with Anastasia Simes, Partner · reviewed by Tash Nolan, Principal · updated December 2026 |

### NAP
Every office detail comes from `src/config/offices.ts`: header strip, buttons, mid-page prompt, `#how`, Anastasia's card, the CTA band, footer and schema all show the Melbourne office (385 Bourke Street, (03) 9088 8889) first. **The hand-off's footer data listed Sydney as "Level 8, 1 Bligh Street, (02) 9232 2955". That is wrong and was not used**; the footer reads the config (Suite 3, Level 22, 25 Bligh St, (02) 8014 5885), as the hand-off asked. The enquiry form is sent as a Melbourne enquiry, topic pre-selected to "Arrangements for my children" (`children`), and already asks "Is it safe for us to leave a message?".

### Schema
`WebPage` (Anastasia `author`, Tash `reviewedBy`, `dateModified` 2026-12-03) · `BreadcrumbList` · `LegalService` for the Melbourne office (from the config) · `Service` "Child custody and parenting arrangements" · `Person` Anastasia · `FAQPage` with all 12 questions, read off the visible FAQ.

### Rule check change
`scripts/check-hardcoding.mjs` now also allows `tel:` links to Safe Steps (1800 015 188) and the Family Relationship Advice Line (1800 050 321), alongside 000 and 1800RESPECT. They are support services, not office numbers.

### Testing done (3 Dec 2026, local production build)
`npm run check`, `typecheck` and `build` pass. `tools/check-page.cjs` at 1440, 390 and 320px: no horizontal overflow, one H1, valid JSON-LD, no console errors, every reveal fires. `test:twins` 2.0% against the Sydney child custody page (limit 30%). `test:nav` ok; the header marks "Protecting my children" current and "Also in Sydney" links to `/sydney/child-custody-lawyer/`.

### Open items before go-live
1. **Tash (legal review):** every LEGAL REVIEW note (17 items in `REVIEW_NOTES.md`, shown as yellow notes on staging only).
2. **Ben, checks:** routing card 3 wording; "something we help families with often" (Melbourne to Sydney moves, confirm with Chad); "applying, responding, or seeking urgent orders"; Anastasia's "more than a decade" and "children's interests at the centre"; the fees FAQ's estimate promise. The "safe to leave a message" check is answered: the shared form has it.
3. A larger original of Anastasia's portrait (the hub's 450px file is used, as on the prenups page). Official badge artwork is already the site's.

---

## Redirects and URL safety: build notes
**Added 10 Nov 2026 · Source: `REDIRECT-MAP.csv` · Decisions D-18 and D-19 in `DECISIONS.md`**

The firm has spent a year building these rankings. The rule for launch is simple: **no URL that Google knows about may return a 404, and every redirect is one hop.**

### The map
`REDIRECT-MAP.csv` holds 115 rows: both live sitemaps, every URL with impressions in 12 months of Search Console, and safety nets for paths the prototypes link to. Columns:

| Column | Meaning |
|---|---|
| `old_path` | The URL path as it exists (or existed) on the live site |
| `type` | page, article, profile, theme demo, file or prototype path |
| `status_today`, `redirects_to_today` | What the live site does now (checked 10 Nov 2026) |
| `gsc_clicks_12m`, `gsc_impressions_12m` | Search Console, Nov 2025 to Oct 2026 (blank = under 30 impressions) |
| `option_a_action`, `option_a_target` | Fallback only: today's URLs, used if the redirect test fails at go/no-go (`URL_MODE=A`) |
| `option_b_action`, `option_b_target` | **Launch setting** (decided 12 Nov, D-23): service pages move to `/sydney/` and `/melbourne/` |
| `notes` | Why, and anything to confirm |

Actions: `KEEP` (serve a 200 at the same path) · `KEEP (noindex)` · `301` (permanent, to the target) · `410` (gone) · `NEW PAGE`.

### How to build it
1. **One source of truth.** Generate the platform's redirect rules from the CSV at build time (for example Next.js `redirects()` or middleware, or the host's redirect file). Don't hand-copy rules. A setting such as `URL_MODE=A|B` picks which pair of columns applies, so a later move to option B is a configuration change.
2. **Routes come from the same config.** The nav, footer, internal links, canonicals, breadcrumbs, schema `@id`s and the XML sitemap are all generated from the routes config, so they can't point at a URL that redirects.
3. **Trailing slashes.** WordPress URLs end in `/`. Keep `trailingSlash: true` and make `/path` → `/path/` a single 301, never a chain.
4. **Host and protocol.** `http://`, `nolanlawyers.com.au` (no www) and `http://www.` must each reach `https://www.nolanlawyers.com.au/...` in one hop, combined with any path redirect. That means one hop in total, not two.
5. **Keep query strings** through redirects (UTM tags from Google Ads and the Google Business Profile depend on it).
6. **Media.** Images and PDFs live under `/wp-content/uploads/...`, and Google Images and old links point there. If WordPress is switched off, serve those files at the same paths, or proxy or redirect `/wp-content/uploads/*` to wherever they now live.
7. **Sitemap at launch** lists only `KEEP` pages that are indexable. No redirecting URLs, no `/lp/`, no `/thanks-enquiry/`, no theme demo pages. (The live sitemap gets all of these wrong today.)
8. **410s** for the five theme demo pages, which contain placeholder "business plan consultant" text.

### Fixes the map already makes
- `/our-team/our-team/` currently redirects to Ashleigh Moran's profile (39 clicks in 12 months). It goes to `/our-team/`.
- The "Ultimate Divorce Checklist" PDF returns 404 but earned 26 clicks in 12 months. The map redirects it to the divorce checklist article. Restoring the PDF at its original path is better (question Q-10).
- `/mediation/` and the `/sydney/...` and `/melbourne/...` prototype paths redirect to the live pages under option A, so a stray prototype link can never 404.
- Recreates every existing redirect (`/child-custody-lawyer/`, `/parenting-agreements/`, `/property-settlements/`, `/prenuptial-agreements/`, `/prenuptial-agreement-melbourne/`, `/divorce/`, `/liam-terry/`, `/30-minute-consultation/`, `/30-minute-consultation-2/`), pointed straight at the final page.

### Before launch: Rank Math export
Rank Math may hold older redirects we can't see from outside, for example URLs that only appear in old backlinks. Ben will export them (WordPress → Rank Math → Redirections → Export) so they can be merged into the CSV (question Q-9).

### Tests (must pass at go/no-go)
Write a script, run on staging and again on launch morning, that reads the CSV and, for every row:
- `KEEP` → 200, a self-referencing canonical, and no `noindex` (except the two `KEEP (noindex)` rows, which must have it).
- `301` → exactly one 301, to the target, which returns 200.
- `410` → 410.
- Also: every URL in the old live sitemap returns 200 or a single 301; every URL in the new sitemap returns 200; nothing in the new sitemap redirects.

Keep the script in the repo so it can run again after option B, or after any future URL change.

Run beside it (both take the same `--base` and `--auth`):
- **Twin test (D-51):** `npm run test:twins`. Compares each Melbourne page with its Sydney twin (text of `<main>` only, city and state names neutralised, five-word shingles, Jaccard overlap). Limits: service pages 30%, city hubs 50%. Fails if a pair is over.
- **Nav check (D-49):** `npm run test:nav`. No `/sydney/` link in a Melbourne page's header or menu except the city switch (and the reverse); every header, strip, menu and footer link returns 200 with no redirect; each twin's city switch points at its twin and back. Links to pages not built yet are listed, not failed (none since 8 Dec, when `/fees/` and `/disclaimer/` were built).

### After launch
Watch Search Console daily for two weeks, then weekly for six: the Pages report (Not found, Page with redirect, Duplicate without user-selected canonical), and clicks for the homepage, the team profiles and the service pages against the baseline in `DECISIONS.md`. Any new 404 with impressions gets a redirect and a row in the CSV.

---

## Build log (Claude Code)
**Started 12 Nov 2026 · Branch `claude/affectionate-fermat-700uux` · Earlier versions of this file are in the git history**

How the build is organised is in the repo's `README.md`. Tracking set-up is in `docs/tracking.md`.

### Built (12 Nov 2026)
| Step | Status |
|---|---|
| Housekeeping | September false start parked in `_archive/` (removed 14 Nov; still in the git history) |
| Project set-up | Next.js 16 in the repo root. Staging is `noindex` (header and robots.txt) and password-protected by `STAGING_USER` / `STAGING_PASSWORD`. **Vercel project not yet created (needs Ben)** |
| Routes file | `src/config/routes.ts`, `URL_MODE=B`. One page route serves every URL from it, so switching mode renames nothing |
| Office config | `src/config/offices.ts`. Melbourne has no level (Q-4) |
| Redirects | Generated from `REDIRECT-MAP.csv` into one handler: host, slash, case and path in a single 301, query string kept, 410 for the five theme demo pages. The build fails if the map and the routes file disagree (both modes currently agree) |
| Redirect test | `npm run test:redirects`. Run locally only so far. All redirect mechanics pass. The remaining failures are three pages that do not exist yet (below) |
| Site shell | Header with the D-30 phone strip, phone link and Call button (no overflow at 320, 381, 390, 900, 901, 1100, 1320, 1321, 1366, 1440px); mobile menu; footer; PhoneLink; GTM (one container); scroll reveal with the sweep; CTA band; enquiry form; schema generator |
| Templates | Inner-page blocks, article, profile, carry-over |
| Pages | Homepage, Sydney child custody, Sydney mediation, Sydney property settlement, Melbourne hub. Each passes at 1440px and 390px: no overflow, one H1, valid JSON-LD, no console errors, every reveal appears |
| Import (D-35) | 37 articles, 24 profiles and 22 carry-over pages from WordPress, read-only. Report: `src/content/imported/import-report.json` |
| Generic pages | Our people, Resources and Contact, generated, with the live titles and descriptions, until their designs arrive |

### Built (14 Nov 2026): Sydney hub and the city hub template
| Step | Status |
|---|---|
| City hub template | One template, `src/site/templates/CityHubTemplate.tsx`; one entry per city in `src/site/city-hubs/`. Guide sections are a per-city list. Melbourne moved onto it: visible text, links and layout unchanged (checked against the previous build). See D-47 |
| Sydney hub | `/sydney/family-law/`, copy word for word from `sydney-family-law.html` (checked section by section, including the contents list and mid-page prompt). Six badges, Tash as lead with Jessica's card, Melbourne toggle, six guides, 12 FAQs |
| Images | Tash (from the 450px JPEG) and Jessica (from `mediation-assets/`) served as AVIF with WebP fallback at two widths (`tools/make-responsive-image.mjs`, `src/components/Picture.tsx`). Tash's hero uses `mix-blend-mode: multiply`. Badges are the optimised WebPs already in `public/images/` (identical artwork) |
| Schema | WebPage (Tash as author and reviewer), BreadcrumbList, LegalService `/sydney/family-law/#office` (the same `@id` the child custody, mediation and property pages and the homepage use) with six offers, Person for Tash (her profile's `@id`), FAQPage read from the visible answers. schema.org validator: 0 errors, 0 warnings |
| Tests | 1440 and 390px: no overflow, one H1, no console errors, all 95 reveal and clip elements appear. Header at 320, 390, 900, 901, 1320, 1321 and 1440px: no overflow, Sydney first. Lighthouse mobile (staging): performance 88, accessibility 100, best practices 100, SEO 69 only because staging is `noindex` (every other SEO audit passes). Redirect test: both old URLs pass every check; the run's only failures are links to the three pages below that do not exist yet |
| Redirect test | Now also fails if `REDIRECT-MAP.csv` ever loses the 301s from `/family-lawyer/`, `/family-law-services/` or `/melbourne-family-law/` |

### Built (22 Nov 2026): city-aware navigation, Melbourne mediation stub, twin test, Melbourne prenuptial agreements
| Step | Status |
|---|---|
| City-aware nav (D-49) | Header and mobile menu follow the page's city; city switch in the strip (≥1321px) and at the top of the menu. See the City hub template section. Header at 320, 381, 390, 900, 901, 1320, 1321 and 1440px on a Melbourne page, a Sydney page and the homepage: no overflow |
| Melbourne mediation (D-50) | `/melbourne/mediation/` in the generic inner-page template, copy expanded from the hub's mediation section, "Family mediation in Melbourne" in title and H1. Staging note for Q-11 and legal review. No mediator named, no section 60I claim. In the sitemap, the Melbourne nav and the hub's routing card |
| Melbourne prenuptial agreements | `/melbourne/prenuptial-agreements/`, replacing the carry-over. Converted from `prenuptial-agreements-melbourne.html` (`tools/convert-prototype.mjs --notes`), with the shared `CtaBand` (topic BFA, no stage question, "Book a consultation") and the shared `MidPrompt`, now pulled out of the hub template into `src/components/MidPrompt.tsx`. Visible text checked against `melbourne-prenup-draft-v2.md` by script, section by section: every sentence of copy present. Schema: WebPage (Anastasia author, Tash reviewer), BreadcrumbList, Service (provider the hub's office `@id`, areaServed Victoria), Person for Anastasia, FAQPage (12) read from the visible answers; no office node repeated, no `priceRange`, no `alumniOf`. 1440 and 390px: no overflow, one H1, valid JSON-LD, no console errors, all 102 reveal and clip elements appear. Full-page height matches the prototype within 1px |
| Hub change (D-54) | Melbourne hub's prenup routing card text is now "Binding financial agreements in Melbourne" |
| Review notes on staging | New `src/components/ReviewNote.tsx` shows the prototypes' yellow LEGAL REVIEW, CHECK and BEN notes on staging and renders nothing when `SITE_ENV=production`. The rule check allows the note colour in that one file only. The prenup page carries its 12 notes; the mediation stub carries one |
| Twin test (D-51) | `npm run test:twins`. Result 22 Nov (local build): prenuptial agreements 2.5% (was 89%), hubs 47.6%, child custody 7.5%, property settlement 2.3%, mediation 4.4%. All within limits |
| Nav check (D-49) | `npm run test:nav`: 85 pages, ok |
| Redirect map | Added `/collaborative-lawyer/` and `/collaborative-family-lawyer/`, 301 to `/sydney/collaborative-family-law/` in one hop (D-48) |
| Redirect test | Local build: 2,289 checks, 172 failed, every one a footer link to `/fees/` or `/disclaimer/` (not built yet). Both old prenup URLs (`/melbourne-family-law/prenuptial-agreement-melbourne/` and `/prenuptial-agreement-melbourne/`, with and without the slash) and `/collaborative-lawyer/` reach their pages in one 301 |
| "Quick answer" (D-56) | The name everywhere. The CHECK note about it is removed from the prototype and the draft |

### Built (23 Nov 2026): Sydney prenuptial agreements and a tidy-up
| Step | Status |
|---|---|
| Sydney prenuptial agreements (D-57) | `/sydney/prenuptial-agreements/`, replacing the carry-over. See the Sydney prenuptial agreements section. Homepage prenup card now reads "Prenup lawyers in Sydney" |
| `CtaBand` | Optional `promises`, `topics` and `stages`; defaults unchanged |
| Uploaded folder | `export/Sydney Prenup/` merged into `export/` and removed. Its `DECISIONS.md` was the Claude Design copy; its one new entry is D-57 here |
| Tidy | Removed duplicates and unused copies: the four CMYK room photos (the `-rgb` versions are used), the six badge source files and AIFLAM copy in `mediation-assets/` (optimised copies live in `public/`), an unused smaller copy of Anastasia's portrait, and a byte-identical copy of Jessica's photo (the mediation page now uses `jessica-swain-partner-400.webp`). All are in the git history |

### Built (27 Nov 2026): Sydney divorce
| Step | Status |
|---|---|
| Sydney divorce (D-58) | `/sydney/divorce-lawyer/`, replacing the carry-over. See the Sydney divorce section |
| Homepage | "Separation & Divorce" card gains "Divorce lawyers in Sydney →"; "Learn more" still goes to the hub |
| Articles | Three divorce articles link to the page with the anchor "divorce lawyers in Sydney", added in the import step (`scripts/lib/added-links.mjs`) |
| D-59 | Counselling rule replaced on both hubs (body and FAQ); Melbourne attendance FAQ rewritten; each with a LEGAL REVIEW note. Hub template: optional review notes on guide sections and FAQ answers |
| Article corrections | The divorce process article (old rules and the $865 fee, D-02) and the Melbourne separation checklist (reconciliation) corrected in the import step (`scripts/lib/article-fixes.mjs`); notes on staging. Article template shows `reviewNotes` |
| D-12 | Both mediation articles link to `/sydney/mediation/` with "family law mediation in Sydney" |
| Uploaded files | The prototype and copy draft are in `export/`. Three hand-off files were not uploaded (see the Sydney divorce section, open item 4) |

### Built (27 Nov 2026): Sydney de facto relationships
| Step | Status |
|---|---|
| Sydney de facto relationships (D-60, D-62) | `/sydney/de-facto-relationship-lawyer/`, replacing the carry-over. See the Sydney de facto relationships section |
| Homepage | "Separation & Divorce" card gains "De facto relationship lawyers in Sydney →"; "Learn more" and the divorce link unchanged |
| Article | `/the-family-court-and-de-facto-relationships/` links to the page with the anchor "de facto relationship lawyers in Sydney", added in the import step |
| Victoria toggle (D-61) | In the page, rendered only once `articleDeFactoVictoria` is live |
| Uploaded folder | The prototype, copy draft and Search Console baseline are in `export/`; D-60 to D-62 merged; this section added |
| Scripts | Four scripts now handle a repo path with a space in it |

### Built (8 Dec 2026): Melbourne property settlement
| Step | Status |
|---|---|
| Paperwork | Prototype, copy draft and Search Console baseline copied into `export/`. Build notes section added after the Melbourne prenup section. D-63 to D-66 (Melbourne child custody, 2 Dec) had never been merged into `DECISIONS.md`, so they went in first, as written, followed by D-67 to D-69: no renumbering needed |
| Page | `/melbourne/property-settlement/` (`melbourneProperty`, now live in the routes file), converted with `tools/convert-prototype.mjs --notes` and tidied to the Melbourne prenup page's structure: shared `MidPrompt` and `CtaBand` (topic Property, "Where are you up to?" shown, submit "Book a consultation"), the hub's photo files for Anastasia and Tash, every yellow note as `ReviewNote`. All anchor ids as in the prototype, including `#consent-vs-bfa` |
| D-28 articles | The two Victorian article cards and the one-sentence pointers in `#safety` and `#defacto` are left out of the HTML until each article is live (`isLive`, with `LiveLink` for the sentence links). Both URLs come from the routes file and match `REDIRECT-MAP.csv` |
| Bourke Street | Responsive set `bourke-street-entrance` (640 to 1600px, AVIF and WebP) made from the homepage's file and served with `Picture`. Licence still to confirm (D-68) |
| Hub | "Dividing property and assets" routing card text is now "Property settlement lawyers in Melbourne" (D-67). The inline link in `#property` is unchanged |
| Wording | Visible text checked against `melbourne-property-draft-v1.md` section by section (headings, Quick answer, In short boxes, tables, steps, FAQs, alt text, title, meta description, H1): no differences. FAQPage schema is read from `faq.ts` and matches the visible answers exactly |
| Tests | Typecheck, rule check and build pass. 1440 and 390px: no overflow, one H1, valid JSON-LD (WebPage, BreadcrumbList, Service, Person, FAQPage), no console errors, all 126 reveal and clip elements appear, no quick exit. Both tables scroll inside their containers at 390px (340px wide, 560px and 640px content). Twin test against the Sydney property page: 2.8%. Nav check passes. The redirect test's only failures are `/fees/` and `/disclaimer/`, not built yet (site-wide); the 301 from `/melbourne-family-law/property-settlement-melbourne/` passes |
| Tidy-up | The uploaded property bundle zip in `docs/` is removed (its contents are now in `export/`). The child custody zip stays: the build notes and that page's code cite it as the hand-off, and its prototype is not in `export/` |

### Built (8 Dec 2026): Fees, Disclaimer and launch loose ends
| Step | Status |
|---|---|
| Fees and Disclaimer (PR "Fees and Disclaimer pages") | `/fees/` and `/disclaimer/` live in the generic inner-page template, registered in the routes file and registry. New copy, drafts for Ben. Fees uses only what approved pages say about costs (D-02), with a CHECK note for Chad on the written estimate; Disclaimer builds on the footer note and the privacy policy, with a LEGAL REVIEW note for Tash on the whole page |
| `CtaBand` | Optional `bothOffices`: both numbers and addresses, and a "Which office?" choice the enquiry form sends as the office. Off by default; every other page unchanged |
| Sydney child custody (D-66) | Section 06 (`#rights`) replaced with Ben's wording, "Children at the centre", same component and anchor. LEGAL REVIEW note for Tash (sections 60B, 60CC(2) and (3), 68LA(5A)); **Tash must approve it before launch** |
| Review notes, no copy changes | Sydney child custody (D-66): the FAQ's "two to four months" and "12 to 18 months", and "We regularly help Sydney grandparents". Sydney property (D-69): "allow a couple of months", "about three to six months" and "Applications are regularly returned for technical problems". The Sydney property and child custody pages had no review notes in the build before this |
| Routing card rows | Branch `claude/serene-newton-pysfz9` (`1525438`, `05ebb3e`, 23 Nov) never reached main, and main still had uneven rows (Sydney child custody 4+1, property and mediation 3+1 at 1024px, Sydney prenups, divorce and de facto 4+2). The shared `data-route-cards` rule is reapplied by hand in `globals.css` and on every routing grid, including the pages built since. Now: one column on phones, two on tablets (an odd last card spans the row), four across for four cards and three across otherwise. Five cards (Sydney child custody) show 3+2 on desktop, as the original fix did |
| Review board | Sydney prenups note no longer asks Principal or Director (settled: Principal, D-57); the redundant `ASSUME_DESIGNED` entry is removed; new notes for Melbourne child custody, Fees and Disclaimer; Sydney child custody and property notes describe their new review notes |
| Images (Ben, 8 Dec: "all recommended") | The 7 placeholders replaced as above; no stock, no `data-placeholder` removed without its replacement. `SITE_ENV=production npm run build` passes |
| Tests | Local production build, `URL_MODE=B`: check, typecheck and build pass; `test:redirects` 2,349 checks, 0 failed; `test:twins` and `test:nav` ok; every changed page passes `tools/check-page.cjs` at 1440 and 390px |

### Left to do
**Updated 8 Dec 2026.**
- **Placeholder artwork: none left (8 Dec, Ben chose the recommended fixes).** Homepage hero is the Bligh Street lounge; the two "Who we act for" cards are text cards with a terracotta rule; the four partners box is gone and the two office photos are 260px tall; the closing band has no image. Sydney child custody and Sydney prenups use Tash's portrait in the hero (the prenups couple photograph replaces it once a real one exists, D-57). A production build now runs.
- **Bourke Street photo licence (D-68):** on the homepage (office gateway and "two offices" image) and the Melbourne property page's rooms slot. If not confirmed by the go/no-go, take it out of both.
- **Legal review (Tash):** the notes on every designed page, Sydney child custody section 06 above all, the whole Disclaimer, and Q-6. Melbourne mediation's whole page.
- **Ben to approve:** Fees and Disclaimer copy; the homepage meta description and the D-40 calls; Melbourne child custody copy (D-63).
- **Needs Ben:** enquiry destination (`ENQUIRY_WEBHOOK_URL`: until set, staging accepts enquiries and delivers them nowhere, production refuses them); GTM container (Q-12); Places API key and place IDs; Rank Math redirect export (Q-9, blocks the go/no-go); Melbourne office level (Q-4); "specialist" in imported profiles and pages (Q-14); consent orders (Q-3; the `/consent-orders/` redirect stays as it is); Q-10, Q-13.
- **Needs Chad:** the written estimate promise (CHECK note on Fees); who mediates in Melbourne (Q-11); Law Institute of Victoria membership (Q-16).
- **Four Melbourne articles (D-28):** their cards and inline links on the hub are hidden until each article is imported. They appear by themselves once it is.
- **Not yet tested:** host and protocol hops (needs the real domain; see D-36); Core Web Vitals; real phones. `URL_MODE=A` was tested end to end on 8 Dec (see the pull request).
- **Go/no-go test on staging:** `npm run test:redirects -- --base https://nolan-family-law.vercel.app --auth <user:password> --old-sitemap`, once both December pull requests are merged and deployed. Needs 100%.
- **`/wp-content/uploads/`:** only the files that imported content uses are copied. The WordPress library has 357 items. To decide: copy the rest, or keep them served from WordPress (Q-13).
- Mobile Largest Contentful Paint on both hubs is 3.5 to 3.7s on Lighthouse's slow-phone setting: the hero paragraph waits for its fade-in. Worth revisiting with the motion rules before launch.
- **January and February (D-22):** designed versions of Fees, Contact, Our People, Melbourne mediation, Domestic violence, Collaborative law, Consent orders and About. Each serves its generic or carry-over version at its final URL until then.

### Where the build differs from a prototype, and why
| Page | Difference | Why |
|---|---|---|
| Homepage | Title and H1 are the live site's. The prototype headline is the display line, not the H1 | D-33 |
| Homepage | New meta description (146 characters) | The prototype had none; the live one says "specialists" (D-05). **Ben to approve the wording** |
| Homepage | Header has the phone strip and Call button; header button says "Talk to us" and goes to the closing band | D-30. The prototype predates it |
| Homepage | Schema adds WebSite, WebPage and FAQPage to the two LegalService nodes; Melbourne has no level | D-17 firm-level signals; D-11; Q-4 |
| Homepage, child custody, Melbourne | Review sections show live Google data, or nothing at all without an API key. No stand-in quotes, numbers or "loads here" boxes | D-37. Homepage line under the rating now reads "Every review here is a verified Google review, shown as it was written." (the prototype's sentence made a claim about every review) |
| Child custody | No quick exit | D-07 |
| Child custody | "We have helped hundreds of Sydney families…" is now "We help Sydney families…" | Open item 2 (unverified), same rule as the property page. **Ben to confirm or restore** |
| Child custody | Review section uses the three-card layout, not the single rotating quote | One shared live component |
| Child custody | FAQPage schema lists all 10 questions; BreadcrumbList and FAQPage have `@id`s | Generated from the visible FAQ |
| Mediation | Header button says "Talk to us", not "Book a mediation" | Header width gotcha, and D-30 needs the room |
| Property | Tash's photo is `tash-mediation.png` | The prototype used a silhouette |
| Melbourne hub | Four guide cards and four inline links hidden; "Spousal maintenance" left out of the schema's offer catalog | D-28: those articles do not exist yet |
| Sydney prenups | Hero shows a marked placeholder for the couple photograph | D-57; production build blocked until replaced |
| Sydney prenups | Tash is "Principal", as everywhere on the new site (Ben, 23 Nov; her live profile says "Director") | D-57 |
| Sydney prenups | Tash's photos are `images.tashSmall`, not the prototype's silhouette | As the property page |
| Sydney prenups | Mid-page prompt and consultation band are the shared components; the page's trust ribbon is the footer's | Reuse, don't fork |
| Sydney prenups | The BFA article card links to its real URL from the routes file | The prototype guessed the slug |
| Sydney divorce | Hero is the homepage's lobby photo file, not a new copy; Tash and Jessica use the shared photo files | One file per image |
| Sydney divorce | Mid-page prompt and consultation band are the shared components; the page's trust ribbon is the footer's | Reuse, don't fork |
| Sydney divorce | Jessica's card links her name, not "Read Jessica's profile" | The prototype follows the hub's second card |
| Sydney de facto | Hero, rooms band, Tash and Jessica use the shared photo files | One file per image |
| Sydney de facto | Mid-page prompt and consultation band are the shared components; the page's trust ribbon is the footer's | Reuse, don't fork |
| Sydney de facto | Jessica's card links her name, not "Read Jessica's profile" | As the divorce page |
| All | `/our-people/`, `/privacy`, `/contact`, `/disclaimer`, `/collaborative-family-law/` in prototypes resolve through the routes file | D-25 |
| All | Phone links use `tel:+61…`; footer note on pages with no city reads "This website is general information about family law…" | Office config; the prototypes only had NSW and Victoria versions |
| Enquiry form | Requires a phone number or an email as well as a name | Otherwise the firm cannot reply. **Ben to confirm** |
| Melbourne prenups | Mid-page prompt and consultation band are the shared components (same markup and copy as the prototype) | Hand-off: reuse, don't fork |
| Melbourne prenups | Anastasia's and Tash's photos are the files the hub uses, not new copies | One file per image |
| Melbourne prenups | The CHECK note on the Quick answer box is gone | D-56 |
| Melbourne prenups | The "De facto property rights in Victoria" card is left out of the HTML until the article is live, rather than sent hidden | D-28, as on the hub |
| Melbourne mediation | Built in the generic template with new copy expanded from the hub, not from a prototype | D-50: no design yet. **Copy needs Ben's sign-off and Tash's review** |

### Things found in imported content (for Ben)
- **"Specialist" appears in 23 imported files**, including profile titles and roles such as "Accredited Family Law Specialist". It is existing copy, so it was carried over unchanged, but it is now visible on new pages (D-05). Needs a decision per person.
- **Four profile titles lacked the person's name** (Toby Henson, Nicole Jirathammakul, Thomas Hughes, Amy Sultana; one still said "Liam Terry"). They are now "Name | Nolan Family Law & Mediation" (D-17).
- **23 internal links in imported content pointed at pages that do not exist.** The words were kept and the links removed. Listed in the import report.
- Carry-over pages are unedited WordPress copy in the generic template. `/sydney/domestic-violence/` needs the tone check LAUNCH-PLAN asks for.
