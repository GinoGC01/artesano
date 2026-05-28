---
name: manayunk-bar-design
description: Design system and creative direction for the Manayunk bridge bar website. A cinematic, scroll-driven experience rooted in forged metal craft, industrial Philadelphia atmosphere, and the mystique of a bar under an iconic bridge.
---

## Project Identity

**Client:** New bar under the Manayunk Bridge, Philadelphia PA  
**Reference site:** https://artesanocafemanayunk.com (same owners — café sibling, not the bar)  
**Core concept:** The website IS the experience of visiting. Scroll = walking through the space.  
**Tone:** Industrial mystique. Dark, textured, cinematic. Not a menu — an invitation.

---

## Design Direction

### The Aesthetic
**Industrial Noir meets Forged Craft.** Think: the warmth of a fire inside a steel foundry. The design lives in the tension between raw metal and the glow of candlelight. Heavy, deliberate, earned.

NOT: rustic farmhouse, generic bar template, hipster minimalism, purple gradient on white.  
YES: dark backgrounds, amber/copper warmth, iron textures, editorial typography, slow animations.

### Color Palette (CSS variables)
```css
:root {
  --color-void: #0a0806;          /* Near-black base — almost burnt */
  --color-iron: #1c1a17;          /* Dark background panels */
  --color-rust: #8b3a1a;          /* Deep rust accent */
  --color-copper: #c4622d;        /* Warm copper highlight */
  --color-amber: #d4854a;         /* Glow, hover states */
  --color-forge: #e8a96b;         /* Hot metal — primary CTA color */
  --color-ash: #a09080;           /* Muted text, secondary info */
  --color-parchment: #f2ead8;     /* Primary text on dark */
  --color-smoke: rgba(255,255,255,0.04); /* Subtle overlays */
}
```

### Typography
- **Display / Headlines:** `Playfair Display` (Google Fonts) — serif, editorial weight, feels engraved. Use bold/black weight for hero text.
- **Subheadings / Labels:** `Cormorant Garamond` — refined, slightly condensed, old-world character.
- **Body / UI text:** `DM Sans` — clean, modern, legible. Keeps the site functional without breaking the mood.
- **Accent / Dates / Details:** `Bebas Neue` — all-caps, industrial, great for section labels and numbers.

```css
/* Import */
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Cormorant+Garamond:wght@300;400;600&family=DM+Sans:wght@300;400&family=Bebas+Neue&display=swap');

/* Usage */
--font-display: 'Playfair Display', serif;
--font-refined: 'Cormorant Garamond', serif;
--font-body: 'DM Sans', sans-serif;
--font-label: 'Bebas Neue', sans-serif;
```

---

## Scroll Narrative — Section by Section

The page is a **cinematic journey**. Each section = one beat of arrival. Never rush the user. Let silence breathe.

