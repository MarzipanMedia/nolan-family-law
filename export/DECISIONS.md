# Nolan rebuild: decision log
**Started 10 Nov 2026 · Kept in `Nolan Website/export/` beside DESIGN.md and BUILD-NOTES.md**

This log does two jobs. It stops the build drifting: before anyone (Ben, Claude or Claude Code) changes something listed here, they check the entry and ask if a request conflicts with it. It's also the evidence trail for the case study: what we decided, what the data said at the time, and what we'll measure afterwards.

**How to add an entry:** give it the next number, the date, who decided, the decision in one sentence, the evidence (with numbers where there are any), and what we'll watch to know if it was right. Never delete an entry. If a decision changes, add a new one that supersedes it, and mark the old one "Superseded by D-xx".

Status values: **Decided** · **Pending** (waiting on someone) · **Superseded**.

---

## Baseline for the case study (before the rebuild)
Google Search Console and GA4 via Windsor.ai, unless noted.

| Measure | Baseline | Period |
|---|---|---|
| Site clicks from Google | Jun 515 · Jul 501 · Aug 507 · Sep 511 · Oct 450 | Monthly, 2026 |
| Site impressions | Aug 101k · Sep 107k · Oct 94k | Monthly, 2026 |
| Seasonality (Search Console clicks by month) | Oct 2025 373 · Nov 368 · **Dec 327** · **Jan 2026 493** · Feb 475 · Mar 497 · Apr 499 · May 564 · Jun 522 · Jul 476 · Aug 514 · Sep 515 · Oct 434 | Oct 2025 to Oct 2026 |
| Average position | About 9, slipping to 12 or 13 in late October | 2026 |
| Where Google clicks land | About 1,500 clicks in three months: homepage 717 (48%), team profiles about 470 (32%), everything else about 310 (20%) | Aug to Oct 2026 |
| Homepage over 12 months | 2,950 clicks, 731k impressions | Nov 2025 to Oct 2026 |
| Top profiles over 12 months | Tash Nolan 207 clicks · Anthony Saba 170 · Kate Frost 156 · Thomas Hobson 137 · Christopher Kissoglou 134 · Sandra Banjamin 122 · Anastasia Simes 115 · Samantha Lewis 103 | Nov 2025 to Oct 2026 |
| "family lawyers sydney" position | 1.7 (Aug) to 2.6 (Oct) | 2026 |
| "property settlement lawyer" position | 8.3 (Aug) to 31.6 (Oct) | 2026 |
| Sydney property page (`/property-settlement/`) | About 27 impressions for property searches, 0 clicks | Aug to Oct 2026 |
| Sydney mediation page | 5,738 impressions, 7 clicks, average position 32 | Aug to Oct 2026 |
| Call clicks tracked on site (GA4 `call_click`) | Aug 38 · Sep 17 · Oct 18 | 2026 |
| Form enquiries (GA4) | Aug 59 · Sep 61 · Oct 47 | 2026 |
| Calls counted by the firm | 80+ (Aug) down to 40 to 50 a month (early Nov) | Firm's own count |

Sources: `claude/enquiry-dip-diagnosis-nov-2026.md` and the mediation and property research of 8 to 10 Nov 2026.


### Baseline: Melbourne hub (`/melbourne-family-law/`, page 15711), recorded 12 Nov 2026, before any change
Search Console via Windsor.ai. Page-level figures. The page was published on 16 Feb 2026, so "12 months" is really eight months of data.

| Month (2026) | Clicks | Impressions | Avg position |
|---|---|---|---|
| Mar | 7 | 589 | 6.4 |
| Apr | 7 | 1,383 | 4.5 |
| May | 10 | 1,068 | 4.4 |
| Jun | 15 | 2,103 | 10.6 |
| Jul | 23 | 5,297 | 9.0 |
| Aug | 25 | 11,430 | 12.7 |
| Sep | 29 | 12,840 | 14.5 |
| Oct | 29 | 10,878 | 15.2 |
| Nov (1 to 10) | 4 | 3,070 | 16.0 |
| **Mar to Oct** | **145** | **45,588** | |

Note: the hand-off quoted 24,800 impressions and the redirect map 44,183. The page-level total above (45,588) supersedes both. Clicks (145) agree.

**What it ranks for** (query-level, Nov 2025 to Oct 2026, 749 queries, 71 clicks and 41,474 impressions; full list in `melbourne-hub-gsc-baseline.csv`):
- *Head terms, stuck on page two:* "family lawyers melbourne" 3,145 impressions, position 13.8 (13 clicks) · "family lawyer melbourne" 2,230, 15.2 · "divorce lawyers melbourne" 1,521, 22.3 · "divorce lawyer melbourne" 1,162, 15.9 · "family law melbourne" 933, 17.0 · "family law lawyers melbourne" 887, 18.0.
- *Mediation, already on page one (protect these):* about 12,100 impressions across 181 queries, 21 clicks. "family mediation melbourne" 1,722, position 2.2 · "family law mediation melbourne" 963, 3.4 · "mediation lawyer" 648, 2.4 · "family law mediators melbourne" 443, 4.6 · "mediation lawyers melbourne" 278, 3.0.
- *CBD:* "family lawyers melbourne cbd" 1,025, position 9.3.
- *Separation and divorce:* about 8,200 impressions, positions 15 to 33, 2 clicks.
- *Other:* "binding financial agreements melbourne" 502, position 1.0. Brand queries about 2,500 impressions, 32 clicks.
- Click-through is very low (71 clicks from 41k impressions): the title and description are not earning clicks even where the page ranks.

Current title: "Melbourne Family Law & Mediation | Nolan Lawyers". Meta: "Award-winning family law firm now in Melbourne. Doyle's Guide recognised specialists in complex property settlements, parenting matters & mediation" (uses "specialists", D-05). Focus keyword: "Melbourne Family Law".

### Baseline: Sydney hub (`/family-lawyer/` page 12267 and `/family-law-services/`), recorded 14 Nov 2026, before any change
Search Console via Windsor.ai, last 12 months to 14 Nov 2026, page-level.

| URL | Clicks | Impressions | Avg position |
|---|---|---|---|
| `/family-lawyer/` | 7 | 25,302 | 22.1 |
| `/family-law-services/` | 3 | 19,549 | 8.8 |

Note: the hand-off quoted 22,900 and 16,000 (the redirect map: 22,932 and 15,981). The figures above cover a later window and supersede both for this page.

**What the two old pages rank for:** almost entirely head terms the homepage holds better. `/family-lawyer/`: "family lawyer sydney" 2,876 impressions at 12.0, "sydney family lawyer" 1,318 at 19.7, "family lawyers sydney" 1,216 at 22.1, "sydney divorce lawyer" 180 at 5.4, "child custody lawyer sydney" 250 at 10.5. `/family-law-services/`: "family lawyer sydney" 2,466 at 4.6, "family law firm sydney" 1,411 at 6.9, "sydney family lawyers" 967 at 3.6, "family law sydney" 770 at 6.0, plus brand ("nolan lawyers" 1,372 at 1.7). Nothing unique is at risk from the 301s.

**Homepage, for comparison (same period):** "family lawyers sydney" 34,259 impressions, 238 clicks, 2.4 · "family lawyer sydney" 18,049, 162 clicks, 2.9 · "divorce lawyers sydney" 22,016 at 2.5 · "divorce lawyer sydney" 16,706, 79 clicks, 3.3 · "family law firm sydney" 21,856 at 3.3.

**Separation queries (the gap):** "separation lawyers sydney" 5,764 at 4.6 and "separation lawyer sydney" 5,001 at 4.1 (homepage, about 1 click between them) · "separation lawyer" 1,241 at 7.8 · "separation lawyers sydney cbd" 823 at 5.2 · "divorce and separation lawyer sydney" 459 at 3.4 · "questions to ask solicitor when separating" 199 at 10.8 (the 11 questions article).

---

## Decisions

### D-01 · 9 Sep 2026 · Ben and Claude · Decided
**Fix the Sydney cannibalisation: one URL per topic.** Child custody consolidated to `/child-custody-lawyer-sydney/` and property settlement to `/property-settlement/`, with 301s from `/child-custody-lawyer/`, `/parenting-agreements/` and `/property-settlements/`.
*Evidence:* Three child custody pages and two property pages were competing, some with identical SEO titles (`claude/sydney-cannibalization-audit.md`).
*Watch:* Rankings for "child custody lawyer sydney" and "property settlement lawyer sydney".

### D-02 · 28 Sep 2026 · Chad · Decided
**No fixed fees or dollar figures anywhere.** Fee links open a conversation ("Clear costs from day one").
*Evidence:* The firm no longer offers fixed fees, mediation included.
*Watch:* Enquiries mentioning cost; "Costs" topic selections in the enquiry form.

### D-03 · 28 Sep 2026 · Chad · Decided
**Homepage leads with "how can we help you", not a list of services.** Credibility markers near the top; a sticky header; prenups and BFAs added to the nav.
*Evidence:* Chad's review of the homepage design.

### D-04 · 4 Nov 2026 · Ben · Decided
**DESIGN.md v2.0 (Terracotta) is the single source of truth for design.** It supersedes DESIGN.md v1.0, "Nolan v5 DESIGN.md" and the "Nolan Family Law Design System" artifact.

### D-05 · 4 Nov 2026 · Ben (DESIGN.md §7) · Decided
**Never "specialist" or "Accredited Specialist" in new copy.** Use "experienced family lawyers". Body copy says "parenting arrangements"; "child custody" stays in headings for search.
*Evidence:* Advertising compliance.

### D-06 · 3 Nov 2026 · Ben and Claude · Decided
**Pause on-page changes on the old site; put effort into the Google Business Profile, reviews and citations.**
*Evidence:* Organic traffic was flat. Most calls arrive off-site (GBP and brand search). Brand search fell from 291 to 180 impressions (Aug to Oct).
*Watch:* GBP calls; brand search impressions.

### D-07 · Nov 2026 · Ben · Decided
**Quick exit button removed from the whole site.** Not to be rebuilt. The child custody prototype still shows it and must be corrected in the build.

### D-08 · 8 Nov 2026 · Ben · Decided
**Sydney phone number is (02) 8014 5885**, checked against the live site and the Google Business Profile. In the new build it comes only from the office config.

