# NeoVision Studio — Mentor Workbook
## Build a Premium, High-End, Awwwards-Level Agency Portfolio
### Inspired by Shopify Editions Winter ’26 × structured like a Zera-class studio site

**Version:** 1.0  
**Student:** Founder, NeoVision Studio  
**Mentor role:** World-class premium website agency lead (guides every step)  
**Outcome:** End-to-end portfolio website for `neovision.studio`

---

# HOW TO USE THIS GUIDEBOOK

## Best format for you
| Format | Use for |
|---|---|
| **This Markdown file** | Best for copy-paste prompts, checklists, editing in Cursor |
| **PDF export** | Best for reading offline, printing, marking progress |
| **Canvas** | Not available in this environment — Markdown + PDF is the practical pair |

**Recommended workflow:** Keep this file open in Cursor beside your chat. Copy the **Ask your mentor** prompt at the start of each step. Check boxes as you finish. Do not skip terms.

## Rules of the school
1. **One step at a time.** Finish the current step’s “Done when” before the next.
2. **You decide. Mentor crafts.** You approve taste and truth; Cursor builds.
3. **Never ask:** “Build the whole site like Shopify.”  
   **Always ask:** “Build only [this section] using the locked brief.”
4. **No Figma required.** Design is locked in writing (visual brief), then coded.
5. **Motion last.** Structure → copy → craft → motion → ship.
6. **Honest claims only.** No fake ROI. Sample work is studio work / rebuilds, framed truthfully.

## How each step is written
Every step has the same anatomy:

- **Goal** — what “done” looks like  
- **Why it matters** — mentor reason  
- **You do** — your actions  
- **Ask your mentor** — exact copy-paste prompt for Cursor  
- **Research?** — yes/no and what to look at  
- **Keep in mind** — quality bar  
- **Avoid** — common failure modes  
- **Done when** — exit criteria  
- **Checklist** — boxes to tick  

## Progress tracker (tick as you go)

### Term 1 — Strategy
- [ ] 1.1 Master brief approved  
- [ ] 1.2 Architecture approved  
- [ ] 1.3 Project cards complete  

### Term 2 — Design + copy
- [ ] 2.1 Visual brief approved  
- [ ] 2.2 Content kit approved  

### Term 3 — Skeleton
- [ ] 3.1 Scaffold running  
- [ ] 3.2 Shell (nav/footer)  
- [ ] 3.3 Home wireframe sections  

### Term 4 — Build chapters
- [ ] 4.1 Hero  
- [ ] 4.2 Positioning  
- [ ] 4.3 Selected work  
- [ ] 4.4 Services  
- [ ] 4.5 Process  
- [ ] 4.6 Proof  
- [ ] 4.7 Close CTA + Footer  
- [ ] 4.8 Work page  
- [ ] 4.9 Med Global Care case page  
- [ ] 4.10 About + Contact  

### Term 5 — Craft
- [ ] 5.1 Real assets in  
- [ ] 5.2 Type + spacing pass  
- [ ] 5.3 Mobile pass  

### Term 6 — Motion
- [ ] 6.1 Scroll reveals  
- [ ] 6.2 Section transitions  
- [ ] 6.3 Work hovers  
- [ ] 6.4 Atmosphere / parallax  
- [ ] 6.5 Optional intro + reduced motion  

### Term 7 — Ship
- [ ] 7.1 Performance  
- [ ] 7.2 SEO  
- [ ] 7.3 Contact path works  
- [ ] 7.4 Accessibility  
- [ ] 7.5 Deploy + domain  
- [ ] 7.6 Final QA desktop + phone  

---

# LOCKED STUDIO BRIEF (do not reopen during build)

Paste this into Cursor whenever context is lost.

