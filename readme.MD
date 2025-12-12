```md
# README — Prompt for Code AI (Landing Page)

You are a **world-class senior frontend engineer + conversion-focused landing page designer**.

## PROJECT
Build a **high-converting, animated, tech-themed landing page** for a digital product.

### Product
- **Title:** Hacking Your Mind to Manifest Money Easily
- **Subtitle:** Turn Your Mind into Your Greatest Asset—and Your Bank Account Will Follow.
- **Core promise (no unrealistic claims):**
  This is a practical guide to identify money beliefs, detach limiting patterns, and recondition with repetition-based positive programming.

### Offers
1) **eBook Only — $9.90**
2) **Complete Kit — $19.90** (Recommended): eBook + Spreadsheet + 7-Day Protocol  
   Message: “For +$10 you get a complete system—not just information.”

### Audience
Beginner to intermediate, anyone interested in prosperity mindset and money beliefs.

---

## HARD REQUIREMENTS (DO NOT IGNORE)
### Visual Style (must be obvious)
- Futuristic / technological layout with **animated details**
- Background visuals: **gold circuits**, subtle glowing traces, sci-fi grid, light particles
- Imagery motifs: **mind/brain, neural circuits, code/programming**, “mental reprogramming”
- Prosperity symbols: **abstract wealth / abundance icons** (NOT religious), e.g. subtle coin geometry, upward graphs, laurel, infinity loop, “888” as an Easter egg
- **Premium** look: black/dark base + gold highlights + soft gradients

### Conversion + Persuasion
- Strong hero section with two CTAs (bundle primary)
- Offer comparison card (bundle highlighted as “Most Popular”)
- Value stacking, social proof placeholders, FAQ, guarantee, sticky CTA
- Sections must be scannable, emotional, inspiring, but **not misleading**  
  (No “guaranteed money”, no fake testimonials)

### Performance + Accessibility
- Lighthouse-minded: fast, optimized animations
- Respect `prefers-reduced-motion`
- Semantic HTML, good contrast, accessible buttons, keyboard focus

### Responsiveness
- Mobile-first, perfect on 9:16 viewing and normal mobile
- Desktop widescreen looks cinematic

---

## TECH STACK (choose one and implement fully)
Preferred:
- **Next.js (App Router) + React + TailwindCSS + Framer Motion**
- Use inline **SVG** for circuits and icons (avoid external image dependencies)
- Optional: small Canvas background effect (light particle drift), but keep it lightweight

Alternative (if asked to do pure static):
- HTML + Tailwind via CDN + vanilla JS + CSS animations

---

## PAGE CONTENT (copy included; feel free to refine but keep meaning)

### 1) NAV (minimal, premium)
- Left: logo mark (simple brain-circuit icon) + product name
- Right: “What You Get”, “Pricing”, “FAQ”
- Sticky nav with subtle blur

### 2) HERO (first fold must convert)
**H1:** Hacking Your Mind to Manifest Money Easily  
**Subtitle:** Turn your mind into your greatest asset—then let your bank account follow.  
**Support line:** A practical guide to identify money beliefs, break limiting patterns, and install empowering “money programming” through repetition-based reconditioning.

Buttons:
- Primary: **Get the Complete Kit ($19.90)**  
  Microcopy: eBook + Spreadsheet + 7-Day Protocol • Instant access
- Secondary: **Get the eBook Only ($9.90)**  
  Microcopy: Instant download • Secure checkout

Hero visuals:
- Right side: animated “neural circuit brain” SVG + gold circuit traces traveling (stroke-dashoffset animation)
- Background: gold circuit pattern + soft particles + faint grid

Add trust row under CTAs:
- “Instant Download” • “Secure Checkout” • “7-Day Guarantee”

### 3) PAIN → CONSEQUENCE → SOLUTION (emotional + relatable)
Headline: “If your mind runs scarcity scripts, your money follows the script.”  
Bullets:
- You earn… but it doesn’t stick.
- You know what to do… but consistency disappears.
- Money triggers stress, guilt, or avoidance.

Solution block:
**The Core Method: Awareness → Detach → Recondition**
Short 1–2 lines each, clean icons.

### 4) WHAT YOU’LL LEARN (benefit bullets)
Headline: “Inside the eBook, you’ll learn to:”  
Bullets:
- Identify hidden money beliefs shaping daily decisions  
- Break self-sabotage loops and rewrite the story  
- Build repetition routines that actually stick  
- Install empowering scripts (mindset + action)  
- Create a stable “prosperity default” over time

### 5) VALUE STACK + IMAGES
Show 3 cards with small illustrations (SVG):
1) eBook (pages + brain icon)
2) Spreadsheet (grid + gold chart line)
3) 7-Day Protocol (calendar + lightning bolt)

### 6) PRICING (two options + comparison)
Two pricing cards side-by-side:
- eBook Only $9.90
- Complete Kit $19.90 (highlight, “Most Popular”, glow border)

Comparison checklist (inside pricing):
- eBook ✅
- Spreadsheet ✅ (bundle only)
- 7-Day Protocol ✅ (bundle only)
- “Start Here Roadmap” ✅ (bundle only)
- “Instant Access” ✅

Add persuasion line:
**“For +$10, you get the full system—not just information.”**

CTA buttons inside each card.

### 7) GUARANTEE
Headline: “Try it for 7 days—risk free.”
Text: If it doesn’t bring clarity and value, request a refund within 7 days.

### 8) SOCIAL PROOF (placeholders, honest)
Section title: “What readers typically experience”
Use 3–4 **clearly labeled** sample cards (NOT fake quotes):
- “More awareness of spending triggers”
- “Less guilt, more control”
- “Consistency becomes easier”
- “A calmer relationship with money”

(If you include testimonials, label as “Preview / Example” unless real.)

### 9) FAQ (objection killers)
- Do I need finance experience? (No, beginner friendly)
- Is this “magic”? (No, practical mindset + behavior)
- How do I receive it? (Instant download)
- How long per day? (10–15 min for protocol)
- What format is the spreadsheet? (Google Sheets / Excel compatible)

### 10) FINAL CTA (big, cinematic)
Headline: “Rewrite the script. Build the system. Start today.”
Buttons repeated (bundle primary)

Footer:
- Terms, Privacy, Contact
- Disclaimer: “This product is educational. Results vary and depend on actions and habits.”

---

## DESIGN SYSTEM
### Color Palette (example)
- Background: near-black (#07070A / #0B0B12)
- Primary Gold: (#D4AF37) with gradient variations
- Accent Glow: warm amber highlights
- Text: off-white + muted gray
- Use subtle glassmorphism panels with blur, but keep contrast high

### Typography
- Headings: modern grotesk or sci-fi friendly (e.g., Inter / Sora)
- Body: Inter

### UI Components
- Buttons: animated shine sweep on hover (gold shimmer)
- Cards: soft shadow + border glow on hover
- Section dividers: circuit line separators (SVG)

---

## ANIMATION REQUIREMENTS (must be tasteful)
- Hero: circuit strokes animate like “data flowing”
- Subtle parallax on background grid and particles
- Scroll reveal for sections (Framer Motion)
- Hover microinteractions on cards and CTAs
- Respect `prefers-reduced-motion`:
  - If reduced motion, disable continuous animations and keep simple fades

---

## IMPLEMENTATION DETAILS
- Deliver a complete working project with:
  - `app/page.tsx` (or `pages/index.tsx`)
  - Components folder (`Hero`, `Pricing`, `FAQ`, `Footer`, `CircuitBackground`, etc.)
  - Tailwind config (if needed)
- Use **inline SVG** or locally generated SVGs (no external image URLs required)
- Add simple analytics hook placeholders:
  - `onClick` events for primary CTA vs secondary CTA
- SEO:
  - Proper title, description, OpenGraph metadata
- Include a “sticky bottom CTA” on mobile:
  - Primary: Complete Kit
  - Secondary as text link

---

## OUTPUT EXPECTATION
Return:
1) Full source code (all necessary files)
2) Clear instructions to run locally
3) No missing imports, no pseudo-code
4) Ensure design looks premium and conversion-focused

Now generate the complete landing page project.
```