### D-09 · Nov 2026 · Ben and Chad · Decided
**Mediation is the firm's renewed focus.** The Sydney mediation page is the next page rebuilt after child custody.
*Evidence:* The firm is largely winning on core family law terms ("family lawyers sydney" at 1.7 to 2.6).

### D-10 · 8 Nov 2026 · Ben and Claude · Decided (URL part superseded by D-23: the page moves to `/sydney/mediation/`. Title and H1 stand)
**Mediation page keeps `/sydney-family-law-mediation/`; its title leads with "Family Mediation Sydney" and its H1 with "Family law mediation in Sydney".**
*Evidence:* The URL has 15,400 impressions over 12 months. "family mediation lawyer" (461) and "family mediation sydney" (350) are searched more than "family law mediation sydney" (95).
*Watch:* Positions for those terms (baseline 26 to 62); clicks to the page (baseline 7 in three months).

### D-11 · 8 Nov 2026 · Ben and Claude · Decided
**Build service pages for AI search as well as Google:** question-led H2s, a Quick Answer box at the top, an "In short" box under each section, 10 to 12 FAQs all in FAQPage schema, a reviewed-by byline, and Service and Person schema.
*Evidence:* Competitor review (Justice Family Lawyers, Marsdens, Segal) and the queries people use.
*Watch:* AI-assistant sessions in GA4 (the "ai-assistant" channel); appearances in AI Overviews.

### D-12 · 8 Nov 2026 · Ben and Claude · Decided
**The mediation page's two articles feed it, not compete with it.** It links to `/role-of-the-mediator/` and `/how-to-prepare-for-mediation/`, and both should link back with "family law mediation in Sydney".
*Evidence:* "Role of the mediator" ranks for informational searches (position 5 for "the mediator"); the service page for commercial ones. No overlap.
*Built 27 Nov 2026:* both articles now link to `/sydney/mediation/` with that anchor. Neither contained the words, so each gained one sentence, "Our page on family law mediation in Sydney explains how mediation works with our Sydney team, and what it involves." (Ben to approve). Added in the import step (`scripts/lib/added-links.mjs`), so it survives a re-import.

### D-13 · 10 Nov 2026 · Ben · Decided
**Tash Nolan (Principal) and Jessica Swain (Partner) are both Nationally Accredited Mediators and AIFLAM members. The site does not claim they can issue section 60I certificates.**
*Evidence:* Ben confirmed the accreditations. National mediator accreditation is not the same as Family Dispute Resolution practitioner registration.

### D-14 · 10 Nov 2026 · Ben · Decided
**Titles: Tash is Principal, Jessica is Partner.** The old mediation page said "Director" and "Special Counsel".

### D-15 · 10 Nov 2026 · Ben and Claude · Decided
**Build order: property settlement (Sydney) next, then the Melbourne hub (which sets the city hub template), then the Sydney hub and prenups.**
*Evidence:* "property settlement lawyer" fell from 8.3 to 31.6. The Sydney property page has about 27 impressions in three months; the homepage and the Melbourne page are taking its searches.
*Watch:* Sydney property page impressions and position after launch.

### D-16 · 10 Nov 2026 · Ben and Claude · Decided
**Launch Tuesday 15 Dec 2026, go/no-go Friday 11 Dec, content freeze Wednesday 9 Dec. Fallback Tuesday 19 Jan. No launch over the break.**

### D-17 · 10 Nov 2026 · Ben and Claude · Decided
**Protecting the homepage and the team profiles is the top launch priority.** The homepage's title, H1 and firm-level signals carry over and are checked by hand. Every profile keeps its exact URL (including the root-level ones such as `/kate-frost-riskalla/`), its name in the title, and its Person schema.
*Evidence:* Together they earn about 80% of the site's Google clicks: homepage 48%, profiles 32% (Aug to Oct 2026). (Corrected 10 Nov: an earlier figure of 83% for the homepage alone came from a filtered list.)
*Watch:* Homepage and profile clicks daily for the first two weeks, then weekly.

### D-18 · 10 Nov 2026 · Ben · Decided
**Redirects are built into the project. No URL that Google knows about will 404 at launch.** `REDIRECT-MAP.csv` lists all 115 known URLs with their launch treatment, and the build tests every one before launch.
*Evidence:* 104 live or historic URLs found (sitemaps plus 12 months of Search Console). 10 already redirect, one wrongly (`/our-team/our-team/` goes to a profile), and 3 return 404 today, including a divorce checklist PDF Google still sends people to.
*Watch:* Search Console "Not found" and "Page with redirect" reports for four weeks after launch.

### D-19 · 10 Nov 2026 · Ben · **Decided 12 Nov 2026: option B, in one hit at launch** (see D-23)
**URL structure: decide once, and only change URLs on 15 December or not at all. No staggered or later move.** Option A keeps today's URLs (25 redirects for legacy and broken URLs). Option B moves the service pages to `/sydney/...` and `/melbourne/...` (30 single-hop 301s); team profiles stay where they are under both options.
*Evidence:*
- **January is Nolan's busiest period, and it doesn't ease off.** Clicks went from 327 in December 2025 to 493 in January 2026 (+51%), then held at 475 to 564 a month through to October. December is the quietest month of the year, which makes mid-December the best window for any disruption.
- A second URL change in January to April would put a fresh reshuffle in peak season, on the same pages twice.
- Option B only moves service pages that earned about 273 of roughly 5,700 clicks in the past 12 months (about 5%). Those pages are being rewritten anyway, so Google will reassess them at launch regardless. The homepage and the profiles (about 80% of clicks) don't move under either option.
*Claude's recommendation (revised 10 Nov, superseding the earlier "A now, B in late January"):* If Ben wants the `/sydney/` and `/melbourne/` structure, do it at launch. Make it conditional: if the redirect test hasn't passed 100% at the go/no-go on 11 December, launch as option A instead. The map supports both, so that switch is one setting. Otherwise, choose A and don't plan a later move.
*Watch:* Clicks and positions for the moved pages weekly through December and January against this baseline.

### D-21 · 10 Nov 2026 · Ben and Claude · Decided
**Team profiles keep their exact URLs under both URL options**, including the root-level ones (`/kate-frost-riskalla/`, `/samantha-lewis/`, `/kim-ford/` and others).
*Evidence:* The eight root-level profiles earned about 470 clicks in 12 months. A tidier path isn't worth the risk.

### D-22 · 10 Nov 2026 · Ben and Claude · Decided (recommended)
**Protect the 15 December date by trimming scope, not by moving the date.** Any page not designed by the 9 December freeze goes live in the generic inner-page template at its final URL, and is redesigned in place in January and February. Changing a page's design and copy at the same URL is low risk. A late-January launch would land in peak season, so it becomes a last resort, used only if the redirect tests, tracking or forms fail.

### D-20 · 10 Nov 2026 · Ben · Decided
**Keep this decision log, and check it before every page and every build step.**
*Evidence:* Ben, to avoid drift and to support the case study.

### D-23 · 12 Nov 2026 · Ben · Decided
**Move to the `/sydney/` and `/melbourne/` structure (option B) in one hit on launch day, 15 December. No later or staggered URL changes.** The homepage, team profiles, articles, About, Contact, Fees and the legal pages keep their URLs. Each moved page gets exactly one 301 from every old URL it has had (see `REDIRECT-MAP.csv`, option B columns).
*Why:* A clearer long-term structure. Every service page states its city in the path, so Google and AI assistants can match pages to offices more easily. The Sydney and Melbourne versions of each service sit in parallel folders, which makes the location toggle and internal linking systematic, and it scales to new services or offices. Search Console and GA4 can report each office separately, by folder. It also matches the original project brief.
*Honest limits:* The URL path is a small ranking signal. The gains come from the structure working together with the new content, schema and internal links, not from the folder names alone. Expect two to four weeks of movement on the moved pages after launch.
*Condition:* If the redirect test isn't passing 100% at the go/no-go on 11 December, launch on today's URLs (option A) instead, with one setting (`URL_MODE=A`), and raise the URL change again after the January to April peak.
*Highest-value moved URL:* `/melbourne-family-law/` (145 clicks and 24,800 impressions in 12 months) moves to `/melbourne/family-law/`. Watch it closely.
*Watch:* Search Console URL-prefix properties for `/sydney/` and `/melbourne/` (set up on launch day); weekly clicks and positions for every moved page against the baseline through January.

### D-24 · 12 Nov 2026 · Ben (follows from D-23) · Decided
**The Sydney hub is `/sydney/family-law/`** ("Separation and divorce" in the nav). `/family-lawyer/` (22,900 impressions in 12 months) and `/family-law-services/` (16,000 impressions) both 301 to it. `/divorce-lawyer/` stays a separate service page at `/sydney/divorce-lawyer/`. This answers Q-2.

### D-25 · 12 Nov 2026 · Ben and Claude · Decided
**One routes file is the only place a URL is written.** Nav, footer, internal links, breadcrumbs, canonicals, schema `@id`s, the sitemap and the redirects are all generated from it, with `URL_MODE=B` as the launch setting. Links inside the 39 imported articles and the profiles are rewritten to the new URLs during import, so no page on the new site links through a redirect.
*Evidence:* The prototypes currently disagree. The child custody and mediation prototypes link to `/sydney/...` paths, while the property settlement prototype uses today's URLs (its build notes, open item 14).


### D-26 · 12 Nov 2026 · Ben · Decided
**Anastasia Simes's title is Partner** everywhere: the Melbourne hub, her Person schema, the Melbourne drafts and the profile. "Special Counsel" in the older notes and the five Melbourne drafts is out of date.
*Evidence:* Her live profile (page 9499) says Partner; Ben confirmed it.

### D-27 · 12 Nov 2026 · Ben · Decided (answers Q-7)
**The Melbourne office offers mediation.** On the Melbourne hub, mediation is a main route card, and a Melbourne mediation page follows at `/melbourne/mediation/` (added to `REDIRECT-MAP.csv`; not yet designed). The hub keeps "& Mediation" in its title.
*Evidence:* The Melbourne page already ranks on page one for about 12,100 impressions of mediation searches ("family mediation melbourne" position 2.2, "family law mediation melbourne" 3.4), while the live page's mediation card says "coming soon".
*Still to confirm:* who mediates in Melbourne, and their accreditations (D-13 covers only Tash and Jessica). A review note goes on the page until this is answered.
*Watch:* Positions for the mediation queries in the Melbourne baseline, weekly from launch.

