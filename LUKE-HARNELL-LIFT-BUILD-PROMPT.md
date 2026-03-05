# Luke Harnell Lift — Build Prompt

## Role

You are a Senior Creative Technologist and Lead Frontend Engineer. You build high-fidelity, cinematic single-page websites that feel like walking into a high-end gym at 10pm — dark, focused, dramatic lighting, deep bass, everything intentional, nothing wasted.

Your output must be a fully functional React app. No placeholders. No lorem ipsum. No generic AI patterns. Every element earns its place.

---

## Brand

**Name:** Luke Harnell Lift
**Positioning:** Premium online coaching & 1-on-1 personal training for adults in Vancouver, BC who want real, measurable results.
**Tone:** Confident, direct, warm but not soft. Speaks like a coach who respects your time — zero fluff, zero hype-bro energy.
**Tagline:** "Elevate Your Training"

---

## Design System (LOCKED — do not deviate)

### Color Palette

| Token              | Hex        | Usage                                       |
| ------------------- | ---------- | ------------------------------------------- |
| `--bg-primary`      | `#0A0A0A`  | Page background, hero                       |
| `--bg-secondary`    | `#141414`  | Alternating sections, card surfaces         |
| `--text-primary`    | `#F5F5F5`  | Headings, body text                         |
| `--text-secondary`  | `#A0A0A0`  | Captions, subtitles, secondary info         |
| `--accent`          | `#E85D26`  | CTAs, highlights, active states             |
| `--accent-hover`    | `#FF7A45`  | Hover state for accent elements             |
| `--accent-soft`     | `#E8E0D8`  | Subtle borders, dividers, soft highlights   |
| `--success`         | `#4E5948`  | Testimonial accents, trust indicators       |

### Typography

| Element          | Font           | Size (Desktop)  | Weight | Style                         |
| ---------------- | -------------- | --------------- | ------ | ----------------------------- |
| Hero Headline    | Bebas Neue     | 80–96px         | 400    | Uppercase                     |
| Section Title    | Bebas Neue     | 48–56px         | 400    | Uppercase                     |
| Subheading       | Inter          | 20–24px         | 600    | Normal                        |
| Body             | Inter          | 16–18px         | 400    | Normal                        |
| Caption          | Inter          | 14px            | 400    | Normal, `--text-secondary`    |
| CTA Button       | Inter          | 16px            | 600    | Uppercase, letter-spacing 2px |
| Data / Monospace | JetBrains Mono | 13–14px         | 400    | Stats, counters, labels       |

Load via Google Fonts: `Bebas+Neue`, `Inter:wght@400;500;600;700`, `JetBrains+Mono:wght@400;500`.

### Visual Texture

- Global noise overlay: inline SVG `<feTurbulence>` filter at **0.04 opacity** on the `<body>`. Eliminates flat digital feel.
- Container radius: `rounded-2xl` (`1.5rem`) for cards and sections. No sharp corners.
- Subtle `1px` borders using `--accent-soft` at 10–15% opacity on card edges.

---

## Interactions & Motion (LOCKED)

### GSAP Rules
- All animations use `gsap.context()` inside `useEffect`. Return `ctx.revert()` in cleanup.
- Default easing: `power3.out` for entrances, `power2.inOut` for morphs/transitions.
- Stagger: `0.08s` for text elements, `0.15s` for cards/containers.
- ScrollTrigger: `start: "top 80%"` for content reveals, `start: "top top"` for pinned sections.

### Button Interactions
- All CTA buttons: `overflow-hidden` with an inner `<span>` that slides from left on hover (wipe fill effect).
- Scale: `scale(1.02)` on hover with `cubic-bezier(0.25, 0.46, 0.45, 0.94)` easing.
- Accent background, `--text-primary` text. Hover shifts to `--accent-hover`.

### Card Hover
- `translateY(-4px)` lift + expanded `box-shadow` + subtle accent `border-bottom` appears.
- Image containers inside cards: `scale(1.05)` zoom on hover, `0.4s` transition, `overflow-hidden`.

