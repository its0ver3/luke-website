# Luke Harnell Lift - Design PRD

## Brand Overview
**Brand**: Luke Harnell Lift
**Positioning**: Premium online coaching & personal training for adults who want real results
**Vibe**: Dark, modern, edgy, confident — like walking into a high-end gym at night

---

## Research Summary

Analyzed: CrossFit, Gymshark, Nike Training, Alo Yoga, Jeff Nippard, Lululemon

**Key patterns across top fitness brands:**
- Dark color schemes dominate the "premium/edgy" end (Nike, Gymshark)
- Bold condensed fonts for headlines, clean sans-serif for body text
- Full-width hero sections with video or high-contrast imagery
- Minimal color palettes — usually 2-3 colors max
- Strong CTAs with high contrast against backgrounds
- Scroll-triggered animations and smooth transitions
- Community/results-focused imagery over stock photos

---

## Color Palette

| Role | Color | Hex | Notes |
|------|-------|-----|-------|
| **Background (Primary)** | Rich Black | `#0A0A0A` | Near-black, softer than pure #000 |
| **Background (Secondary)** | Dark Charcoal | `#141414` | For alternating sections, cards |
| **Text (Primary)** | Off-White | `#F5F5F5` | Easier on eyes than pure white |
| **Text (Secondary)** | Warm Gray | `#A0A0A0` | Subtitles, captions, secondary info |
| **Accent (Primary)** | Burnt Orange | `#E85D26` | Bold, energetic, stands out on dark — used for CTAs, highlights |
| **Accent (Hover)** | Lighter Orange | `#FF7A45` | Hover state for accent elements |
| **Accent (Secondary)** | Warm White | `#E8E0D8` | For subtle highlights, borders |
| **Success/Trust** | Muted Green | `#4E5948` | Testimonial accents (inspired by Nippard) |

**Why this palette**: Nike and Gymshark prove that dark backgrounds make fitness content feel premium and intense. The burnt orange accent is energetic without being aggressive (avoids generic red), and it pops beautifully against dark backgrounds. It says "fire, drive, results."

---

## Typography

### Headlines: **Bebas Neue** (Google Fonts, free)
- All-caps, condensed, bold
- Used by fitness brands everywhere because it screams strength and confidence
- Use for: hero text, section titles, service names, pricing headers

### Body Text: **Inter** (Google Fonts, free)
- Clean, modern, extremely readable at all sizes
- Slightly rounded, feels approachable — balances the intensity of the headlines
- Use for: paragraphs, descriptions, navigation links, form labels

### Accent Text: **Inter Medium/Semi-Bold**
- For CTAs, testimonial quotes, emphasized phrases
- Slightly heavier weight of body font for subtle emphasis

### Type Scale
| Element | Font | Size (desktop) | Weight | Style |
|---------|------|----------------|--------|-------|
| Hero Headline | Bebas Neue | 72-96px | 400 | Uppercase |
| Section Title | Bebas Neue | 48-56px | 400 | Uppercase |
| Subheading | Inter | 20-24px | 600 | Normal |
| Body | Inter | 16-18px | 400 | Normal |
| Caption/Small | Inter | 14px | 400 | Normal |
| CTA Button | Inter | 16px | 600 | Uppercase, letter-spacing 2px |

---

## Interactions & Effects

### Scroll Animations (AOS / GSAP / Framer Motion)
- **Fade-up on scroll**: Content blocks fade in and slide up 20-30px as they enter viewport
- **Stagger effect**: Grid items (services, testimonials) animate in one after another with 100ms delay
- **Counter animations**: Stats/numbers count up when scrolled into view (e.g., "200+ clients transformed")

### Parallax
- **Hero background**: Slight parallax on background image (moves at 60% scroll speed)
- **Between-section dividers**: Parallax image strips between major content sections
- **Layered depth**: Text overlays stay fixed while background imagery scrolls

### Hover Effects
- **CTA Buttons**: Background slides in from left on hover (wipe effect), slight scale(1.02)
- **Service cards**: Lift up with box-shadow expansion + accent border-bottom appears
- **Navigation links**: Underline slides in from left, accent color
- **Image containers**: Slight zoom (scale 1.05) with smooth 0.4s transition
- **Social icons**: Color shift to accent orange on hover

### Cursor Effects (optional, premium touch)
- Custom cursor that enlarges over clickable elements
- Or: magnetic effect on CTA buttons (button subtly follows cursor)

### Page Transitions
- Smooth fade between pages (if single-page framework)
- Or smooth scroll to sections (if single-page site)

### Loading
- Simple logo mark fade-in on initial load (keep it under 1 second)

---

## Navigation

- **Style**: Sticky top nav, transparent on hero, solid dark on scroll
- **Desktop**: Logo left, links center, CTA button right ("Book a Consult")
- **Mobile**: Logo left, hamburger right — full-screen overlay menu with large type
- **Links**: Uppercase Inter, letter-spaced, with slide-in underline hover effect
- **CTA in nav**: Accent orange button, always visible — the one persistent conversion point

---

## Imagery Direction

- **Style**: High-contrast, moody, dark backgrounds with dramatic lighting
- **Content**: Real training photos of Luke (not stock), action shots, gym environment
- **Treatment**: Slight dark overlay on hero images (50-70% opacity black gradient from bottom)
- **Aspect ratios**: 16:9 for heroes, 4:5 for portrait/about sections, 1:1 for testimonials
- **Until real photos exist**: Use dark gym/training stock photos as placeholders — sites like Unsplash have great moody gym shots