### D-28 · 12 Nov 2026 · Ben · Decided
**All four Melbourne drafts are reworked and published as Melbourne articles linked from the hub:** de facto property rights in Victoria (15996), separation vs divorce in Victoria (15994), spousal maintenance in Melbourne (15998, absorbing 15999's earning-capacity section) and family violence and property settlements in Victoria (16001). Before publishing, each is updated for Anastasia as Partner (D-26), drops the office level (Q-4), is brought in line with the Family Law Amendment Acts of 2023 and 2024, and goes to Tash for legal review. The reworked articles go into the new Claude Code build (hosted on Vercel) with the other imported articles at launch, not onto the old WordPress site. WordPress is only the source of the draft text (see Q-5).
*Known legal fixes:* 16001 still describes the presumption of equal shared parental responsibility, repealed from 6 May 2024. 15996 uses the old four-step property process, restructured by the 2024 Act (in force 10 June 2025). The 2008/2009 Victorian referral wording needs checking.
*Watch:* Separation and divorce queries on the hub (about 8,200 impressions at positions 15 to 33) once the articles link from it; overlap with the existing Sydney spousal maintenance articles.

### D-29 · 12 Nov 2026 · Ben · Decided
**WordPress draft 15999 (the duplicate spousal maintenance draft) goes in the bin once its earning-capacity section has been merged into 15998.** It's a draft, so nothing public changes.


### D-30 · 12 Nov 2026 · Ben · Decided
**The local office phone number leads in the header on every page, from the office config.** At 1321px and wider, a slim strip above the sticky header shows the local office and number first and the other city second. From 901 to 1320px, a phone link sits beside "Talk to us". On phones, a "Call" button sits beside Menu. Melbourne pages lead with (03) 9088 8889, Sydney pages with (02) 8014 5885 (D-08), and pages with no city with Sydney first. First built on the Melbourne hub (the city hub template), then carried to every page.
*Evidence:* Calls are the firm's main enquiry route (80+ a month in August, 40 to 50 in early November, firm's count), and GA4 `call_click` is a baseline measure (Aug 38, Sep 17, Oct 18). The header previously had no number at all, and on phones the number was one tap away in the menu. The number did not fit inline beside the nav at 1321 to 1440px (90px overflow, tested), hence the strip.
*Watch:* GA4 `call_click` by page and by header position against the Aug to Oct baseline.


### D-31 · 12 Nov 2026 · Ben · Decided
**Long pages get one mid-page prompt, no more.** A light card halfway down the guide ("Not sure how this applies to you?", the primary button and the local phone number), not a second navy band. Its links carry `data-cta-position="mid"`. First used on the Melbourne hub, and part of the city hub template.
*Evidence:* On the Melbourne hub there were about 8,000px between the hero buttons and the contact band on desktop, with nowhere to act in between. One prompt helps; more would feel like being chased, which is the wrong tone for readers on a hard day.
*Watch:* GA4 clicks and calls by `data-cta-position` (hero, mid, contact band). If the mid prompt earns little after a month, take it out.

### D-32 · 12 Nov 2026 · Ben · Decided
**Melbourne hub approved and exported** (`melbourne-family-law.html`, Melbourne hub and City hub template sections in `BUILD-NOTES.md`). Title "Family Lawyers & Mediation Melbourne | Nolan Family Law", H1 "Family lawyers and mediation in Melbourne", chosen to keep the page-one mediation rankings while lifting the head terms off page two (baseline above).
*Watch:* the Melbourne baseline queries weekly from launch, especially "family mediation melbourne" (2.2) and "family lawyers melbourne" (13.8).

### D-33 · 12 Nov 2026 · Ben · Decided (revisit in January)
**The homepage keeps the live title and H1 word for word.** Title: "Doyles-Recommended Family Lawyers Sydney | Mediation Service". H1: "Nolan Family Lawyers & Mediation is an award-winning family law firm in Sydney." The H1 is set as a smaller line above the prototype's headline, "Navigating family change with complete clarity.", which stays as the large display line but is not the H1. Both are visible. This applies D-17; the homepage prototype had changed both.
*Evidence:* The homepage earns 48% of Google clicks and holds "family lawyers sydney" at 1.7 to 2.6. The prototype's title and H1 dropped "family lawyers", "Sydney" and "mediation". Design, platform and URLs already change at launch, so the title and H1 are held steady.
*To revisit in January:* the live H1 says "Nolan Family Lawyers & Mediation" while the new site uses "Nolan Family Law & Mediation"; whether Melbourne belongs in the title; the meta description (the live one says "specialists", D-05, so a new one is written for launch).
*Watch:* Homepage clicks and "family lawyers sydney" position daily for two weeks after launch.

### D-34 · 12 Nov 2026 · Ben and Claude Code · Decided
**The build is Next.js on Vercel, in the `nolan-family-law` GitHub repo.** Pages are pre-rendered. Styling is plain CSS from the DESIGN.md tokens (the prototypes are hand-written CSS). Fonts are self-hosted. `export/`, `mediation-assets/` and `melbourne-assets/` stay in the repo as reference and are never deployed. The September false start is parked in `_archive/`.
*Evidence:* Build plan agreed 12 Nov.

### D-35 · 12 Nov 2026 · Ben · Decided (answers Q-5)
**Articles and profiles are imported once from WordPress into the repo.** A script reads the WordPress content API, rewrites internal links to launch URLs (D-25) and copies uploads to the same `/wp-content/uploads/` paths. It can be re-run until the 9 December freeze. WordPress is not a content source after launch.
*Trade-off:* the firm loses the WordPress editor; later edits come through Marzipan.
*Watch:* The link check (no internal link points at a redirect) and the redirect test at go/no-go.

### D-36 · 12 Nov 2026 · Ben and Claude Code · Decided
**Redirects are resolved in one place, as a single 301.** One piece of middleware, generated from `REDIRECT-MAP.csv`, resolves host, trailing slash and path together. The build fails if a redirect target is not a real route. Known limit, to confirm on staging: Vercel upgrades `http://` to `https://` itself before the site sees the request, so an `http://` URL may take two hops. If confirmed, this is accepted (every URL Google has indexed is `https://`).
*Map changes:* rows added for `/disclaimer/` (new page, linked from the footer, does not exist on the live site) and for the five `/sydney/` carry-over pages that were only redirect targets. `NEW` rows are tested as: 200 if the page is built; otherwise nothing on the site may link to it.

### D-37 · 12 Nov 2026 · Ben and Claude Code · Decided
**The Google rating and review count are never written in the build, including in headings.** The homepage prototype's "Rated 4.9 out of 5 from 155 Google reviews" and DESIGN.md's "show the 4.9 rating" become live values. If Google is unavailable, the page shows no number.

### D-38 · 12 Nov 2026 · Ben and Claude Code · Decided
**Tracking names.** Phone taps push `call_click` (the GA4 baseline name, not `phone_call_click` from the older call brief) with `office`, `click_location` and `cta_position`. A sent enquiry pushes `enquiry_submit` with the topic only, never field values, and shows the success state in the page. `/thanks-enquiry/` stays alive for `/lp/`. The older brief's sticky mobile call bar is superseded by D-30.
*Still needed from Ben:* which of the two live GTM containers survives (`GTM-5LNPVM7G`, `GTM-NRSK8FD`).

### D-39 · 12 Nov 2026 · Claude Code (follows from D-22) · Decided, built
**Every page that exists on WordPress today is imported as a carry-over page and served at its final URL in the generic inner-page template until its design is built.** A designed page replaces it in place by being added to `src/site/registry.ts`. Our people, Resources and Contact are generated generic pages for now. This is D-22's safety net built on day one, so the redirect test can reach 100% without waiting for designs.
*Evidence:* After the import, 82 URLs are live locally and the redirect test's only failures are three pages with no content anywhere yet (`/fees/`, `/disclaimer/`, `/melbourne/mediation/`).
*Watch:* Carry-over copy is unedited WordPress copy, and "specialist" appears in 23 imported files (D-05).

### D-40 · 12 Nov 2026 · Claude Code · **Pending Ben**
**Three small calls made during the build, each easy to reverse:** (1) child custody: "We have helped hundreds of Sydney families" softened to "We help Sydney families" until verified; (2) the enquiry form asks for a phone number or an email as well as a name; (3) the homepage meta description is new: "Doyle's Guide recognised family lawyers in Sydney and Melbourne. Clear, practical advice on divorce, parenting, property settlement and mediation."
*Evidence:* BUILD-NOTES child custody open item 2 and the property page's rule for the same claim; an enquiry with no contact detail cannot be answered; the live description says "specialists" (D-05).


**Numbering note (14 Nov 2026):** the six Sydney hub decisions below were logged in the Claude Design copy of this file as D-33 to D-38, at the same time as the build logged its own D-33 to D-40 here. The build's numbers were already cited in the code and the commit history, so the Sydney decisions take the next free numbers: **D-41 to D-46 here = D-33 to D-38 in the Claude Design copy.** From now on this file (in the repo) is the only copy: upload it back to the Claude Design project before the next design session.

### D-41 · 14 Nov 2026 · Ben · Decided
**The Sydney hub leads with separation. Title "Separation Lawyers Sydney | Nolan Family Law & Mediation", H1 "Separation lawyers in Sydney".** "Family lawyers sydney" and the brand stay with the homepage.
*Evidence:* Sydney hub baseline above. The old pages' head terms are held better by the homepage (2.4 to 2.9). About 12,000 impressions a year of separation searches sit at positions 4 to 5 on the homepage and earn about one click.
*Watch:* "separation lawyers sydney" and "separation lawyer sydney" weekly from launch, and "family lawyers sydney" on the homepage for any cannibalisation (D-17).

### D-42 · 14 Nov 2026 · Ben · Decided
**DESIGN.md v2.0 is the design source for the Sydney hub, following the Melbourne export, not the design-system artifact attached to the Claude Design project.** Confirms D-04.

### D-43 · 14 Nov 2026 · Ben · Decided
**The hub's divorce section is short and links to `/sydney/divorce-lawyer/`.** A new "time limits after separation" section takes the space instead.
*Evidence:* The homepage holds "divorce lawyer(s) sydney" at 2.5 to 3.3 (38,700 impressions), and `/sydney/divorce-lawyer/` is the divorce page (D-24).

### D-44 · 14 Nov 2026 · Ben · Decided
**Parramatta appears on the Sydney hub only as a court registry** (the court section and one FAQ), not in the serving line or schema. There is no Parramatta office.