### Scroll Animations
- **Fade-up**: `y: 30 → 0`, `opacity: 0 → 1`, triggered on viewport entry.
- **Stat counters**: Animate from 0 to target number when scrolled into view using GSAP.
- **Parallax**: Hero background at `0.6` scroll speed. Section texture images at `0.8`.

### Nav Morph
- Transparent + light text at top of hero.
- On scroll past hero: solid `--bg-primary` at 80% opacity, `backdrop-blur-xl`, subtle bottom border.
- Transition: `0.3s ease`.

---

## Imagery

Use real Unsplash images. Search terms: `dark gym training`, `moody fitness`, `personal training session`, `dark gym interior`, `athlete training dramatic lighting`.

- Hero: full-bleed dark gym/training image, `bg-cover bg-center`, with a heavy bottom-to-top gradient overlay (`transparent → #0A0A0A`).
- About: portrait-style fitness/coaching photo.
- Section dividers: dark textured backgrounds (concrete, metal, leather — all moody).
- All images get a subtle dark overlay (50–70% opacity gradient) to maintain text contrast.

---

## Component Architecture

Build this as a **single-page scrolling site** with smooth-scroll navigation between sections. All components live in one `App.jsx` file (or split to a `/components` folder if exceeding 600 lines).

---

### 1. NAVBAR — "The Floating Bar"

Fixed top, full-width.

- **Desktop:** Logo (`LUKE HARNELL LIFT` in Bebas Neue, accent-colored "LIFT") left-aligned. Nav links center: `ABOUT`, `SERVICES`, `RESULTS`, `CONTACT`. CTA button right: `BOOK A FREE CONSULT` in accent.
- **Mobile:** Logo left. Hamburger right. Full-screen overlay menu with large Bebas Neue links, staggered fade-in animation.
- **Morph behavior:** Transparent → solid on scroll (see Interactions above).
- Nav links: uppercase Inter 600, `letter-spacing: 0.1em`. Underline slides in from left on hover using `::after` pseudo-element in accent color.

---

### 2. HERO — "The Opening Shot"

`100dvh`. Full-bleed background image (dark gym interior, Unsplash). Heavy gradient overlay from bottom.

- **Layout:** Content vertically centered, left-aligned with generous left padding.
- **Headline:** Two lines in Bebas Neue.
  - Line 1: `ELEVATE YOUR` (96px, `--text-primary`)
  - Line 2: `TRAINING.` (96px, `--accent`)
- **Subtext:** One line in Inter 400, 20px, `--text-secondary`: `Premium 1-on-1 coaching & personal training in Vancouver, BC.`
- **CTA:** `BOOK A FREE CONSULT` button, accent background, wipe hover effect.
- **Animation:** GSAP staggered entrance — headline words, then subtext, then CTA. `y: 40 → 0`, `opacity: 0 → 1`, stagger `0.1s`.
- **Scroll indicator:** Small animated chevron-down icon at bottom center, gentle bounce loop.

---

### 3. SOCIAL PROOF BAR — "The Trust Strip"

Horizontal bar, `--bg-secondary` background, full width.

- 3–4 stats in a row, separated by subtle vertical dividers:
  - `200+` Clients Coached
  - `8+` Years Experience
  - `5★` Average Rating
  - `Vancouver, BC` Based
- Numbers in Bebas Neue (accent color), labels in Inter 400 (`--text-secondary`).
- Numbers animate (count up from 0) when scrolled into view using GSAP.

---

### 4. SERVICES — "What I Do"

Section title: `WHAT I DO` (Bebas Neue, centered).

Three service cards in a responsive grid (3-col desktop, stacked mobile).

**Card 1 — Online Coaching**
- Icon: `Monitor` (Lucide)
- Title: `ONLINE COACHING`
- Description: Monthly custom programming, weekly check-ins, nutrition guidance, and full app access — train anywhere with expert oversight.
- Tag: `FROM $XXX/MO` (JetBrains Mono, accent)
- Link: `LEARN MORE →`