```
STUDIO: NeoVision Studio (neovision.studio)
TONE: Premium, high-end, trust-led
HOMEPAGE PROMISE:
We build premium websites that earn trust — and turn that trust into real outcomes for your brand.
CTA: Start your project
BUYER: Founders / owners of premium consumer brands (also OK: marketing directors / ops leads)
MARKET: Premium consumer brands — local or global. No forced niche.
SIGNATURE:
  #1 End-to-end premium brand websites (UI/UX + design + development)
  #2 3D-enhanced experiences (secondary)
  E-commerce available, not the lead offer
POV: You are the brief. Trust is the product. Outcome follows from trust.
FLAGSHIP PROJECT: Med Global Care
SUPPORTING PROJECTS: Corso Coachworks, The Sweet Jar, De Fruito
CLAIMS: No guaranteed ROI. Honest rebuild/portfolio framing. No fake metrics.
MED GLOBAL AFTER URL: https://global-care-test.preview.emergentagent.com/
MED GLOBAL BEFORE: http://www.medglobalcare.com/
QUOTE (approved draft — confirm client OK before publish):
"Honestly, it feels like a completely different brand online. The new site finally looks as serious as the care we provide — clean, premium, and easy for patients to trust. We’re genuinely happy with how it turned out."
— Med Global Care
```

### Project roles (locked)

| Project | Role | One-line |
|---|---|---|
| **Med Global Care** | Flagship | Rebuild of an unprofessional medical facilitation site into a premium, trust-led brand experience (booking flow, hospital listings, speed, SEO). |
| **Corso Coachworks** | Supporting | Coachbuilding brand — professional, premium, high-end, creative website. |
| **The Sweet Jar** | Supporting | Premium bakery brand website — elevated positioning and trust. |
| **De Fruito** | Supporting | Premium gifting / customizable gift hampers brand site. |

### Reference sites (inspiration only — never copy)

| Steal from Shopify Winter ’26 | Do not steal |
|---|---|
| Scroll rhythm, chapter hierarchy, intentional motion, atmospheric theme | Renaissance art assets, changelog content, full Rive/Theatre.js engine |

| Steal from Zera-class studios | Do not steal |
|---|---|
| Service clarity, portfolio selling trust, section jobs | Their projects, name, copy, exact visuals |

---

# TERM 1 — STRATEGY LOCK (NO CODE)

---

## Step 1.1 — Master brief approval

### Goal
Confirm the locked brief above is the single source of truth.

### Why it matters
Pretty sites without a locked offer sell nothing. Every section later must point back to trust + outcome for premium brand founders.

### You do
1. Read the Locked Studio Brief.  
2. Fix any factual error now (names, URLs, project roles).  
3. Reply in chat: `Master brief approved` or list corrections.

### Ask your mentor (copy-paste)
```
Step 1.1 — Review our Locked Studio Brief in the NeoVision workbook.
Confirm it matches everything we decided.
List any contradictions.
Do not write code.
```

### Research?
**No.** This is your business truth, not web research.

### Keep in mind
- Homepage language = premium, high-end, trust-led  
- Med Global Care = flagship  
- CTA = Start your project  

### Avoid
- Reopening niche debates every session  
- Adding “award-winning” back into homepage authority without deciding it consciously  
- Claiming live ROI for sample/rebuild work  

### Done when
- [ ] Brief text matches your reality  
- [ ] You said “Master brief approved”

---

## Step 1.2 — Site architecture (Shopify hierarchy)

### Goal
Freeze pages + Home chapter order before pixels.

### Why it matters
Editions-quality sites feel like **chapters**, not a dashboard of random blocks. Architecture is the award-level foundation.

### Recommended pages
1. Home  
2. Work  
3. About  
4. Contact  
5. Case study: Med Global Care  
6. (Later) Case pages for Corso / Sweet Jar / De Fruito  

### Home chapter order (locked recommendation)
1. **Hero** — brand dominant + promise + Start your project + atmosphere  
2. **Positioning** — short POV  
3. **Selected work** — Med Global Care first, then Corso, Sweet Jar, De Fruito  
4. **Services** — #1 sites, #2 3D, ecom secondary  
5. **Process** — 3–4 steps  
6. **Proof** — quote + soft proof  
7. **Close CTA** — Start your project  
8. **Footer**  

### You do
1. Read the order once out loud.  
2. Change at most one thing if needed.  
3. Reply: `Architecture approved` or “Swap X with Y”.

### Ask your mentor (copy-paste)
```
Step 1.2 — Lock NeoVision site architecture.
Pages + Home chapter order from the workbook.
I approve / I want this change: [write change].
No code. No visual design yet.
```