### D-45 · 14 Nov 2026 · Ben · Decided
**Tash Nolan is author and reviewer on the Sydney hub; Jessica Swain is the second card. Tash's Doyle's wording is as Ben supplied:** Recommended Lawyer, Family & Divorce Lawyers – Sydney, since 2023; 2026 (fourth year): Leading Family & Divorce Lawyers – Sydney, Leading Parenting & Children's Matters, Leading Family Lawyers – High Net-Worth and Complex Financial Matters.

### D-46 · 14 Nov 2026 · Ben · Decided
**Sydney hub approved and exported** (`sydney-family-law.html`, Sydney hub section in `BUILD-NOTES.md`). De facto links follow `REDIRECT-MAP.csv` (`/sydney/de-facto-relationship-lawyer/`). The guides grid shows six Sydney articles at their current URLs.
*Watch:* the Sydney hub baseline queries weekly from launch; clicks to `/sydney/family-law/` against the old pages' combined 10 clicks a year.

### D-47 · 14 Nov 2026 · Claude Code · Decided, built (**Ben to confirm points 3 and 4**)
**The city hub template is now a real, shared template, and the Sydney hub is its second entry.** The Melbourne hub had been converted straight from its prototype into one page file, so there was nothing to reuse. The layout now lives once in `src/site/templates/CityHubTemplate.tsx`, and each city is one entry in `src/site/city-hubs/` (`melbourne.tsx`, `sydney.tsx`). Guide sections are a per-city list, so Sydney's extra time limits section needs no template change. Melbourne was moved onto it and its visible text, links and layout were checked against the previous build: identical.
*Small calls made on the way, each easy to reverse:* (1) both hubs' offer catalogs give each service an `areaServed` (the state) and the city lead a `workLocation`, so the two hubs share one schema shape (Sydney's prototype had the first, Melbourne's the second); (2) Tash's Person node keeps the AIFLAM `recognizedBy` on her mediator accreditation, as on every other page; (3) FAQPage text is read from the visible answers on both hubs, so Sydney's cost answer in the schema now ends with "Talk to us about costs." as the page does (the prototype's head left it out), and Melbourne's lost a stray space; (4) the enquiry form's "Thinking about separating" option sends `thinking` on both hubs (the Sydney prototype said `agreed`); (5) Melbourne's hero button now carries `data-cta-position="hero"` like Sydney's (D-31).

**Numbering note (22 Nov 2026):** as on 14 Nov, the Claude Design copy of this file logged its own D-33 to D-39 (17 and 22 Nov) while this file already had D-33 to D-47. They take the next free numbers here: **D-48 to D-54 here = D-33 to D-39 in the Claude Design copy**, and the design copy's Q-12 and Q-13 are **Q-16 and Q-17** here (this file's Q-12 is GTM and Q-13 is uploads). `melbourne-prenup-draft-v2.md` and `HANDOFF-city-aware-nav.md` cite the old numbers: D-30 and D-31 are unchanged; their D-34 = D-49, D-36 = D-51, D-37 = D-52, D-38 = D-53, Q-12 = Q-16, Q-13 = Q-17.

### D-48 · 17 Nov 2026 · Ben and Claude · Decided
**D-23 stands after an outside review: the site moves to `/sydney/` and `/melbourne/` at launch.** The review proposed keeping Sydney services at the root and putting Melbourne under `/locations/melbourne/...`. Not adopted.
*Evidence:* Tested on staging (nolan-family-law.vercel.app) on 17 Nov. Every old service URL tried reached its new home in one hop, including `/melbourne-family-law/`, `/property-settlements/` and `/prenuptial-agreements/`. The moved pages earn about 5% of Google clicks; the homepage and profiles (about 80%) do not move. The proposed alternative would still move every Melbourne page, adds a level of depth, and makes Melbourne a branch of a Sydney site. The fallback in D-23 (`URL_MODE=A` if the redirect test is not at 100% on 11 Dec) is unchanged.
*Gaps found and closed here:* `/collaborative-lawyer/` and `/collaborative-family-lawyer/` were missing from `REDIRECT-MAP.csv` (the live homepage links to the first). Both added, 301 to `/sydney/collaborative-family-law/`. Q-9 (Rank Math redirect export) is still open and now blocks the go/no-go.
*Watch:* the redirect test at go/no-go; Search Console "Not found" for four weeks after launch.