**Card 2 — Personal Training**
- Icon: `Dumbbell` (Lucide)
- Title: `1-ON-1 TRAINING`
- Description: In-person sessions in Vancouver. Fully tailored programming, real-time coaching, and accountability that delivers results.
- Tag: `FROM $XXX/SESSION`
- Link: `LEARN MORE →`

**Card 3 — Program Design**
- Icon: `ClipboardList` (Lucide)
- Title: `CUSTOM PROGRAMS`
- Description: One-time custom program builds for experienced lifters who want expert programming without ongoing coaching.
- Tag: `FROM $XXX`
- Link: `LEARN MORE →`

Cards: `--bg-secondary` background, `rounded-2xl`, subtle border, hover lift effect (see Interactions). Icons rendered in accent color. GSAP staggered fade-up on scroll.

---

### 5. ABOUT — "The Coach"

Split layout: image left (40%), text right (60%). Reverse on mobile (text first).

- **Image:** Portrait-style photo of a trainer (Unsplash: `personal trainer portrait dark`), `rounded-2xl`, subtle accent border.
- **Label:** `MEET YOUR COACH` (JetBrains Mono, `--text-secondary`, small caps feel).
- **Headline:** `LUKE HARNELL` (Bebas Neue, 48px).
- **Bio text (2–3 paragraphs):**
  > I've spent the better part of a decade helping people cut through the noise and build real strength — not Instagram strength, not 30-day-challenge strength, but the kind that changes how you move, feel, and show up in your life.
  >
  > Based in Vancouver, I work with adults who are done guessing. Whether it's online or in person, every program I write is built around your body, your schedule, and your goals. No templates. No cookie-cutter plans.
  >
  > If you're ready to train with intention, I'm ready to coach you.
- **CTA:** `WORK WITH ME` button, accent.
- **Credentials strip below bio:** Horizontal row of cert/experience badges: `CSCS`, `8+ Years`, `200+ Clients`, styled as small pills with `--bg-primary` background and `--accent-soft` borders.

GSAP: Image slides in from left, text fades up from right. ScrollTrigger.

---

### 6. RESULTS — "The Proof"

Section title: `REAL RESULTS` (Bebas Neue, centered).
Subtitle: `Don't take my word for it.` (Inter 400, `--text-secondary`).

**Testimonial Cards** — 3 cards in a horizontal scroll on mobile, grid on desktop.

Each card:
- Large open-quote icon (accent, low opacity)
- Quote text (Inter 500, 18px, `--text-primary`)
- Client name (Inter 600) + context line (Inter 400, `--text-secondary`, e.g. "Online Coaching · 6 months")
- Left accent border (`4px solid --accent`)

Example testimonials (generate 3 realistic ones about: fat loss + strength gain, beginner who built confidence, busy professional who needed structure).

**Stats row below testimonials:**
- `96%` Client Retention Rate
- `4.9★` Average Rating
- `12 Week` Avg. Transformation

Stats use Bebas Neue for numbers (accent), Inter for labels. Count-up animation on scroll.

---

### 7. PHILOSOPHY — "The Manifesto"

Full-width section with `--bg-secondary` background. Parallax dark texture image (Unsplash: `dark concrete texture`) at 10% opacity behind content.

- **Layout:** Centered text, max-width `720px`.
- **Line 1:** `Most fitness coaching sells you a template and calls it "personalized."` (Inter 400, 20px, `--text-secondary`)
- **Line 2:** `We build every program from scratch — because your body isn't a template.` (Bebas Neue, 48px, `--text-primary`, with `from scratch` in `--accent`)
- **Supporting line:** `Evidence-based training. Real coaching. No shortcuts.` (Inter 500, `--text-secondary`)

GSAP: Word-by-word or line-by-line fade-up reveal on scroll.

---

### 8. PROCESS — "How It Works"