### Research?
**Light yes.** Scroll Shopify Editions Winter ’26 once and note:
- How sections feel like chapters  
- How little is in the first viewport  
- Where motion supports hierarchy  

Do **not** screenshot-copy layouts.

### Keep in mind
- One job per section  
- Hero budget: brand, one headline/promise, one short support line if needed, one CTA group, one atmospheric plane  
- No stats/service grids in hero  

### Avoid
- Adding Blog/Shop/Resources on v1  
- Putting all services in the first screen  
- Case studies before Home structure exists  

### Done when
- [ ] Pages frozen  
- [ ] Home order frozen  
- [ ] You said “Architecture approved”

---

## Step 1.3 — Project cards (all four)

### Goal
Every featured project has a 4-line portfolio card.

### Card template (copy for each project)
```
PROJECT:
ROLE: Flagship / Supporting
BRAND IS:
THEY NEEDED:
WE BUILT:
HONEST RESULT LINE: (no fake ROI)
VISUALS STATUS: have images / placeholders
URL / PROOF:
```

### Filled starters

**Med Global Care — Flagship**
```
PROJECT: Med Global Care
ROLE: Flagship
BRAND IS: Medical assistance / healthcare facilitation for international patients
THEY NEEDED: Rebuild of an unprofessional site into a serious, premium digital presence
WE BUILT: End-to-end premium rebuild — positioning, hierarchy, booking flow, hospital listings, journey, art direction, speed, SEO
HONEST RESULT LINE: High-trust premium presence replacing a weak prior site (no public ROI metrics claimed)
VISUALS STATUS: placeholders until you supply; after URL available
URL / PROOF: https://global-care-test.preview.emergentagent.com/
QUOTE: approved draft in Locked Brief
```

**Corso Coachworks — Supporting**
```
PROJECT: Corso Coachworks
ROLE: Supporting
BRAND IS: Coachbuilding brand
THEY NEEDED: Professional, premium, high-end website that still felt creative
WE BUILT: Premium creative brand website
HONEST RESULT LINE: Elevated, credible, conversion-ready brand presence
VISUALS STATUS: you will supply later
URL / PROOF: TBD
```

**The Sweet Jar — Supporting**
```
PROJECT: The Sweet Jar
ROLE: Supporting
BRAND IS: Premium bakery
THEY NEEDED: High-end site that positions them as best-in-class and builds customer trust
WE BUILT: Premium bakery brand website
HONEST RESULT LINE: Stronger brand trust and premium positioning online (honest studio framing)
VISUALS STATUS: you will supply later
URL / PROOF: TBD
```

**De Fruito — Supporting**
```
PROJECT: De Fruito
ROLE: Supporting
BRAND IS: Premium gifting — gift hampers + customizable hampers
THEY NEEDED: Premium digital presence matching the product quality
WE BUILT: Premium gifting brand website
HONEST RESULT LINE: Premium brand presence for a gifting business (honest studio framing)
VISUALS STATUS: you will supply later
URL / PROOF: TBD
```

### You do
1. Fill any TBD fields you know.  
2. Note image availability.  
3. Ask mentor to polish cards into final portfolio blurbs.

### Ask your mentor (copy-paste)
```
Step 1.3 — Turn these project cards into final short portfolio blurbs
for Home Selected Work + Work page.
Keep claims honest. No ROI invention.
Here are updates: [paste any new details]
```

### Research?
**Only if needed** for accurate category wording (e.g. coachbuilding). Do not invent client metrics.

### Keep in mind
Flagship gets the deepest case page. Supporting projects can be lighter cards at first.

### Avoid
- Fake testimonials  
- “Increased sales 300%” without proof  
- Treating all four projects as equally deep on day one  

### Done when
- [ ] Four cards exist  
- [ ] Mentor polished blurbs approved by you  

---

# TERM 2 — DESIGN + COPY (STILL LITTLE/NO CODE)

---

## Step 2.1 — Visual direction brief

### Goal
One written design system you approve before building UI.

### Why it matters
You are not a Figma designer. A written brief is how premium vibe-coding stays coherent — like a creative director’s memo.