---

## Page-by-Page Design

### 1. HOME PAGE
**Purpose**: Hook visitors, establish credibility, drive to contact

| Section | Description |
|---------|-------------|
| **Hero** | Full-viewport dark background image/video of training. Big headline: "ELEVATE YOUR TRAINING" or similar. Subtext + "Book a Free Consult" CTA |
| **Social Proof Bar** | Scrolling or static: "200+ clients coached" / "5-star rated" / "X years experience" — quick trust signals |
| **What I Do** | 3-column card grid: Online Coaching, Personal Training, Program Building. Each with icon, short description, "Learn More" link |
| **About Teaser** | Split section — photo of Luke on one side, short bio + "Read More" on the other. Parallax background behind |
| **Transformation/Results** | Before/after slider or testimonial carousel with client results |
| **CTA Banner** | Full-width accent-colored section: "READY TO START?" + booking button |
| **Footer** | Logo, nav links, social icons, contact info |

### 2. ABOUT PAGE
**Purpose**: Build trust, show Luke's story and credentials

| Section | Description |
|---------|-------------|
| **Hero** | Photo of Luke with text overlay — name, title, brief tagline |
| **Story** | Long-form bio section. Who he is, why he coaches, his journey. Split layout with images |
| **Credentials** | Certifications, qualifications, years of experience — displayed as a clean grid or list |
| **Philosophy** | Training philosophy / approach — what makes him different |
| **CTA** | "Work With Me" button driving to services or contact |

### 3. SERVICES PAGE
**Purpose**: Explain offerings clearly, show pricing, drive bookings

| Section | Description |
|---------|-------------|
| **Hero** | Section title + brief intro: "FIND YOUR FIT" |
| **Service Cards** | Each service as a full card with: name, description, what's included (checklist), price, CTA button |
| **Service 1: Online Coaching** | Monthly programming, check-ins, nutrition guidance, app access, etc. |
| **Service 2: Personal Training** | 1-on-1 sessions, in-person, tailored programming |
| **Service 3: Program Building** | Custom one-off program design |
| **Comparison Table** (optional) | Side-by-side comparison of what's included in each tier |
| **FAQ Accordion** | Common questions: "How does online coaching work?", "What if I'm a beginner?", etc. |
| **CTA** | "Not sure which is right? Book a free consult" |

### 4. RESULTS / TESTIMONIALS PAGE
**Purpose**: Social proof, build confidence in potential clients

| Section | Description |
|---------|-------------|
| **Hero** | "REAL PEOPLE. REAL RESULTS." |
| **Transformation Grid** | Before/after images with client name, timeframe, brief quote |
| **Video Testimonials** (if available) | Embedded video reviews |
| **Written Testimonials** | Card-based layout with quote, client name, photo |
| **CTA** | "Your transformation starts here" + booking button |

### 5. CONTACT PAGE
**Purpose**: Convert — make it dead simple to get in touch

| Section | Description |
|---------|-------------|
| **Hero** | "LET'S TALK" — clean, simple |
| **Calendly Embed** | Embedded booking widget for free consultation |
| **Contact Form** | Simple fallback: name, email, message, what service interests you (dropdown) |
| **Contact Info** | Email, phone, social links, location/area served |
| **Map** (optional) | If he trains in a specific area/gym |

---

## Sitemap

```
lukeharnelllift.com
|
|-- / (Home)
|-- /about
|-- /services
|-- /results
|-- /contact
```

5 pages. Clean, focused, no bloat. Every page has a clear CTA driving toward booking.

---

## Responsive Breakpoints

| Breakpoint | Width | Notes |
|------------|-------|-------|
| Mobile | < 640px | Single column, stacked layout, hamburger nav |
| Tablet | 640px - 1024px | Two-column grids, condensed spacing |
| Desktop | 1024px - 1440px | Full layout, all effects active |
| Large | > 1440px | Max-width container (1440px), centered |

---

## Tech Stack Recommendation

| Tool | Purpose |
|------|---------|
| **Next.js** or **Astro** | Fast, modern framework with great SEO |
| **Tailwind CSS** | Utility-first styling, fast to build |
| **Framer Motion** or **AOS** | Scroll animations and transitions |
| **Calendly** | Embedded booking widget |
| **Vercel** or **Netlify** | Free hosting with custom domain support |
| **Google Fonts** | Bebas Neue + Inter |

---

## Design Principles (borrowed from the best)

1. **From Nike**: Dark backgrounds, premium feel, restrained color use
2. **From Gymshark**: Conversational tone, community energy, bold typography
3. **From CrossFit**: Hero-first design, community/results imagery, strong CTAs
4. **From Alo Yoga**: Clean typography pairing (display + body), luxury spacing
5. **From Jeff Nippard**: Clear service taxonomy, integrated social proof, minimal friction to conversion

---

## Quick Reference: The "Feel"

> Imagine a high-end gym at 10pm. Dark, focused, dramatic lighting.
> The equipment is clean, the music is deep bass.
> Everything feels intentional. Nothing wasted.
> That's the website.

Dark. Bold. Clean. Confident. Every element earns its place.