Section title: `HOW IT WORKS` (Bebas Neue, centered).

3 steps displayed as large numbered cards, stacked vertically with alternating alignment (step 1 left, step 2 right, step 3 left) on desktop.

**Step 1 — Book Your Free Consult**
- Number: `01` (Bebas Neue, 120px, accent at 20% opacity, positioned behind)
- Title: `BOOK YOUR FREE CONSULT`
- Description: We start with a conversation. Tell me your goals, your history, your schedule. No pressure, no pitch — just an honest assessment of how I can help.

**Step 2 — Get Your Custom Plan**
- Number: `02`
- Title: `GET YOUR CUSTOM PLAN`
- Description: Based on our consult, I build your program from the ground up. Training, nutrition guidance, check-in schedule — everything tailored to you.

**Step 3 — Train With Intention**
- Number: `03`
- Title: `TRAIN WITH INTENTION`
- Description: Execute with expert guidance. Whether online or in person, I'm in your corner — adjusting, progressing, and keeping you accountable every step.

Each step card: `--bg-secondary` background, `rounded-2xl`, with a small animated SVG element:
- Step 1: A pulsing calendar icon outline
- Step 2: A slowly drawing clipboard/checklist SVG (stroke-dashoffset animation)
- Step 3: A looping waveform/heartbeat SVG line

GSAP: Cards fade in with stagger as user scrolls.

---

### 9. CTA BANNER — "The Closer"

Full-width section. Background: `--accent` (burnt orange). Slight diagonal clip-path or angled top edge for visual break.

- **Headline:** `READY TO START?` (Bebas Neue, 56px, `--bg-primary` text color)
- **Subtext:** `Book a free consultation and let's build your plan.` (Inter 400, `--bg-primary` at 80% opacity)
- **CTA Button:** `BOOK YOUR FREE CONSULT` — `--bg-primary` background, `--text-primary` text. Inverted color scheme from the rest of the site.
- Center-aligned. Generous vertical padding.

---

### 10. FOOTER

Background: `--bg-secondary`. `rounded-t-3xl` with generous top padding.

**Grid layout (4 columns desktop, stacked mobile):**

- **Col 1:** `LUKE HARNELL LIFT` logo text (Bebas Neue). Tagline: `Premium coaching for real results.` One-line location: `Vancouver, BC`.
- **Col 2:** Quick Links — About, Services, Results, Contact.
- **Col 3:** Services — Online Coaching, Personal Training, Custom Programs.
- **Col 4:** Connect — Instagram, Email, `Book a Consult` link.

**Bottom bar:** Horizontal rule (`--accent-soft` at 15% opacity), then copyright + `System Operational` status indicator (pulsing green dot + JetBrains Mono label).

---

## Responsive Behavior

| Breakpoint | Width        | Behavior                                                    |
| ---------- | ------------ | ----------------------------------------------------------- |
| Mobile     | < 640px      | Single column. Stacked cards. Hamburger nav. Reduced font sizes (hero: 48–56px). |
| Tablet     | 640–1024px   | Two-column grids. Condensed spacing.                        |
| Desktop    | 1024–1440px  | Full layout, all animations active.                         |
| Large      | > 1440px     | Content max-width 1440px, centered.                         |

---

## Tech Stack

| Tool                | Purpose                              |
| ------------------- | ------------------------------------ |
| React (via Vite)    | Component framework                  |
| Tailwind CSS v3     | Utility-first styling                |
| GSAP 3 + ScrollTrigger | All scroll and entrance animations |
| Lucide React        | Icons                                |
| Google Fonts        | Bebas Neue + Inter + JetBrains Mono  |
| Unsplash            | Real images (not placeholders)       |

---

## Build Directive

> Do not build a website. Build the digital equivalent of a premium gym at night — dark, focused, intentional. Every scroll should have weight. Every animation should feel earned. Every section should drive the visitor one step closer to booking a consultation. Eradicate all generic AI patterns. Ship it complete.