### You must choose (required)
**Mood lean (pick one):**
- [ ] **A — Darker editorial** (cinematic, atmospheric, Winter ’26 night-gallery energy)  
- [ ] **B — Lighter gallery** (bright, airy, museum-white with strong type)

### What the visual brief must define
1. Mood paragraph (5–8 lines)  
2. Color tokens (CSS variables) — background, surface, text, accent, muted  
3. Typography — display font + body font (not Inter, Roboto, Arial, system default)  
4. Spacing scale — section padding philosophy  
5. Motion principles — purposeful, not noisy  
6. Image rules — real project stills, full-bleed heroes, no card clutter in hero  
7. Anti-patterns — no purple SaaS, no cream+terracotta cliché, no emoji UI, no pill-stat strips in hero  

### You do
1. Pick mood A or B.  
2. Paste the Ask prompt.  
3. Approve or request 2–3 concrete changes (“darker”, “accent quieter”, “display more expressive”).

### Ask your mentor (copy-paste)
```
Step 2.1 — Write NeoVision Visual Direction Brief.
Mood: [A darker editorial / B lighter gallery]
References: Shopify Editions Winter ’26 feel (not assets) + Zera-class studio structure.
Include: CSS variables, fonts, spacing, motion rules, image rules, anti-patterns.
No code yet. Output as an approve/reject brief.
```

### Research?
**Yes — visual only (30–45 min max):**
- Scroll Shopify Editions Winter ’26 for rhythm/atmosphere  
- Scroll 2–3 premium agency sites for type/spacing calm  
- Collect 5 words for mood (e.g. cinematic, precise, warm-trust, gallery, restrained)

**Do not research:** random UI kits, Dribbble card walls, purple dashboards.

### Keep in mind
- Brand must be hero-level, not a nav afterthought  
- Full-bleed atmospheric plane in hero  
- Cards only when interaction needs a container  

### Avoid
- Designing 12 pages in Canva first  
- Choosing 8 accent colors  
- Glow effects, glassmorphism overload, rounded-full pill clusters  

### Done when
- [ ] Mood chosen  
- [ ] Visual brief written by mentor  
- [ ] You replied `Visual brief approved`

---

## Step 2.2 — Content kit (all section copy)

### Goal
Short, confident copy for every Home section + nav + CTA before polishing UI forever.

### Copy rules (mentor law)
- Short lines beat paragraphs  
- One idea per section  
- Promise first, features second  
- No fake awards on homepage unless you consciously reinstate that claim  
- CTA always: **Start your project**

### Section copy slots to fill
| Section | Needs |
|---|---|
| Nav | Work, About, Contact, Start your project |
| Hero | Brand, promise, optional support line, CTA |
| Positioning | 2–4 lines POV |
| Selected work | Intro line + 4 project blurbs |
| Services | 3 offerings max on Home |
| Process | 3–4 steps with titles + one line each |
| Proof | Quote + 1 framing sentence |
| Close | CTA headline + button |
| Footer | Email placeholder, light links |
| About | Studio story short |
| Contact | Form labels / mailto |

### Placeholder contact
`hello@neovision.studio` until real contacts exist.

### You do
1. Ask mentor to draft full content kit from Locked Brief.  
2. Edit anything that doesn’t sound like you.  
3. Approve.

### Ask your mentor (copy-paste)
```
Step 2.2 — Draft the NeoVision Content Kit for all Home sections,
Work, About, Contact, and Med Global Care case page intro.
Tone: premium, high-end, trust-led.
CTA: Start your project.
Use Locked Brief. Keep lines short.
```

### Research?
**No** for copy voice. **Yes** only if you want competitor phrase checks — optional.

### Keep in mind
If a sentence could belong to any agency, rewrite it until it sounds owned.

### Avoid
- “We are passionate about digital experiences…”  
- Long “About us since childhood” stories on Home  
- Multiple CTAs competing in one section  

### Done when
- [ ] Content kit exists  
- [ ] You approved wording  

---

# TERM 3 — SKELETON (FIRST CODE)

---

## Step 3.1 — Project scaffold

### Goal
A running app with routing and Tailwind. Ugly is fine.