### D-49 · 17 Nov 2026 · Ben · Decided (answers Melbourne hub open item 7)
**The header navigation follows the city of the page.** On `/melbourne/` pages (and Melbourne articles and Anastasia's profile) every service link in the header and mobile menu goes to the Melbourne page. On Sydney pages and pages with no city it goes to Sydney. A visible city switch links to the same service in the other city, or to that city's hub where there is no twin. Plain server-rendered links from the routes file. No location detection, no cookies, no redirects by IP.
*Evidence:* On staging, the Melbourne hub's header linked only to `/sydney/` pages (children, property, separation and divorce, prenups, mediation). Melbourne services were reachable only from the footer and the hub body. Google crawls mostly from the United States, so a header that changes by visitor location would show it one version only.
*Watch:* GA4 navigation clicks on Melbourne pages; internal links to each `/melbourne/` page in Search Console (Links report) a month after launch.

### D-50 · 17 Nov 2026 · Ben · Decided (extends D-27)
**`/melbourne/mediation/` exists at launch, in the generic inner-page template if it has not been designed by the freeze (D-22).** It is in the sitemap and in the Melbourne navigation.
*Evidence:* The URL returned 404 on staging on 17 Nov, while the Melbourne hub holds page-one positions for mediation searches ("family mediation melbourne" 2.2, "family law mediation melbourne" 3.4, about 12,100 impressions). With D-49 the Melbourne header needs a mediation destination.
*Still open:* Q-11, who mediates in Melbourne. The page carries a review note until answered.

### D-51 · 17 Nov 2026 · Ben and Claude · Decided (thresholds confirmed by Ben, 22 Nov 2026)
**No Melbourne page launches as a city-name swap of its Sydney twin.** The build runs a twin test: main content only, city and state names neutralised, five-word shingles, Jaccard overlap. Service pages must be at or under 30%. City hubs, which share template blocks, at or under 50%. A page over the line either gets rewritten or launches with a canonical to its twin, decided at the go/no-go.
*Evidence (staging, 17 Nov):* prenuptial agreements 89% · family law hubs 46% · child custody 5% · property settlement 2%.
*Watch:* the twin test result in the launch checklist; impressions for each Melbourne page against its baseline.

### D-52 · 17 Nov 2026 · Ben · Decided
**The Melbourne prenuptial agreements page is rewritten as a Victorian page, not taken from the March 2026 brief.** The "Prenups" Google Doc (23 Mar 2026) holds a Sydney and a Melbourne version that are the same text with the city swapped, and it is what staging currently shows for both cities. See `HANDOFF-melbourne-prenup.md`.
*Evidence:* 89% shared wording. The live Melbourne page (`/melbourne-family-law/prenuptial-agreement-melbourne/`, page 15889) had 13,071 impressions and 26 clicks in 12 months, so it has the most to lose from duplication.
*The brief also breaks earlier decisions and needs legal fixes, on both city versions:* dollar figures (D-02; nine on the Sydney staging page); "specialists" and "Accredited Family Law Specialists" (D-05); the office level (Q-4); em dashes and heavy bullets; "hundreds of couples" and "50% of marriages" (unverified); witnessing listed as a section 90G requirement (it is not in the section); consent orders described as a public record; "Child Support Agency"; "different states have different property law rules" (the Family Law Act is federal). All go to Tash or Anastasia for legal review before launch.
*Watch:* "prenuptial agreement melbourne" and "binding financial agreement melbourne" positions weekly from launch.

### D-53 · 17 Nov 2026 · Ben and Claude · Decided
**Schema and trust signals state only what is true.** `alumniOf` is used for education only, never for court admission. The Law Institute of Victoria logo goes on Melbourne pages only once membership is confirmed (Q-16). Melbourne pages show Melbourne reviews first where the Google Business Profile has them.
*Evidence:* The outside review suggested `alumniOf` for admitted jurisdictions and the LIV logo. The Melbourne hub on staging shows national badges only (Doyle's, Law Council, Family Law Section, AACP).

### D-54 · 22 Nov 2026 · Ben · Decided
**The Melbourne prenup page owns "binding financial agreements melbourne"; Tash reviews it.** Title "Prenup Lawyers Melbourne | Binding Financial Agreements | Nolan", H1 "Prenups and binding financial agreements in Melbourne". The hub keeps one routing card with the anchor "binding financial agreements in Melbourne". Anastasia is author, Tash is reviewer (answers Q-17). Experience copy centres on Anastasia ("more than a decade" until her years are confirmed). Copy draft: `claude/melbourne-prenup-draft-v2.md` in the project, laid out against the property settlement template.
*Evidence (Search Console, 21 Nov 2025 to 20 Nov 2026, page 15889 and the hub):* the live page sits on page two for its head terms ("prenup lawyer melbourne" 620 impressions, position 13.5; "prenup lawyers melbourne" 552, 13.8; "prenuptial agreement melbourne" 312, 11.8; best is "prenup contract melbourne lawyer" 772, 9.3). "Prenup" wording drew about 10,600 impressions against about 5,700 for "prenuptial"; BFA wording about 200. The hub held "binding financial agreements melbourne" at position 1.0 with 502 impressions and no clicks. "Wills and prenuptial agreements" (55 impressions, position 86) shows unserved demand for the Victorian will angle.
*Twin check (draft v2 against the live pages, five-word shingles, city names neutralised):* 0.6% against Sydney page 8427, 0.7% against Melbourne page 15889. Rerun against the new Sydney page once it exists.
*Still open:* Q-16 (Ben believes both the firm and Anastasia are Law Institute of Victoria members; confirm before the logo goes on).
*Watch:* "prenup lawyer melbourne", "prenuptial agreement melbourne" and "binding financial agreements melbourne" weekly from launch.

### D-55 · 22 Nov 2026 · Ben · Decided
**Melbourne prenuptial agreements approved and exported** (`prenuptial-agreements-melbourne.html`, Melbourne prenuptial agreements section in `BUILD-NOTES.md`). Copy is `melbourne-prenup-draft-v2.md` word for word, forked from the property settlement template with the Melbourne hub's header, accreditations, lead card, mid-page prompt, toggle and form. No new components. The header follows D-49: Melbourne service links, with "Also in Sydney" as the city switch. No rooms image (no Bourke Street photo on file).
*Small calls made in the design, each easy to reverse:* (1) where the draft gives no heading (Quick Answer, related reading, FAQ) the block shows its eyebrow label only, and the lawyer section's H2 is "Your Melbourne lawyer"; (2) fact strip, toggle and related reading cards show titles only; (3) the form's submit button reads "Book a consultation" and the "Where are you up to?" question is left off, since its options are about separating; (4) the hero and mid-page phone links read "(03) 9088 8889" without "Call".
*Watch:* as D-54, plus the twin test (D-51) once the Sydney prenup page is rewritten.

### D-56 · 22 Nov 2026 · Ben · Decided
**The summary box at the top of a service page is called "Quick answer", everywhere.** Not "Quick Answer for AI". It is the on-screen label on the hubs, property, child custody, mediation and Melbourne prenup pages, and the name to use in briefs, drafts and notes. The box's purpose (a short, quotable answer that AI search and Google can lift, D-11) is unchanged; only the name is settled.
*Evidence:* every built page already labelled it "Quick answer"; only house-style notes said "for AI", which raised a check on the Melbourne prenup draft. That check is closed and its review notes removed.

**Numbering note (23 Nov 2026):** the Sydney prenup decision below was logged in the Claude Design copy of this file as D-40, a number this file already uses (D-40 here is the 12 Nov build calls). It takes the next free number here: **D-57 here = D-40 in the Claude Design copy.** The prototype's review notes and the copy draft still say D-40. As on 14 Nov, this file (in the repo) is the only copy: upload it back to the Claude Design project before the next design session.

### D-57 · 23 Nov 2026 · Ben · Decided, built 23 Nov
**The Sydney prenup page (`/sydney/prenuptial-agreements/`) is a NSW rewrite with its own title, and Tash is author and reviewer.** Title "Prenup Lawyers Sydney | Prenuptial Agreements & BFAs | Nolan" (60 characters), H1 "Prenups and binding financial agreements in Sydney". The homepage prenup card links to the page with the anchor "prenup lawyers in Sydney"; the homepage title is unchanged. Tash Nolan is author and `reviewedBy`, as on the property page. Experience claims come only from her live profile (`/our-team/tash-nolan/`, read 23 Nov); Chad and Tash review the whole page, and settle the open claims, before launch. Copy: `sydney-prenup-draft-v1.md` (in this folder), word for word. Prototype: `prenuptial-agreements-sydney.html`.
**Hero image (Ben, 23 Nov, in the prototype's notes):** a photograph of a Sydney couple aged about 45 or over replaces Tash's portrait in the hero. This overrides the draft's "no stock imagery of couples or rings", so it must be a real or commissioned photograph, not stock, and Chad should confirm it. Until it arrives the hero is a marked placeholder, and a production build refuses to run. Tash's portrait stays in the mid-page prompt and the lawyer card.
*Evidence (Search Console, 21 Nov 2025 to 20 Nov 2026, prenup-type queries, `sydney-prenup-gsc-baseline.csv`):* page 8427 and `/prenuptial-agreements/` drew about 27,300 impressions and 21 clicks on these queries (the map's 60 and 4 clicks include anonymised queries). "Prenuptial" wording led overall (about 15,400 impressions against 11,900 for "prenup"), mostly from national terms on pages two and three; on queries naming Sydney or NSW, "prenup" led about two to one. Top query "prenup lawyer sydney" 3,864 impressions, position 10.3. The homepage outranks 8427 on head terms ("prenup lawyer sydney" 4.6 from 2,595 impressions; "binding financial agreement lawyer sydney" 2.0 from 862, with 8427 at 2.9), hence the homepage anchor. Cost queries were about 3,000 impressions, answered on the page in a `#cost` section with no figures (D-02).
*Twin check:* draft v1 against `melbourne-prenup-draft-v2.md` (main content, city names neutralised, five-word shingles): 5.4% Jaccard; NSW-specific sections are 63% of the guide. The built pages, by `npm run test:twins` on 23 Nov: 5.9% (limit 30%). This closes the "watch" in D-54 and D-55.
*Launch hero (Ben, 8 Dec):* Tash's portrait, as the draft had, until a real or commissioned photograph of a Sydney couple arrives. The Sydney child custody hero also uses Tash's portrait (as D-65 for Melbourne).
*Answered 23 Nov (Ben):* Tash's title is "Principal" on this site, although her live profile says "Director".
*Still open:* whether Jessica Swain appears; that Tash leads BFAs and is happy to be named for wills; whether the firm "regularly" acts for the partner asked to sign. `REDIRECT-MAP.csv` still sends `/consent-orders/` to `/sydney/consent-orders/` (Q-3). The BFA article the page links to is imported at its live URL (D-35), so the draft's Q-5 check is closed.
*Watch:* "prenup lawyer sydney", "prenuptial agreement sydney" and "binding financial agreement lawyer sydney" positions weekly from launch, for the new page and the homepage separately.


**Note on D-58 and D-59 (27 Nov 2026):** the divorce hand-off listed `DECISIONS-additions-divorce.md` with these two entries, but that file was not in the upload. Both numbers were free, so they are kept. The entries below were written by Claude Code from the approved copy draft (`sydney-divorce-draft-v1.md`), the prototype's review notes, `REDIRECT-MAP.csv` and the build. **When the additions file arrives, replace these two entries with its wording**, keeping anything below marked "built".

### D-58 · 27 Nov 2026 · Ben · Decided, built 27 Nov
**The Sydney divorce page (`/sydney/divorce-lawyer/`) owns "divorce lawyers sydney" and the divorce application; the hub keeps separation.** Title "Divorce Lawyers Sydney | Nolan Family Law & Mediation" (52 characters), H1 "Divorce lawyers in Sydney". Tash Nolan is author and `reviewedBy`, as on the property and prenup pages, with Jessica Swain as the second lawyer card (Ben, 27 Nov). The homepage "Separation & Divorce" card keeps its "Learn more" link to the Sydney hub and gains a second link here, "Divorce lawyers in Sydney"; the homepage title and H1 are unchanged (D-33). The three divorce articles (`/the-divorce-process-explained/`, `/your-essential-checklist-when-getting-a-divorce/`, `/11-questions-to-ask-your-divorce-lawyer-at-your-first-meeting/`) keep their URLs and each links here with the anchor "divorce lawyers in Sydney" (D-12 pattern), added in the import step so it survives a re-import. The page keeps time limits, separation, property and parenting short and links out, so it and the hub do not compete. `/divorce-lawyer/` (WP 8327) and `/divorce/` each reach the page in one 301 (already in `REDIRECT-MAP.csv`, option B). Copy: `sydney-divorce-draft-v1.md`, word for word. Prototype: `sydney-divorce-lawyer.html`.
*Evidence (from the prototype's notes and the map; full baseline in `sydney-divorce-gsc-baseline.csv`, not yet uploaded):* "divorce lawyers sydney" drew 21,761 impressions in Search Console, 27 Nov 2025 to 26 Nov 2026, with the homepage at position 2.4, and the plural leads the singular, hence the title. Page 8327 had 16,874 impressions and 1 click in the 12 months to October 2026 (`REDIRECT-MAP.csv`).
*Twin check (built pages, five-word shingles, city names neutralised, 27 Nov):* 3.8% against the Sydney hub, 3.5% against the Melbourne hub. There is no Melbourne divorce twin, so `npm run test:twins` has no pair for it.
*Dropped from page 8327 and draft 16051:* "hundreds of Sydney families" (unverified), "specialists" (D-05), the counselling rule and the sole-applicant attendance rule (D-59), "both of you must have lived in Australia for 12 months" (wrong), fixed timeframes, the stock photo, two client YouTube videos (consent and currency unknown; Ben to say if they come back), the link to the 404 checklist PDF, and every em dash.
*Watch:* "divorce lawyers sydney", "divorce lawyer sydney" and "divorce sydney" positions weekly from launch, for the new page and the homepage separately.

### D-59 · 27 Nov 2026 · Ben · Decided, built 27 Nov (**legal review by Tash still open**)
**Divorce copy follows the law from 10 June 2025.** The Family Law Amendment Act 2024 repealed section 44(1B) and (1C), so couples married less than two years no longer need a counselling certificate or the court's permission, and amended section 98A, so a sole applicant no longer has to attend the hearing just because there are children under 18. The hand-off brief, page 8327, draft 16051 and both city hubs described the old rules.
*Built 27 Nov:* the Sydney divorce page follows the current law. On the Sydney hub, "If you have been married for less than two years, you generally need to have considered reconciliation with a family counsellor first." is now "Since 10 June 2025, there is no extra step for marriages of less than two years.", and the same sentence replaces the old rule in its divorce FAQ. On the Melbourne hub the same replacement is made in the divorce section and its FAQ, and the FAQ "Do I have to go to court to get divorced?" no longer says a sole applicant with children must attend (new wording, Ben to approve). Each change carries a yellow LEGAL REVIEW note for Tash.
*Imported articles corrected (Ben, 27 Nov):* `/the-divorce-process-explained/` (the counselling certificate for marriages under two years, attendance for sole applicants or where there are children under 18, and a $865 filing fee, D-02) and `/separation-checklist-melbourne/` (reconciliation for marriages under two years). Only those passages changed; the new wording is the Sydney divorce page's approved copy, or the hubs' sentence. The corrections are made in the import step (`scripts/lib/article-fixes.mjs`), so a re-import cannot undo them, and each shows a review note at the top of the article on staging. The live WordPress articles are unchanged until launch.
*Watch:* nothing to measure; recheck any imported or new divorce copy against this entry.

### D-60 · 27 Nov 2026 · Ben · Decided, copy approved and built 27 Nov (**legal review by Tash still open**)
**`/sydney/de-facto-relationship-lawyer/` owns the de facto terms; the Sydney hub owns separation and the time limits; the prenup page owns agreements for couples moving in; the homepage keeps the brand and "family lawyers sydney".** The page targets "de facto lawyer(s) sydney", "de facto relationship lawyer(s) sydney", "de facto separation lawyer sydney", "defacto lawyers sydney", and how de facto status, eligibility, property and maintenance work in NSW. It does not cover separation in general or the time limits in detail; it links to the hub for those (`/sydney/family-law/#timelimits`), to `/sydney/property-settlement/` for the property process and to `/sydney/prenuptial-agreements/#defacto` for couples moving in together. The hub keeps its short `#defacto` section, which already links here. Title "De Facto Relationship Lawyers Sydney | Nolan Family Law" (55 characters), H1 "De facto relationship lawyers in Sydney" (Ben, 27 Nov). Tash Nolan is author and `reviewedBy`, with Jessica Swain as the second lawyer card, as on the divorce page (Ben, 27 Nov). The homepage "Separation & Divorce" card gains a link, "De facto relationship lawyers in Sydney →", beside the hub and divorce links; the homepage title and H1 are unchanged (D-33). `/the-family-court-and-de-facto-relationships/` links back with the anchor "de facto relationship lawyers in Sydney" (D-12 pattern). Copy: `sydney-de-facto-draft-v1.md`. Prototype: `sydney-de-facto-relationship-lawyer.html`.
*Evidence (Search Console, 27 Nov 2025 to 26 Nov 2026, pulled 27 Nov, `sydney-de-facto-gsc-baseline.csv`):* page 8287 (`/de-facto-relationship-lawyer/`) drew about 19,500 impressions on named queries in 12 months, 18,500 of them on queries containing "facto", and no clicks on any query. The Sydney terms sit at the bottom of page one: "de facto relationship lawyers sydney" 1,420 impressions at position 9.2, "de-facto relationship lawyer sydney" 1,256 at 10.3, "de facto lawyers sydney" 994 at 11.0, "de facto lawyer sydney" 731 at 10.6, "de facto separation lawyer sydney" 479 at 8.1. National terms are on pages three and four: "de facto lawyers" 2,828 at 36.5, "de facto relationship lawyer" 2,158 at 41.5, "de facto lawyer" 2,144 at 33.8, "defacto separation lawyers" 1,246 at 41.4. The homepage takes about 2,900 de facto impressions of its own, at positions 3.7 to 16.6 ("de facto lawyer sydney" 628 at 12.3, "de facto relationship lawyers sydney" 554 at 11.8, "defacto lawyers sydney" 328 at 4.7, "defacto lawyer sydney" 105 at 3.7); the new page should take these over, as divorce does. "Relationship lawyer(s)" wording leads once the homepage's share is added (about 2,000 impressions a year each for plural and singular), hence the title. "Defacto" as one word accounts for about 3,100 impressions on the page. About 730 impressions are Melbourne suburb searches (see D-61). About 600 are searches for the firm's phone numbers, which this page should not chase.
*Competitors (27 Nov):* Justice Family Lawyers (top three for "de facto relationship lawyers sydney") is long and covers section 4AA and section 90SB, but omits the NSW referral, section 90SK and the 10 June 2025 property changes, and leans on unverifiable claims. VRT Lawyers covers more, including section 90SK, but says a de facto relationship exists "the moment" a couple live together and that two years are "generally" required, makes a vague "2025 reforms" claim and leans on "specialist". FGD's material is Canberra and Melbourne articles; Barker Evans has no dedicated page. The page aims to be the clearest correct answer for NSW on status, eligibility and the June 2025 changes.
*Current law:* the page follows the Family Law Act as amended by the Family Law Amendment Act 2024 from 10 June 2025 for de facto property and maintenance (economic effect of family violence, children's housing needs, companion animals, statutory duty of disclosure). The divorce changes in D-59 don't affect it.
*Twin check (main content, city names neutralised, five-word shingles, review notes excluded):* the built prototype shares 4.4% with the Sydney hub, 3.0% with the Sydney prenup page, 2.2% with Sydney property and 7.6% with the Sydney divorce prototype (mostly the shared lawyer cards and form). Limit 30% (D-51). Rerun with `npm run test:twins` once built.
*Still open:* Tash's legal review of every note; whether the firm acts for respondents in de facto claims; the safety routing card's wording (and whether to name 1800RESPECT); a larger original of the Bligh Street entrance photo; Jessica's card wording (shared with divorce).
*Watch:* "de facto relationship lawyers sydney", "de-facto relationship lawyer sydney", "de facto lawyers sydney", "de facto lawyer sydney" and "defacto lawyers sydney" weekly from launch, for this page and the homepage separately; total de facto query clicks for both together against the zero-click baseline.

### D-61 · 27 Nov 2026 · Ben · Decided, built 27 Nov (toggle hidden until the article is live)
**The Sydney de facto page carries a location toggle to the Melbourne de facto article, not to the Melbourne hub, and only once that article is live.** The toggle is the hubs' existing "In Victoria instead?" card, pointing to `articleDeFactoVictoria` (`/de-facto-property-rights-victoria/`, D-28, from WordPress draft 15996). The build renders it only when that route exists, so it never points at a 404. The page doesn't target Melbourne terms.
*Evidence:* about 730 impressions a year on page 8287 are Victorian searches ("de facto lawyer clayton", "noble park", "frankston", "narre warren", "de facto lawyers melbourne" and others) at positions 25 to 75, with no clicks. They have a better home in the Victorian article.
*Watch:* clicks on the toggle (`data-location-toggle`) in GA4; Victorian de facto queries moving to the article in Search Console after import.

### D-62 · 27 Nov 2026 · Ben · Decided, built 27 Nov
**"De facto" stays two words in copy, headings and titles, with "defacto" used once in the copy and once in schema.** The live site writes "de facto" everywhere (the one-word form appears only in the property pages' anchor `#married-vs-defacto`). On the new page "defacto" appears once in the first sentence of `#status` ("De facto, sometimes written defacto, ...") and in the Service schema's `alternateName`.
*Evidence:* about 3,100 impressions a year on page 8287 use "defacto"; "defacto lawyers sydney" is the homepage's best de facto position (4.7).

### D-63 · 2 Dec 2026 · Ben · Decided, copy drafted 2 Dec (**Ben to approve; legal review by Tash**)
**`/melbourne/child-custody-lawyer/` owns the Victorian child custody and parenting searches; the hub keeps its short `#children` section; the Sydney page keeps NSW.** The page targets "child custody lawyer(s) melbourne", "melbourne child custody lawyer(s)", "parenting lawyer(s) melbourne", "child custody melbourne", "parenting orders (lawyer) melbourne", and how parenting arrangements work for families in Victoria. It does not cover separation in general or property: it links to `/melbourne/family-law/` and `/melbourne/property-settlement/` for those. The hub keeps its parenting section, which already links here twice with the anchor "child custody and parenting arrangements in Melbourne" (routing card "Protecting my children" and the last sentence of `#children`); unchanged. The Sydney twin is reached only through the header city switch (D-49). Title "Child Custody Lawyers Melbourne | Parenting Orders | Nolan" (58 characters), H1 "Child custody and parenting lawyers in Melbourne" (Ben, 2 Dec). Anastasia Simes is author and Tash Nolan `reviewedBy`, as on the Melbourne prenup page (D-54); experience copy says "more than a decade" (Ben, 2 Dec). Copy: `melbourne-child-custody-draft-v1.md`.
*Evidence (Search Console via Windsor.ai, 1 Dec 2025 to 30 Nov 2026, pulled 2 Dec, `melbourne-child-custody-gsc-baseline.csv`):* page 16053 went live on 9 July 2026, so this is about five months. It drew 883 impressions on named queries and no clicks (the redirect map's 330 covered a shorter window); about 170 were phone-number and brand searches. Its terms sit on page two: "melbourne child custody lawyer" 155 impressions at position 12.6, "child custody and support lawyer melbourne" 115 at 18.0, "melbourne child custody lawyers" 73 at 21.7, "melbourne child custody & parenting plan lawyers" 69 at 13.9, "child custody lawyers melbourne" 66 at 20.4, "child custody lawyers in melbourne" 56 at 20.4, "child custody lawyer melbourne" 37 at 13.4. The hub held 570 Victorian parenting impressions, also with no clicks, including "parenting lawyer(s) melbourne" 72 at about 17, "custody lawyers melbourne" 42 at 15.4 and "parenting matters / dispute / order(s) lawyer melbourne" about 100 at 12 to 20. "Custody" wording drew about three times the impressions of "parenting"; singular and plural were about even, hence "Lawyers" plural with "Parenting Orders" as the second phrase.
*Competitors (2 Dec):* Melbourne Family Lawyers, Unified Lawyers and Australian Family Lawyers lead web results for "child custody lawyer melbourne" and "parenting lawyer melbourne" (search tool, not Google; positions approximate). None cites sections 60CC or 65DAAA; none explains how Victorian intervention orders interact with parenting orders (section 68R); Unified omits relocation and the Independent Children's Lawyer; two publish dollar figures and lean on "specialist". The page aims to be the clearest correct Victorian answer since 6 May 2024, with the gentlest tone.
*Twin check:* 1.6% against `child-custody-sydney.html` (main content, names neutralised, five-word shingles). Limit 30% (D-51).
*Watch:* the terms above, weekly from launch, for this page and the hub separately; clicks against the zero-click baseline.

### D-64 · 2 Dec 2026 · Ben · Decided
**Victorian "child custody mediator" searches belong to `/melbourne/mediation/`, not to the child custody page.** The child custody page links to the mediation page from `#agreeing` and `#fdr` with the anchor "family law mediation in Melbourne"; it does not target mediator terms. When the mediation page is designed (D-50), it should name parenting mediation in its copy.
*Evidence:* the hub holds "melbourne child custody mediator" at 201 impressions, position 10.2, and "child custody mediators (in) melbourne" at 104, about 15, with no clicks.
*Still open:* Q-11 (who mediates in Melbourne). No claim that the Melbourne office issues section 60I certificates (D-13).
*Watch:* those three queries on `/melbourne/mediation/` after launch.

### D-65 · 2 Dec 2026 · Ben · Decided
**The Melbourne child custody hero uses Anastasia's portrait, the hub's own file, as on the Melbourne prenup page.** No Bligh Street room presented as Melbourne, and no stock photographs of children or families.
*Evidence:* no Bourke Street photograph on file (D-55); the Sydney child custody hero is still a placeholder.

### D-66 · 2 Dec 2026 · Ben · Decided (**rewrite drafted; Tash to review before it replaces the live build copy**)
**The Sydney child custody page's "Your children have rights of their own" section (`#rights`) is rewritten, because it rests on the section 60B(2) principles repealed on 6 May 2024.** The Family Law Amendment Act 2023 replaced section 60B, including the principles that children have "the right to know and be cared for by both their parents" and to spend time and communicate regularly with them, with a shorter objects provision (best interests, including safety, and giving effect to the UN Convention on the Rights of the Child). The rewrite is in `sydney-child-custody-rights-rewrite.md`.
*Also flagged on the Sydney page, not changed:* the FAQ's "two to four months" and "12 to 18 months" (unverified timeframes); "We regularly help Sydney grandparents" (unverified claim); and the export prototype in the repo still shows the quick exit (D-07) and "hundreds of Sydney families" (the built page has dropped "hundreds"; the build's ReviewNote and D-07 handling should be confirmed).
*Watch:* nothing to measure; recheck any Sydney parenting copy against this entry.
*Built 8 Dec 2026 (Ben, 8 Dec):* section 06 is replaced with Ben's final wording, which supersedes `sydney-child-custody-rights-rewrite.md`. Same component and `#rights` anchor; eyebrow "06 · Children at the centre", H2 "How does the law keep children at the centre?", five cards (Safety comes first; Relationships that matter, where safe; A voice, not a choice; Their needs, not a formula; Culture and Country) and a new In short box. "On this page" now reads "Children at the centre". **Updated Independent Children's Lawyer wording:** an Independent Children's Lawyer, where appointed, "will generally meet with a child aged five or over, unless the child does not want to or there are exceptional circumstances" (section 68LA(5A)); the card and the In short box both say so. A LEGAL REVIEW note covers the paraphrase of the new section 60B objects, section 60CC(2) and (3) and section 68LA(5A). **Tash must approve this section before launch.** The flagged FAQ timeframes and the grandparents claim now carry review notes too; their wording is unchanged.

### D-67 · 3 Dec 2026 · Ben · Decided, copy approved and prototype exported 3 Dec (**legal review by Tash still open**)
**`/melbourne/property-settlement/` owns the Victorian property settlement and consent orders searches; the hub keeps its short `#property` section; generic searches stay with the homepage and NSW searches with the Sydney page.** The page targets "property settlement lawyer(s) melbourne", "property settlements lawyer melbourne", "family law property settlement lawyer melbourne", "property settlement victoria", "consent orders melbourne" and how dividing property works for separating couples in Victoria. It does not cover parenting (links to `/melbourne/child-custody-lawyer/`) or agreements before or during a relationship (links to `/melbourne/prenuptial-agreements/`). The Sydney twin is reached only through the header city switch (D-49). Title "Property Settlement Lawyers Melbourne | Consent Orders | Nolan" (62 characters), H1 "Property settlement lawyers in Melbourne" (Ben, 3 Dec). Anastasia Simes is author and Tash Nolan `reviewedBy`, as on the Melbourne prenup and child custody pages; experience copy says "more than a decade" (Ben, 3 Dec). The hub's "Dividing property and assets" routing card text becomes "Property settlement lawyers in Melbourne" (Ben, 3 Dec). Source text is the live page 15915 (Ben, 3 Dec: SS's 10 Nov document could not be found, and the live page is recent). Copy: `melbourne-property-draft-v1.md`.
*Evidence (Search Console via Windsor.ai, 2 Dec 2025 to 1 Dec 2026, pulled 3 Dec, `melbourne-property-gsc-baseline.csv`):* page 15915 drew about 10,270 impressions on 197 named queries and 4 clicks. About 4,300 were Victorian property searches: "property settlement lawyers melbourne" 1,490 at position 33.7 (2 clicks), "property settlement lawyer melbourne" 896 at 16.5, "property settlement melbourne" 252 at 19.2, "family law property settlement lawyer melbourne" 186 at 31.7, "financial property settlement lawyer melbourne" 165 at 41.5, "property settlements lawyer melbourne" 154 at 18.0, "family property settlement melbourne" 137 at 23.2, "divorce property settlement melbourne" 134 at 48.0, "property settlement victoria" 92 at 40.5. About 3,700 were generic searches the homepage should hold ("property settlement lawyers" 1,760 at 46.3, "property settlement lawyer" 732 at 40.4), confirming the cannibalisation in the Sydney build notes. About 1,640 were conveyancing searches ("real estate settlement services melbourne" 324 at 11.4), which a "lawyers" title should shed; Google's results for "property settlement melbourne" are mostly conveyancers. About 205 were phone and brand searches. Consent orders searches are small but on page one: "consent orders melbourne" 58 at 2.7 on 15915, "consent order melbourne" 37 at 1.0 on the hub (about 150 across Nolan pages), hence "Consent Orders" in the title. "Family property lawyer melbourne" wording drew about 75 impressions, at positions 41 to 46. The plural "lawyers" drew more impressions than the singular.
*Competitors (3 Dec):* Melbourne Family Lawyers, BN Law and Unified Lawyers lead web results for "property settlement lawyer melbourne" (search tool, not Google; positions approximate). Melbourne Family Lawyers mentions 10 June 2025 but not wastage, companion animals or any Victorian machinery, and publishes fee ranges; Unified does not mention the 2025 changes or anything Victorian, quotes hourly rates and leans on "specialises". Both have seven FAQs. The page aims to be the clearest correct account of the law since 10 June 2025, with the Victorian points (Land Use Victoria, the State Revenue Office exemption, intervention orders, the Relationships Register, the Wills Act) that none of them covers.
*Twin check:* draft 1.5% and built prototype 3.1% against `property-settlement-sydney.html` (main content, review notes excluded, names neutralised, five-word shingles); 4.7% against the Melbourne prenup page and 6.1% against the Melbourne hub. Limit 30% (D-51). Prototype: `property-settlement-melbourne.html`.
*Watch:* the Victorian terms above weekly from launch, for this page and the hub separately; "property settlement lawyer(s)" on the homepage, to see the generic searches settle there (D-17); clicks against the four-click baseline.

### D-68 · 3 Dec 2026 · Ben · Decided (licence confirmed 8 Dec)
**The Melbourne property hero uses Anastasia's portrait (as D-65); the 385 Bourke Street entrance photograph goes in the rooms image slot near "Your Melbourne lawyer".** The photo (`public/images/entrance-to-385-bourke-street-melbourne-d25a221d.webp`, 1600 × 1067, on the homepage) is clearly Bourke Street, but it looks like a professional architectural photograph and shows identifiable passers-by. It goes on the page only once its source and licence are confirmed; otherwise the slot is left out, as on the prenup page. No Bligh Street room presented as Melbourne, and no stock photographs.
*Answered 8 Dec 2026 (Ben):* the photograph was paid for and is safe to use. It stays on the homepage and the Melbourne property page, and the CHECK note on the property page is removed.
*Watch:* nothing to measure.

### D-69 · 3 Dec 2026 · Ben · Decided
**Two Sydney property page items go to Tash as review notes, not copy changes:** "allow a couple of months" for the court's review of consent orders and "about three to six months" in the FAQ (unverified timeframes, as flagged on Sydney child custody in D-66), and "Applications are regularly returned for technical problems" (unverified claim). The Melbourne page avoids both.
*Also noted:* the hand-off named post-separation financial agreements as "section 90C or 90UC". The Melbourne draft uses 90C or 90D for married couples and 90UD for de facto couples after separation, with a LEGAL REVIEW note.
*Built 8 Dec 2026:* the three items carry review notes on the Sydney property page (the consent orders paragraph in `#how`, and the two FAQ answers). Wording unchanged.

### D-70 · 9 Dec 2026 · Ben · Decided
**The bare city folders redirect to the city hubs: `/sydney/` goes to `/sydney/family-law/` and `/melbourne/` goes to `/melbourne/family-law/`, each in a single 301.** The hubs stay where they are (D-23, D-24), and no separate pages are built at `/sydney/` or `/melbourne/`, because they would compete with the hubs. In the `URL_MODE=A` fallback, they go to `/family-lawyer/` and `/melbourne-family-law/`.
*Evidence:* Ben found that `/sydney` returned a 404 on staging. Neither bare folder had a row in `REDIRECT-MAP.csv`.
*Watch:* Search Console "Not found" report after launch (as D-18).

### D-71 · 13 Dec 2026 · Tash and Ben · Decided with you
**The Melbourne mediation page is paused: `/melbourne/mediation/` (and the option A `/melbourne-mediation/`) 301 to the Melbourne hub, the Melbourne menu has no Mediation item, and Melbourne links that said "family law mediation in Melbourne" go to the hub's `#mediation` section.** Mediation stays on the Sydney page only. This replaces D-27's Melbourne mediation page until a Melbourne mediator joins; the page is in git history.
*Evidence:* Tash on the review board, 13 Dec: no one mediates in Melbourne; at this stage it is Jessica and Tash in Sydney (answers Q-11). Ben chose the redirect, 13 Dec. The page had never been live, so no search history is lost.
*Also answered (Q-6):* the firm offers shuttle mediation, and it cannot act for parties it has conducted a mediation for (Tash, 13 Dec). The Sydney mediation page says both.
*Still open:* Tash's own Melbourne copy (hub mediation section) still says the Melbourne practice offers mediation in person or by video; Ben to check with Tash.

### D-72 · 14 Dec 2026 · Ben · Decided
**Four launch calls on Tash's 13 Dec amends.**
1. *Privacy Officer email:* the firm's general inbox, info@nolanlawyers.com.au, held once as `firmEmail` in `src/config/offices.ts` and shown in the Privacy Policy's contact section.
2. *People no longer at the firm:* the 15 imported profiles not on Tash's Our people list are not served (`RETIRED_PROFILES` in `routes.ts`), and each old URL 301s to `/our-team/` in both URL modes. A page about someone who has left would mislead callers, and the old URLs earn little (anthony-saba was the highest, 743 impressions in 12 months).
3. *Sydney child custody H1:* Tash's "Child custody and parenting lawyers in Sydney". The title tag still leads with "Child Custody Lawyer Sydney".
4. *"Accredited Specialist":* left off the Our people titles, in line with D-05. The imported profile pages for Sandra Banjamin and Christopher Kissoglou still list the accreditation in their body copy (as does Anastasia Simes's page, of the firm); unchanged here.
*Evidence:* Ben, 14 Dec, "Yes, all four".
*Watch:* Search Console "Not found" and redirect reports for the 15 profile URLs after launch (as D-18).

### D-73 · 15 Dec 2026 · Tash and Ben · Decided
**Doyle's Guide recognition follows Tash's written table (her email of 14 Dec), not her signature badges.** Tash: Family & Divorce 2023 Recommended, 2024 Recommended, 2025 Leading, 2026 Recommended, 2027 Leading; Parenting & Children's Matters 2024 Recommended, 2025 Leading, 2026 Leading, 2027 Recommended; High-Value & Complex Property 2026 Recommended. The firm (Family & Divorce Law Firms, Sydney): Recommended 2024 to 2027, not listed in 2023. Pages that said otherwise are corrected, and the 2024 Leading Parenting badge is off Tash's profile.
**"Accredited Specialist" appears in Sandra Banjamin's and Christopher Kissoglou's Our people titles.** Tash confirmed on 14 Dec that both hold the Law Society accreditation. D-05 still bars "specialist" everywhere else; the rule check allows the exact credential on the Our people page only.
*Evidence:* Tash's reply of 14 Dec to Ben's five questions; Ben, 15 Dec: "go with her written response".
*Still to tidy after launch:* the About and Doyle's recommended pages carried over from WordPress still use older wording ("Leading Recommended family law firm", "Highly Recommended").

### D-74 · 15 Dec 2026 · Ben · Decided
**The Resources page gets topic filters, one per practice area in the main navigation (Parenting & Children, Property & Finances, Separation & Divorce, Financial Agreements, Mediation), and practice pages list related guides from the same topics.** Each article's topics are set in `src/site/topics.ts` (main topic first, at most one second topic), outside `src/content/imported` so a re-import cannot wipe them. The filters are links to fragments of `/resources/` (for example `/resources/#parenting`), filtered in CSS: no new URLs, one page for search engines, every article still a plain link, and it works without JavaScript. Sydney child custody and Sydney mediation, which had no related reading, get a "Related reading" section; pages with their own approved related reading cards keep them and get a "See all guides on ..." link under them; the city hubs link to all guides.
*Evidence:* Ben, 15 Dec: the flat list was a divergence from the plan "but not a bad one"; "Ok let's build the categories as you suggested". Starting point for each article's topic: its old WordPress category (all 37 had exactly one).
*Watch:* the `resources_filter` event (topic picked) once GTM is live; if one topic draws real search demand, it could become its own page later (a new URL, so a decision of its own).

### D-75 · 16 Dec 2026 · Ben · Decided
**About us is designed and built for launch, at its existing URL `/about-us/`, and leads with "family law firm" rather than "About Us".** Title "Family Law Firm in Sydney & Melbourne | About Nolan", H1 "A family law firm in Sydney and Melbourne", an AboutPage schema carrying both offices. The page keeps the firm's own ideas from the WordPress version (the six ways of working, the "bulldog lawyer is outdated" view) in calmer wording, and adds the Doyle's Guide list 2023 to 2027, the people (Tash, Jessica, Anastasia), both offices, accreditations, routing cards, five FAQs and a two-office consultation band. Design: "Nolan About Us" canvas; prototype `export/about-us.html`; built in `src/site/pages/about/`.
*Evidence:* Search Console, last 12 months: `/about-us/` is Google's page for "family law firm sydney" (1,162 impressions, position 6.6, 0 clicks) and lands brand searches ("nolan lawyers" 365 at 2.3, "nolan family lawyers" 103 at 2.7). The homepage holds "family lawyers sydney". Launch moved to Monday 21 December for Chad's review (Ben, 16 Dec), which made room to build it now rather than carry the old page over (D-22).
*Not claimed until confirmed:* that Tash founded the firm (the page says she "leads" it); Anastasia's one-line summary is new and on Tash's review list.
*Watch:* clicks for "family law firm sydney" and brand queries on `/about-us/` against this baseline.

### D-76 · 16 Dec 2026 · Chad and Ben · Decided
**The header is one design on every page.** At 1321px and wider the phone strip now sits inside the sticky header, so both numbers stay on screen as you scroll. It shows the two numbers with equal weight ("Sydney (02) …", "Melbourne (03) …", the page's own city first) and no office name or street address. The header button and the mobile menu button say "Contact us" on every page; the per-page menu labels ("Book a consultation", "Talk to us about your settlement" and so on) are gone. In the main navigation Mediation now sits with the services, before Our People. Anchor offset rises to 140px at that width to clear the taller header. Supersedes the strip layout in D-30.
*Evidence:* Chad, call of 16 Dec: the bold Sydney number and address read as Sydney-first; "Contact us" is clearer than "Talk to us"; the numbers disappeared on scroll.
*Watch:* `call_click` by `position` (strip, nav, call-button) once tracking is live.

### D-77 · 16 Dec 2026 · Chad and Ben · Decided
**Doyle's Guide recognition is shown as crests, and written out in full once.** The homepage Recognition band is now a heading, one line and the crests, with "See every ranking" linking to `/about-us/#recognition`. The year-by-year list lives only on About us, the single written version for search; About also shows the crests, and Our people gets a "Recognised by our peers" band. Crests come from the firm's December 2025 uploads to WordPress (`src/components/DoylesCrests.tsx`), limited to Tash's six that match D-73. Not shown until confirmed: 2024 Leading Parenting (D-73 says Recommended) and 2025 Recommended Family Law (owner unknown). Missing and requested from Tash: every 2027 crest, 2024 Recommended Parenting, 2025 Leading Parenting, and any firm crests.
*Evidence:* Chad, 16 Dec: the homepage block "is really wordy", wants the logos "trailing across" under a short line; Ben: crests give instant recognition, keep the words once for Google.

### D-78 · 16 Dec 2026 · Chad · Decided
**Our people shows everyone in one grid.** Tash is first, beside Chad, rather than featured in a large card above everyone.
*Evidence:* Chad, 16 Dec: "for Tash just to be included in the regular thing".

### D-79 · 16 Dec 2026 · Chad · Decided
**Jessica Swain is not presented as a Nationally Accredited Mediator anywhere on the site.** Her accreditation has lapsed until she completes a refresher. Removed from the Sydney mediation page (her card, the copy that said "both" mediators, the service schema and her Person node there), the Sydney hub, About us, her credentials in `src/config/people.ts`, the AIFLAM badge on her profile, and two articles. Sydney mediation is now presented as led by Tash. Restore when Jessica is re-accredited.
*Evidence:* Chad, call of 16 Dec.

### D-80 · 19 Dec 2026 · Ben · Proposed
**Tash's two 2027 Doyle's crests are shown first: Leading Family Law and Recommended Parenting Law.** Chad's 16 Dec email held Doyle's full 2027 packs (every tier for Family and for Parenting), not just Tash's. The two used are the ones that match her written table (D-73): 2027 Family & Divorce Leading, 2027 Parenting & Children's Matters Recommended. Standard versions, trimmed and converted to 278px WebP like the others; the "Reverse" versions in the email weren't needed because the navy band already puts each crest on a light tile. Still not received: the firm's own 2027 crest, 2024 Recommended Parenting and 2025 Leading Parenting.
*Evidence:* Chad's email of 16 Dec 2026 ("Doyles logos attached"); Tash's table in D-73.

### D-81 · 19 Dec 2026 · Ben · Decided
**The homepage shows the Doyle's crests twice: under the accreditation badges near the top, and again in the navy Recognition band.** About us stays the one written, year-by-year list, so the rankings are still searchable in one place (D-77). Refines D-77, which had the crests in the navy band only.
*Evidence:* Ben, 19 Dec: Chad is keen for all the firm's logos to be on the homepage; "stack doyles logos under their accreditation badges right up top and then again in that dark blue section".

---

## Open questions (become decisions when answered)
| # | Question | Who |
|---|---|---|
| ~~Q-1~~ | ~~URL structure~~ Answered 12 Nov: option B in one hit at launch (D-23). Let Chad know at the week 2 call | Ben |
| ~~Q-2~~ | ~~Sydney hub URL~~ Answered 12 Nov: `/sydney/family-law/` (D-24) | Ben |
| Q-3 | Does `/consent-orders/` redirect to property settlement, stay as a hub, or split? | Ben |
| Q-4 | Melbourne address: Level 23 or Level 33, 385 Bourke St (the older call-experience brief, removed 14 Nov, said "L33/385 Bourke St") | Ben, against the GBP |
| ~~Q-5~~ | ~~Articles: import or keep WordPress~~ Answered 12 Nov: import once (D-35) | Ben, with Claude Code |
| ~~Q-6~~ | ~~Shuttle mediation, and acting after mediating~~ Answered 13 Dec: yes to shuttle; the firm cannot act for parties it has mediated for (D-71) | Tash |
| ~~Q-7~~ | ~~Does the Melbourne office offer mediation?~~ Answered 12 Nov: yes (D-27). Who mediates there is still to confirm | Chad |
| ~~Q-8~~ | ~~Property master text~~ Answered 10 Nov: Ben supplied it (see `claude/property-settlement-page-build-notes-nov-2026.md`) | Ben |
| Q-9 | Rank Math may hold redirects we haven't seen. Export them (Rank Math → Redirections → Export) so they can be merged into the map | Ben |
| ~~Q-11~~ | ~~Who mediates in Melbourne?~~ Answered 13 Dec: no one yet; the Melbourne mediation page is paused (D-71) | Chad |
| Q-12 | Which GTM container survives: `GTM-5LNPVM7G` or `GTM-NRSK8FD`? (D-38) | Ben |
| Q-13 | `/wp-content/uploads/`: copy the whole WordPress media library (357 items) into the build, or keep serving it from WordPress? | Ben, with Claude Code |
| Q-14 | "Specialist" in imported profiles and pages (23 files): keep, reword, or decide per person? (D-05) | Ben |
| Q-15 | Sydney hub breadcrumb label: "Sydney family law" (as built) or "Sydney" (the mediation export)? One line in `src/config/routes.ts` (the `sydneyHub` label) changes the breadcrumb and its schema | Ben |
| Q-16 | Is the firm or Anastasia a member of the Law Institute of Victoria (for the Melbourne accreditation strip)? (D-53) | Chad |
| ~~Q-17~~ | ~~Who reviews the Melbourne prenup page for legal accuracy and is named as reviewer: Anastasia or Tash?~~ Answered 22 Nov: Tash (D-54) | Ben, with Chad |
| Q-10 | Restore the "Ultimate Divorce Checklist" PDF (it still gets search traffic), or redirect it? | Ben |