### Section 1 — HERO: "The Bridge Calls"
- **Full viewport** — 100vh, no scrollbar visible yet
- Background: dark full-bleed image of the Manayunk Bridge at dusk/night, slight parallax
- Overlay: `linear-gradient(to bottom, rgba(10,8,6,0.3), rgba(10,8,6,0.85))`
- Bar name: massive, centered, `Playfair Display 900`, color `--color-parchment`
- Tagline below in `Cormorant Garamond` light: *"Under the bridge. Above the rest."* (or client's preferred line)
- NO hero CTA button. The scroll IS the action.
- Subtle animated grain texture overlay (CSS noise filter or SVG feTurbulence)

### Section 2 — APPROACH: "You Walk Toward It"
- Sticky section with parallax background (bridge exterior, street-level perspective)
- Text fades in on scroll: `Cormorant Garamond`, large, centered
- Copy: one or two lines about the place's origin — the 20-year ironworks history
- `Bebas Neue` label in `--color-copper` at top: `EST. [YEAR] · MANAYUNK · PHILADELPHIA`

### Section 3 — THE METAL: "Iron Has Memory"
- Dark section, `--color-iron` background
- Full-width collage or grid of forged metal details: welds, signs, ironwork, architectural details
- Text overlay or beside: short paragraph on the craft heritage
- Use `mix-blend-mode: screen` or `overlay` on images for a forge-glow effect
- Section label in `Bebas Neue`: `FORGED IN PHILADELPHIA`

### Section 4 — THE DOOR: "You Cross the Threshold"
- **Cinematic transition moment.** Scroll-triggered.
- Option A: zoom-in animation on door/entrance photo using `scale()` transform on scroll
- Option B: fade to `--color-void` black, then single line appears: *"Step inside."*
- This section can be short — its job is the shift, not the content

### Section 5 — INTERIOR: "What Awaits"
- Warmer tones appear for the first time — `--color-amber`, `--color-forge`
- Interior shots: bar counter, candlelight, people, drinks
- **Drinks/Menu section** embedded here — not a separate page
  - Cards or horizontal scroll with drink names in `Playfair Display`, description in `DM Sans`
  - Prices in `Bebas Neue`
  - No PDF. Text only, fully indexable.
- Hover effects on drink cards: subtle warm glow, `box-shadow` in copper tones

### Section 6 — THE MOMENT: "Sit Down"
- Most minimal section. Most impactful.
- One full-width photo: someone seated, looking toward the bridge or river
- Overlay text (centered, large): *"Find your corner."* or *"This is your place now."*
- Single CTA button — understated, outlined: `Reserve a Table`
- Button style: `border: 1px solid var(--color-forge)`, background transparent, hover fills with copper

### Section 7 — FOOTER
- `--color-void` background
- Three columns: Hours / Location / Social
- Text in `DM Sans` light, labels in `Bebas Neue`
- Iron/metalwork decorative divider (SVG line or border-image)

---

## Motion & Animation Principles

**Rule:** Slow is cinematic. Fast is noise.

```css
/* Default transition speed */
--transition-slow: 0.8s ease;
--transition-medium: 0.4s ease;
--transition-fast: 0.15s ease;
```

- **Scroll-triggered reveals:** Use `IntersectionObserver`. Elements start at `opacity: 0, translateY(30px)` and animate to `opacity: 1, translateY(0)` when entering viewport.
- **Parallax:** Apply `transform: translateY(calc(var(--scroll) * 0.3))` via JS scroll listener on hero background.
- **Grain texture overlay:** Pseudo-element on `body::after` with SVG noise, `pointer-events: none`, `opacity: 0.04`. Adds analog texture without weight.
- **No bounce, no spring, no playful easing.** Use `ease`, `ease-in-out`, or custom cubic-bezier for gravity feel: `cubic-bezier(0.25, 0.46, 0.45, 0.94)`

---

## Texture & Atmosphere Techniques

```css
/* Grain overlay on any section */
.section::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,..."); /* SVG noise */
  opacity: 0.035;
  pointer-events: none;
  mix-blend-mode: overlay;
}

/* Forge glow effect on elements */
.glow-copper {
  text-shadow: 0 0 40px rgba(196, 98, 45, 0.4);
}

/* Metal border */
.metal-border {
  border: 1px solid rgba(196, 98, 45, 0.3);
  box-shadow: inset 0 0 20px rgba(0,0,0,0.5),
              0 0 0 1px rgba(196, 98, 45, 0.1);
}
```

---

## Astro + Tailwind Implementation Notes

- Use Tailwind's `arbitrary values` for exact palette colors: `bg-[#0a0806]`, `text-[#f2ead8]`
- Or extend `tailwind.config.mjs` with the full palette as named colors: `forge`, `copper`, `amber`, etc.
- Parallax and scroll animations: vanilla JS in `<script>` tags within Astro components
- `IntersectionObserver` pattern for reveals — no external animation library needed
- Images: use Astro's `<Image>` component with `loading="lazy"` and `format="webp"` for performance
- Video (hero background): `<video autoplay muted loop playsinline>` with `object-fit: cover`

---

## What to Avoid

| ❌ Don't | ✅ Do instead |
|---|---|
| White or light backgrounds | Dark, near-black base everywhere |
| Rounded cards / pill buttons | Sharp corners, thin borders |
| Generic sans-serif (Inter, Roboto) | Playfair Display + DM Sans |
| Fast, bouncy animations | Slow, weighted transitions |
| Busy layouts with many CTAs | One CTA per section, max |
| Stock photo aesthetic | Real photos from the space |
| Purple/blue color schemes | Copper, amber, rust, iron |
| Horizontal nav with many links | Minimal nav: just the name + reserve |

---

## Reference Mood

The visual references that inform this design:
- **Ostra Restaurant** website (cinematic scroll, dark palette)
- **Death & Co cocktail bar** branding (editorial typography, darkness)
- **Manayunk Bridge itself** — industrial steel, rust, river light
- **The existing café's ironwork photos** — use them, they're the identity

The goal: a user who visits the site at midnight on their phone should feel like they're already there.