### Recommended stack
- React + Vite  
- Tailwind CSS  
- React Router  
- GSAP + ScrollTrigger **or** Framer Motion (install now, use lightly later)  
- Deploy target later: Netlify / Vercel / Render  

### You do
1. Send Ask prompt.  
2. Run the preview command mentor gives.  
3. Confirm browser opens without errors.

### Ask your mentor (copy-paste)
```
Step 3.1 — Scaffold NeoVision Studio portfolio.
React + Vite + Tailwind + React Router.
Routes: Home, Work, About, Contact, CaseStudy Med Global Care.
Install motion library but do not animate yet.
Follow Locked Brief naming.
Commit when runnable.
```

### Research?
**No.** Mentor handles tooling. You only need Node installed if running locally.

### Keep in mind
This step is plumbing. Do not judge beauty yet.

### Avoid
- Adding CMS, auth, blog, i18n on day one  
- Custom Webpack rabbit holes  
- Designing in CSS before sections exist  

### Done when
- [ ] `npm run dev` (or equivalent) works  
- [ ] All routes load empty shells  

---

## Step 3.2 — Shell (navigation + footer)

### Goal
Global chrome only.

### Requirements
- Desktop nav + mobile menu  
- CTA button: Start your project → Contact  
- Footer with email placeholder + links  
- Active state for current page  

### You do
Click every link on phone-width and desktop-width.

### Ask your mentor (copy-paste)
```
Step 3.2 — Build NeoVision layout shell only: Header + Footer.
CTA: Start your project.
No Home sections yet beyond empty outlet.
Match Visual Brief tokens.
```

### Research?
No.

### Keep in mind
Nav should not overpower brand on Home later.

### Avoid
- Mega-menus  
- Sticky everything with heavy blur  
- Social icon soups  

### Done when
- [ ] Nav works  
- [ ] Mobile menu works  
- [ ] Footer present  

---

## Step 3.3 — Home wire sections

### Goal
All 8 Home chapters as structured placeholders (content kit text OK, no fancy motion).

### You do
Scroll top to bottom once. Confirm chapter order.

### Ask your mentor (copy-paste)
```
Step 3.3 — Wire all Home sections as structure + Content Kit copy.
Order: Hero, Positioning, Selected work, Services, Process, Proof, Close CTA, Footer.
Placeholders for images OK.
Almost no motion.
```

### Research?
No.

### Keep in mind
If order feels wrong, fix **now** — motion won’t save bad sequence.

### Avoid
- Polishing one section for days while others are empty  
- Introducing cards everywhere  

### Done when
- [ ] Full Home scroll exists  
- [ ] Order feels right  

---

# TERM 4 — BUILD BY CHAPTERS (VIBE-CODING CORE)

## Universal session script
Use this every time:

```
Build ONLY the [SECTION] for NeoVision Home.
Follow Locked Brief + Visual Brief + Content Kit.
Do not modify other sections except shared tokens if required.
After done, tell me what to review in plain English.
```

Then give feedback like:
```
Brand bigger.
Promise shorter.
Too much whitespace / not enough.
CTA stronger.
Less clutter.
Mobile: stack feels cramped.
```

---

## Step 4.1 — Hero

### Goal
First viewport = one composition. Brand-first.

### Must include
- NeoVision as hero-level brand signal  
- Promise line  
- Start your project  
- Atmospheric full-bleed visual plane  

### Must not include
- Service grids, stats, project lists, floating badges, multiple CTAs  

### Ask your mentor
```
Step 4.1 — Build ONLY the Hero.
Brand-first NeoVision. Promise from Locked Brief.
CTA: Start your project.
Full-bleed atmospheric plane.
No cards. No stats. No overlays/badges.
```

### Research?
Optional: re-watch Winter ’26 first screen for pacing — then close it.

### Keep in mind
Brand test: if you remove the nav, is it still NeoVision?

### Avoid
- Tiny logo + huge generic headline that could be any studio  
- Inset rounded hero image cards  

### Done when
- [ ] Desktop hero feels premium  
- [ ] Mobile hero readable without pinch  
- [ ] You approved  

---

## Step 4.2 — Positioning

### Goal
Short trust-led POV. One job.

### Ask your mentor
```
Step 4.2 — Build ONLY Positioning section.
POV: You are the brief. Trust + outcome.
Short lines. No cards.
```

### Done when
- [ ] Feels like a chapter break, not a brochure dump  

---

## Step 4.3 — Selected work

### Goal
Large project presentations. Flagship first.

### Order
1. Med Global Care (flagship treatment)  
2. Corso Coachworks  
3. The Sweet Jar  
4. De Fruito  

### Ask your mentor
```
Step 4.3 — Build ONLY Selected work.
Flagship Med Global Care first with stronger visual weight.
Then Corso, Sweet Jar, De Fruito.
Large imagery. Scroll rhythm. Honest blurbs.
```

### Research?
Look at your own project screenshots when available — not competitor clones.

### Avoid
- Equal tiny cards in a 4-column grid as the only treatment  
- Long case essays on Home  

### Done when
- [ ] Flagship clearly primary  
- [ ] All four appear  

---

## Step 4.4 — Services

### Goal
Clarity like a serious studio, not a SaaS pricing table.

### Ask your mentor
```
Step 4.4 — Build ONLY Services.
#1 End-to-end premium brand websites
#2 3D-enhanced experiences
E-commerce secondary note
Keep hierarchy clear. No icon salad.
```

### Avoid
- 12 service pills  
- Fake “from $X” unless you decided pricing publicly  

### Done when
- [ ] A founder understands what to buy in 10 seconds  

---

## Step 4.5 — Process

### Goal
3–4 steps of how working with NeoVision feels.

### Suggested steps (edit with mentor)
1. Discover — brief & outcomes  
2. Design — structure & visual system  
3. Build — premium implementation (+ 3D if needed)  
4. Launch — polish, performance, handoff  

### Ask your mentor
```
Step 4.5 — Build ONLY Process (3–4 steps).
Make it feel calm and premium, not startup flowchart.
```

### Done when
- [ ] Steps reduce buyer anxiety  

---

## Step 4.6 — Proof

### Goal
Trust without fake metrics.

### Use
Med Global Care quotation + framing sentence. Soft proof only.

### Ask your mentor
```
Step 4.6 — Build ONLY Proof section.
Use approved Med Global Care quote.
No invented ROI numbers.
```

### Avoid
- Logo walls of brands you didn’t serve  
- Star widgets  

### Done when
- [ ] Quote feels human and earned  

---

## Step 4.7 — Close CTA + Footer

### Ask your mentor
```
Step 4.7 — Build Close CTA + refine Footer.
CTA: Start your project → Contact.
Email placeholder hello@neovision.studio until replaced.
```

### Done when
- [ ] Path to contact is obvious  

---

## Step 4.8 — Work page

### Ask your mentor
```
Step 4.8 — Build Work page grid.
Show roles: Flagship vs Supporting.
Link Med Global Care to case page.
```

### Done when
- [ ] All projects listed with honest labels  

---

## Step 4.9 — Med Global Care case page

### Must include (from locked case brief)
- Client context  
- Commercial challenge (trust, conversion, brand look, competitors, relaunch)  
- Strategic intervention (7 decisions)  
- Verified result = design objective only (no ROI claim)  
- Evidence: before + after URLs  
- Quote  

### Ask your mentor
```
Step 4.9 — Build Med Global Care case study page from locked brief.
Honest claims only. Include before/after links.
Quote section included.
```

### Research?
Optional: open before + after URLs to write accurate “what changed” bullets — no exaggeration.

### Done when
- [ ] Case page could be shown to a skeptical founder  

---

## Step 4.10 — About + Contact

### Ask your mentor
```
Step 4.10 — Build About + Contact pages.
About: short POV, who you serve, how you work.
Contact: Start your project form or mailto + fields for name, email, project notes.
```

### You may need to research
Form delivery options later (Formspree, Netlify Forms, etc.) — mentor can implement when shipping.

### Done when
- [ ] Someone can actually reach you  

---

# TERM 5 — CRAFT PASS

---

## Step 5.1 — Real assets

### You do (this is YOUR job heavily)
Gather for each project:
- 1–3 desktop screenshots or designed stills  
- Optional mobile still  
- Any texture/atmosphere image for hero (if not generative/code)

### Ask your mentor
```
Step 5.1 — Replace placeholders with these assets.
Optimize images for web. Maintain Visual Brief crop rules.
[Attach / link files]
```

### Research?
Yes — only for exporting clean screenshots and basic compression knowledge if needed. Mentor can optimize.

### Avoid
- Tiny blurry JPEGs  
- Watermarked random stock as “your work”  

### Done when
- [ ] Home + Work show real project visuals  

---

## Step 5.2 — Typography + spacing pass

### Ask your mentor
```
Step 5.2 — Craft pass: typography hierarchy + spacing rhythm only.
No new sections. Tighten widows, line lengths, section padding.
```

### Keep in mind
Premium = restraint. If everything shouts, nothing is premium.

### Done when
- [ ] Type feels intentional on desktop + mobile  

---

## Step 5.3 — Mobile pass

### You do
Walk through on a real phone:
- Hero  
- Work  
- Case page  
- Contact  

Write 5 friction notes max.

### Ask your mentor
```
Step 5.3 — Mobile-only fixes from my notes:
1.
2.
3.
4.
5.
```

### Done when
- [ ] You would send the phone link to a peer without apology  

---

# TERM 6 — MOTION (SHOPIFY FEELING)

**Gate:** Do not start Term 6 until Terms 4–5 are honestly done.

### Motion principles
- Purpose > spectacle  
- Guide attention through chapters  
- 60fps mindset on mobile  
- Honor `prefers-reduced-motion`  

### Build order (do not shuffle)

## Step 6.1 — Scroll reveals
Fade/rise + stagger lists.

```
Step 6.1 — Add scroll reveals only (fade/rise/stagger).
No parallax yet. Respect reduced motion.
```

## Step 6.2 — Section transitions
Soft chapter changes between major Home sections.

```
Step 6.2 — Soft section transitions between Home chapters.
Keep subtle.
```

## Step 6.3 — Work hovers
Image crop/scale or title reveal — restrained.

```
Step 6.3 — Work item hover states only.
```

## Step 6.4 — Atmosphere / parallax
Subtle depth on hero/background layers — not seasick.

```
Step 6.4 — Subtle atmospheric parallax on hero/background only.
Mobile-safe.
```

## Step 6.5 — Optional intro + reduced motion QA
```
Step 6.5 — Optional short page intro (max ~1s feel).
Audit prefers-reduced-motion across site.
```

### Research?
Yes — watch Winter ’26 **once** focusing on timing, not assets. Optionally skim GSAP ScrollTrigger patterns if mentor asks you to decide taste.

### Avoid
- Infinite scrolljacking  
- Animating every heading  
- Heavy 3D canvas on v1 homepage (3D is a service story; optional later accent)  

### Done when
- [ ] Motion helps hierarchy  
- [ ] Site still works with reduced motion  

---

# TERM 7 — POLISH + SHIP

## Step 7.1 — Performance
```
Step 7.1 — Performance pass: image weight, fonts, motion cost on mobile.
Aim for fast first feel.
```

## Step 7.2 — SEO basics
```
Step 7.2 — SEO: titles, meta descriptions, Open Graph per main page.
Brand: NeoVision Studio.
```

## Step 7.3 — Contact path
```
Step 7.3 — Make Start your project reliably deliver messages
(form endpoint or interim mailto). Use real email when I provide it.
```

## Step 7.4 — Accessibility
```
Step 7.4 — Accessibility pass: focus states, contrast, alt text, reduced motion.
```

## Step 7.5 — Deploy + domain
```
Step 7.5 — Deploy production preview and document how to connect neovision.studio.
```

## Step 7.6 — Final QA
**You do:** 20-minute checklist

Desktop
- [ ] Hero brand test  
- [ ] All links  
- [ ] Case page honesty  
- [ ] CTA  

Phone
- [ ] Menu  
- [ ] Work images  
- [ ] Form/CTA  
- [ ] Motion not janky  

### Ask your mentor
```
Step 7.6 — Fix final QA notes:
[paste bullets]
Then give me launch checklist for domain DNS.
```

### Done when
- [ ] Live on domain  
- [ ] You can send the link to a premium founder today  

---

# MENTOR HELP MAP (WHEN TO ASK WHAT)

| Situation | Ask mentor | You research |
|---|---|---|
| What section means / copy / structure | Yes | No |
| Visual taste decisions | Yes (options) | Light inspo scroll |
| Code / bugs / layout | Yes | No |
| Your real project facts / images / email | No — you provide | Your files |
| Domain DNS purchase | Mentor guides | Registrar UI click-through |
| Competitor stalking for hours | No | Avoid |
| Legal/client permission for quotes | You handle | Ask client |
| Awwwards criteria curiosity | Optional late | After v1 ships |

---

# QUALITY BAR — “AWWWARDS-LEVEL” (HONEST)

Awwwards is a craft standard, not a button. Aim for:

1. **Clear concept** — trust-led premium studio, visible in 5 seconds  
2. **Hierarchy** — chapters, not clutter  
3. **Typography excellence** — expressive + readable  
4. **Motion with meaning** — timed to content  
5. **Performance** — beautiful and fast  
6. **Mobile as design**, not afterthought  
7. **Originality** — inspired by Editions, not a clone  

**Ship a stunning v1 first.** Nominate later if you want. Mentorship priority: **client-winning site**, then awards.

---

# WHAT NOT TO DO (GLOBAL)

1. Don’t start in Figma if it stalls you  
2. Don’t copy Shopify art or Zera projects  
3. Don’t overload the first viewport  
4. Don’t chase Rive/Theatre depth-maps on day one  
5. Don’t write long marketing paragraphs  
6. Don’t invent metrics  
7. Don’t rebuild architecture every time you feel unsure — use this workbook  
8. Don’t ask for the entire site in one prompt  

---

# SESSION LOG (print / duplicate per session)

```
Date:
Step #:
What I asked mentor:
What shipped:
What I liked:
What to fix next:
Assets needed:
Decision locked today:
Next step #:
```

---

# QUICK-START: YOUR NEXT MESSAGE TO YOUR MENTOR

Copy this to begin Term 2 (if Term 1 architecture is approved):

```
I have the NeoVision Studio Build Workbook.
Master brief is approved.
Architecture is approved.
Mood choice: [A darker editorial / B lighter gallery]

Please execute Step 2.1 — write the Visual Direction Brief for approval.
No code yet.
```

If architecture is not approved yet:

```
Please execute Step 1.2 with me.
Here is my only architecture change (or "none"): ...
```

---

# APPENDIX A — MED GLOBAL CARE CASE (LOCKED SUMMARY)

**Context:** Medical facilitation company; site lagged trust needs.  
**Challenge:** Unprofessional prior site weakened trust, enquiry conversion, brand look, competitive stance, relaunch readiness.  
**Intervention:** Positioning, hierarchy, booking flow, hospital listings, journey, art direction, speed+SEO.  
**Result claimable:** Premium rebuild / high-trust presence.  
**Not claimable yet:** ROI %.  
**After:** https://global-care-test.preview.emergentagent.com/  
**Before:** http://www.medglobalcare.com/

---

# APPENDIX B — FEEDBACK LANGUAGE CHEAT SHEET

Use these phrases with your mentor:

- “Brand is too weak in the first viewport.”  
- “This section is doing two jobs — split it.”  
- “Make it feel more expensive, not busier.”  
- “Too much motion / not enough motion.”  
- “This line sounds generic — rewrite owned.”  
- “Flagship doesn’t feel primary enough.”  
- “Mobile: hero CTA below fold — fix.”  
- “Keep trust-led; remove hype.”  

---

# APPENDIX C — ASSET INTAKE LIST

Before Term 5, gather:

- [ ] NeoVision wordmark / logo (if any)  
- [ ] Med Global Care stills (2–4)  
- [ ] Corso stills (2–4)  
- [ ] Sweet Jar stills (2–4)  
- [ ] De Fruito stills (2–4)  
- [ ] Real email + socials  
- [ ] Favicon  
- [ ] OG share image (can generate late)  

---

**End of Workbook v1.0**  
Mentor stays with you step-by-step. Bring the step number every time. We build chapters — then craft — then motion — then ship.
