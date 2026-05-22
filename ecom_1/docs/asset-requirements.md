# REVUP — Complete Asset Requirements Document

**Brand:** REVUP (Premium Footwear)
**Visual Direction:** Editorial Minimalism
**Reference Tiers:** Aesop (product), Acne Studios (editorial), Nike campaign (athletic energy), SSENSE (e-commerce UX)
**Current Gap:** Zero real images — every visual must be produced from scratch

---

# 1. HOMEPAGE ASSETS

## 1.1 Hero Image — Primary

| Field | Specification |
|-------|--------------|
| **Asset name** | `hero-primary.{jpg,webp}` |
| **Purpose** | The first visual visitors see — sets brand tone, product context, emotional entry point |
| **Used in** | `src/app/page.tsx` — Hero Section, left side (currently a gray gradient) |
| **Aspect ratio** | 4:5 (portrait) |
| **Min resolution** | 2400 × 3000 px (Retina-safe) |
| **Max file size** | 800 KB (WebP), 1.2 MB (JPEG fallback) |
| **Photography style** | Editorial lifestyle — model wearing hero product in an urban setting |
| **Lighting** | High-contrast directional light (golden hour or hard studio key with deep shadows) — think Peter Lindbergh monochrome |
| **Color grading** | Desaturated warm tone — pull highlights toward cream (#FAF8F5), shadows toward charcoal (#2A2A2A). Primary red (#C1272D) as the only saturated color (product sole or accent) |
| **Framing** | Full-body or 3/4 body shot. Model mid-stride, looking away from camera. Negative space on the right for text overlay |
| **Emotional tone** | Confidence, forward motion, urban authority |
| **Luxury reference** | Acne Studios FW campaigns (brutalist urban backdrops, dramatic shadows, muted palette) |
| **Type** | Editorial photography — with separate high-res product foreground option |

## 1.2 Hero Image — Secondary (Mobile Alternate)

| Field | Specification |
|-------|--------------|
| **Asset name** | `hero-primary-mobile.{jpg,webp}` |
| **Purpose** | Optimized crop for mobile viewport — tighter framing that maintains impact |
| **Used in** | Same `Hero Section` — shown below `md:` breakpoint via `<Image mediaQuery>` |
| **Aspect ratio** | 3:4 |
| **Min resolution** | 1200 × 1600 px |
| **Photography style** | Same as hero-primary but cropped to waist-up or bust-up |
| **Framing** | Model's face visible (eyes engaged or direct gaze), product visible but not dominant |
| **Emotional tone** | Connection, attitude |
| **Type** | Editorial photography (cropped variant) |

## 1.3 Category Card Images (3 required)

| Field | Specification |
|-------|--------------|
| **Asset names** | `category-{slug}.{jpg,webp}` (e.g. `category-lifestyle.jpg`, `category-formal.jpg`, `category-athleisure.jpg`) |
| **Purpose** | Represent each top-level category with a sculptural product detail |
| **Used in** | Homepage "Categories" section — 3-card grid linking to `/shop/{slug}` |
| **Aspect ratio** | 3:4 |
| **Min resolution** | 1600 × 2133 px |
| **Photography style** | Product-focused flat-lay or angled product on textured surface (stone, linen, concrete) |
| **Lighting** | Soft natural north light — even, shadowless, with subtle highlight on product stitching/texture |
| **Color grading** | Clean, true-to-material. Slight +5 warmth in highlights. No artificial saturation |
| **Framing** | Single product centered, angled at 15-30°, with generous negative space. Category text overlays in bottom-third area |
| **Emotional tone** | Tactile, material-focused, quiet luxury |
| **Luxury reference** | Aesop product detail shots — flat surfaces, natural materials, even lighting |
| **Type** | Product photography |

## 1.4 Featured/Best-Sellers Product Images (4 products × 2 images each = 8)

*See Section 2 (Product Cards) below* — these same images serve the homepage "Most Wanted" grid.

## 1.5 Editorial Section Image

| Field | Specification |
|-------|--------------|
| **Asset name** | `editorial-philosophy.{jpg,webp}` |
| **Purpose** | Support the "Built for Motion" editorial block |
| **Used in** | Homepage editorial section — currently a `bg-white/10` empty div |
| **Aspect ratio** | 4:3 |
| **Min resolution** | 2400 × 1800 px |
| **Photography style** | Cinematic environmental — close-up of product in action (e.g. shoe mid-stride on wet asphalt, leather jacket detail in motion blur) |
| **Lighting** | Low-key, high contrast. Single hard light source from above-left. Deep blacks |
| **Color grading** | Desaturated, +5 contrast, slight teal in shadows. The only red element is the product accent |
| **Framing** | Tight, cropped composition. Focus on material detail (leather grain, sole tread, stitching) |
| **Emotional tone** | Grit, determination, urban motion |
| **Luxury reference** | Nike "Just Do It" campaign stills — close-cropped athlete details, sweat, texture |
| **Type** | Cinematic photography |

## 1.6 Newsletter Background / Accent

| Field | Specification |
|-------|--------------|
| **Asset name** | `newsletter-texture.{webp}` |
| **Purpose** | Subtle background texture for the newsletter section, replacing the bare white |
| **Used in** | Homepage newsletter form section |
| **Aspect ratio** | 16:9 (repeatable pattern or wide still) |
| **Min resolution** | 2880 × 1620 px or texture tile |
| **Style** | Abstract close-up of material — brushed concrete, linen weave, or leather grain — shot macro and desaturated |
| **Opacity on page** | 5-10% — purely atmospheric |
| **Type** | Texture overlay |

---

# 2. PRODUCT CARD ASSETS

## 2.1 Primary Product Image (one per SKU)

| Field | Specification |
|-------|--------------|
| **Asset pattern** | `product-{sku}-a.{jpg,webp}` |
| **Purpose** | Default product card image, search results, cart thumbnails |
| **Used in** | ProductCard.tsx (default state), ProductGrid, SearchBar, CartDrawer, CartPage |
| **Aspect ratio** | 3:4 (strictly enforced — this is THE product card ratio) |
| **Min resolution** | 1200 × 1600 px |
| **Photography style** | Clean studio product shot — product centered on pure white (#FAFAF8) background |
| **Lighting** | 3-point studio: key at 45° left, fill at 30° right, back rim light to separate edges |
| **Color grading** | True-to-life color. White balance calibrated to 5500K. No stylized grading |
| **Framing** | Product centered, angled at approximately 15° showing side-profile + slight top-down. Every SKU must share the *exact* same angle |
| **Emotional tone** | Clean, honest, commercial — the "catalog look" |
| **Luxury reference** | SSENSE product thumbnails — uniform angle, pure background, consistent lighting |
| **Type** | Transparent-background PNG with white background option |

**Critical rules:**
- Every SKU gets this exact treatment — same angle, same distance, same lighting
- Background must be pure white (#FAFAF8) for seamless grid appearance
- Save as WebP with White BG for web, PNG with transparent BG for design system

## 2.2 Secondary/Hover Product Image (one per SKU)

| Field | Specification |
|-------|--------------|
| **Asset pattern** | `product-{sku}-b.{jpg,webp}` |
| **Purpose** | Revealed on card hover — shows a lifestyle/alternate view |
| **Used in** | ProductCard.tsx — secondary image crossfade on `isHovered` |
| **Aspect ratio** | 3:4 (MUST match primary) |
| **Min resolution** | 1200 × 1600 px |
| **Photography style** | Lifestyle editorial — model wearing/carrying the product in a muted urban environment |
| **Lighting** | Natural window light + bounce fill. Soft but directional |
| **Color grading** | Desaturated, warm toned (+3 warmth, -10 vibrance). Consistent across ALL secondary images |
| **Framing** | Full-body or 3/4, product clearly visible. Model should be in movement (walking, stepping up, turning) |
| **Emotional tone** | Aspirational, effortless |
| **Luxury reference** | Nordstrom product hover shots — the model + product combo with consistent pasteboard colors |
| **Type** | Editorial photography |

## 2.3 Product Gallery Images (3-5 per SKU)

| Field | Specification |
|-------|--------------|
| **Asset pattern** | `product-{sku}-{view}.{jpg,webp}` where view = `front`, `side`, `back`, `sole`, `detail` |
| **Purpose** | Product detail page image gallery with navigation and zoom |
| **Used in** | ProductGallery.tsx — main image, thumbnails, hover zoom |
| **Aspect ratio** | 3:4 (ALL gallery images — consistent) |
| **Min resolution** | 2400 × 3200 px (zoom requires high res) |
| **Photography style** | Studio product — rotating the product around a fixed camera position. Consistent lighting across all angles |
| **Lighting** | 3-point studio (identical to primary product card) |
| **Color grading** | True-to-life, identical white balance across all gallery images of the same product |
| **Framing** | Product centered, filling ~70% of frame. Pure white/light stone background |
| **Emotional tone** | Informational, detailed — "digital try-on" quality |
| **Luxury reference** | Meermin / Crockett & Jones product galleries — consistent rotation, identical backgrounds |
| **Type** | Product photography — high-res for zoom capability |

## 2.4 Editor-in-Chief / Campaign Gallery Image

| Field | Specification |
|-------|--------------|
| **Asset name** | `editorial-campaign.{jpg,webp}` |
| **Purpose** | The bottom "Campaign" section on every product page |
| **Used in** | `product/[slug]/page.tsx` — bottom editorial CTA block |
| **Aspect ratio** | 4:5 |
| **Min resolution** | 2400 × 3000 px |
| **Photography style** | Editorial — model + environment + product. Think fashion magazine gatefold |
| **Lighting** | Natural or mixed ambient. Gritty urban or stark interior |
| **Color grading** | Desaturated, matte finish. Consistent across all campaign images |
| **Framing** | Environmental — show the product in context (street, brutalist architecture, loft interior) |
| **Emotional tone** | Bold, editorial, magazine-quality |
| **Luxury reference** | Acne Studios campaign lookbooks |
| **Type** | Editorial photography |

---

# 3. COLLECTIONS PAGE ASSETS

## 3.1 Collection Hero Cards (one per collection, 3-6 total)

| Field | Specification |
|-------|--------------|
| **Asset pattern** | `collection-{slug}.{jpg,webp}` |
| **Purpose** | 2-column grid of clickable collection cards on the /collections page |
| **Used in** | `collections/page.tsx` — each card links to `/collections/{slug}` |
| **Aspect ratio** | 16:9 (landscape — provides horizontal rhythm against the rest of the site) |
| **Min resolution** | 2880 × 1620 px |
| **Photography style** | Editorial landscape — group of products or a single model in an environment |
| **Lighting** | Ambient / environmental — depending on collection mood. Could be high-key for "Summer" or low-key for "Signature" |
| **Color grading** | Per-collection grading but unified by a consistent split-tone: warm highlights toward cream, cool shadows toward slate |
| **Framing** | Wide establishing shot — model or product within an environment. Text overlay centered |
| **Emotional tone** | Varies by collection — aspirational, bold, serene, or urban |
| **Luxury reference** | Burberry collection lookbooks — lifestyle landscape shots |
| **Type** | Editorial photography |

## 3.2 Collection Banner Image (one per collection)

| Field | Specification |
|-------|--------------|
| **Asset pattern** | `collection-{slug}-banner.{jpg,webp}` |
| **Purpose** | Hero banner at the top of each individual collection page |
| **Used in** | `collections/[slug]/page.tsx` — background hero with dark overlay + text |
| **Aspect ratio** | 21:9 (ultra-wide for parallax effect) |
| **Min resolution** | 3840 × 1646 px |
| **Photography style** | Editorial wide shot |
| **Lighting** | Atmospheric — golden hour or moody overcast |
| **Color grading** | Matte finish, +10 contrast, crushed blacks |
| **Framing** | Extremely wide. Product or model occupying lower-third. Sky/environment for upper two-thirds |
| **Emotional tone** | Cinematic, expansive |
| **Type** | Editorial photography — should also serve as aspect-ratio reference for "ParallaxHero" component if built |

---

# 4. ABOUT PAGE ASSETS

## 4.1 About Hero Image

| Field | Specification |
|-------|--------------|
| **Asset name** | `about-hero.{jpg,webp}` |
| **Purpose** | Dark hero background for the "Built for the Icon" section |
| **Used in** | `about/page.tsx` — hero overlay with dark gradient |
| **Aspect ratio** | 16:9 (but cropped to `min-h-[60vh]`) |
| **Min resolution** | 3840 × 2160 px (4K) |
| **Photography style** | Cinematic / documentary — behind-the-scenes of the workshop or design studio |
| **Lighting** | Mixed — warm tungsten workshop light + window fill |
| **Color grading** | Warm amber tones, lifted blacks, film grain added |
| **Framing** | Wide shot of artisan at work bench, hands visible, leather/material on table |
| **Emotional tone** | Craft, heritage, authenticity |
| **Luxury reference** | Hermes / Berluti workshop photography — hands, tools, materials in warm light |
| **Type** | Cinematic photography |

## 4.2 Craftsmanship Image

| Field | Specification |
|-------|--------------|
| **Asset name** | `about-craft.{jpg,webp}` |
| **Purpose** | "The Craft" section left side — shows the making process |
| **Used in** | About page first content section |
| **Aspect ratio** | 4:5 |
| **Min resolution** | 2400 × 3000 px |
| **Photography style** | Macro / detail — extreme close-up of leather stitching, sole construction, or material layering |
| **Lighting** | Hard raking light to emphasize texture (light at 15° across the material surface) |
| **Color grading** | True-to-material, deep blacks, sharp clarity |
| **Framing** | Tight macro — fill at least 80% of frame with material texture. Shallow depth of field (f/2.8-f/4) |
| **Emotional tone** | Craftsmanship, quality, tactility |
| **Luxury reference** | Aesop "Ingredients" macro photography — extreme texture close-ups |
| **Type** | Macro detail shot |

## 4.3 Sustainability Image

| Field | Specification |
|-------|--------------|
| **Asset name** | `about-sustainability.{jpg,webp}` |
| **Purpose** | "Responsibility" section image |
| **Used in** | About page second content section |
| **Aspect ratio** | 4:5 |
| **Min resolution** | 2400 × 3000 px |
| **Photography style** | Editorial still life — natural materials, raw components, packaging |
| **Lighting** | Soft diffused north light — even, gentle |
| **Color grading** | Slightly desaturated, +2 warmth, matte finish |
| **Framing** | Top-down flat-lay of natural materials (leather scraps, cork, recycled rubber, linen) arranged in a clean composition |
| **Emotional tone** | Honest, grounded, natural |
| **Luxury reference** | Patagonia product materials photography — raw, honest, unretouched |
| **Type** | Editorial photography |

---

# 5. NAVIGATION & BRAND ASSETS

## 5.1 Primary Logo — Wordmark

| Field | Specification |
|-------|--------------|
| **Asset name** | `logo-revup-wordmark.{svg,png}` |
| **Purpose** | Main brand identity in the header |
| **Used in** | Header.tsx (replacing current `<span className="font-heading">REVUP</span>`) |
| **Format** | SVG (primary), PNG 2x fallback |
| **Design spec** | Custom lettering — NOT Bebas Neue. Commission a bespoke wordmark with proprietary letter spacing, refined kerning, and optional ligature (R-E-V-U-P). The wordmark should feel architectural, condensed, and bold |
| **Color** | `#111111` (current --color-text) — single color |
| **Min clear space** | Height of the "R" character on all sides |
| **Sizing** | Desktop: height 28-32px. Mobile: height 22-24px |
| **Type** | SVG — vector format |

## 5.2 Logo — Monogram / Icon Mark

| Field | Specification |
|-------|--------------|
| **Asset name** | `logo-revup-monogram.{svg,png}` |
| **Purpose** | Small-space brand identifier — mobile nav, favicon, loading states, social avatars |
| **Used in** | Mobile header, favicon, PWA icons, loading skeleton |
| **Format** | SVG (vector) + PNG 32/64/256/512 |
| **Design spec** | Abstract mark derived from overlapping R + V, or a standalone icon (chevron/arrow, forward motion symbol, diamond with cut-out). Minimal, geometric |
| **Color** | Single color — `#111111` or `#FFFFFF` on dark |
| **Type** | SVG vector icon |

## 5.3 Favicon

| Field | Specification |
|-------|--------------|
| **Asset name** | `favicon.ico` + `favicon-{16,32,64}.png` + `apple-touch-icon.png` |
| **Purpose** | Browser tab, bookmarks, mobile home screen |
| **Used in** | Root layout metadata |
| **Design** | Monogram mark rendered at 16×16 resolution. Must be legible at small sizes. No text |
| **Type** | SVG-ICO (Safari), ICO (legacy), PNG (modern) |

## 5.4 Navigation Icon Set

| Field | Specification |
|-------|--------------|
| **Asset names** | SVG icons aligned to the brand visual language |
| **Used across** | Every component — navbar, cart, search, filter, forms |
| **Current** | Lucide icons (Search, ShoppingBag, Menu, X, Heart, ChevronDown, etc.) |
| **Recommendation** | Keep Lucide — it's consistent and widely supported. Custom-draw only if brand requires proprietary icons. If custom: same stroke weight (1.5px), rounded caps, 24×24 viewport |
| **Type** | SVG (inline or sprite sheet) |

---

# 6. BACKGROUND TEXTURES & ATMOSPHERIC ASSETS

## 6.1 Concrete / Stone Texture

| Field | Specification |
|-------|--------------|
| **Asset name** | `texture-concrete.{webp}` |
| **Purpose** | Background for category banners, editorial sections, newsletter |
| **Used in** | CategoryBanner.tsx, editorial sections, newsletter |
| **Resolution** | 4096 × 4096 px (repeatable tile) |
| **Style** | High-resolution scan of brushed concrete or honed limestone. Subtle — no dominant features |
| **Color** | Desaturated warm gray (#C4BFB8 range) |
| **Usage** | CSS `background-image` with `mix-blend-mode: multiply` or as `<Image>` with `opacity-10` |
| **Type** | Texture overlay |

## 6.2 Leather Grain Texture

| Field | Specification |
|-------|--------------|
| **Asset name** | `texture-leather.{webp}` |
| **Purpose** | Premium accent background for product detail sections, size selectors, checkout sidebar |
| **Used in** | ProductInfo.tsx sizing area, checkout order summary panel |
| **Resolution** | 2048 × 2048 px (tileable) |
| **Style** | Macro scan of full-grain leather — visible pores, subtle variation. Color: dark chocolate (#3C3028) |
| **Usage** | As a subtle repeating background at 3-5% opacity behind key interactive areas |
| **Type** | Texture overlay |

## 6.3 Noise / Grain Overlay

| Field | Specification |
|-------|--------------|
| **Asset name** | `overlay-grain.{webp}` |
| **Purpose** | Subtle film grain overlay on editorial images — adds analog warmth |
| **Used in** | Editorial images, about page hero, campaign banners |
| **Resolution** | 2048 × 2048 px (CSS-repeatable) |
| **Style** | Monochromatic noise, fine grain (1-2px particle size), 50% gray |
| **Usage** | CSS `mix-blend-mode: overlay` at 15-25% opacity on editorial photography |
| **Type** | Texture overlay |

---

# 7. FOOTER & UTILITY ASSETS

## 7.1 Payment Method Icons

| Field | Specification |
|-------|--------------|
| **Asset names** | `payment-visa.svg`, `payment-mastercard.svg`, `payment-amex.svg`, `payment-paypal.svg`, `payment-apple-pay.svg` |
| **Purpose** | Trust signals in checkout and footer |
| **Used in** | Checkout summary, Footer bottom bar |
| **Style** | Monochrome (current --color-text or white/40), 48×32px viewport, stroke-only outlined versions |
| **Type** | SVG |

## 7.2 Social Media Icons

| Field | Specification |
|-------|--------------|
| **Asset names** | `social-instagram.svg`, `social-tiktok.svg`, `social-x.svg`, `social-pinterest.svg` |
| **Purpose** | Footer social links, brand social presence |
| **Used in** | Footer.tsx (currently missing — no social links exist) |
| **Style** | Monochrome, stroke-width 1.5, 24×24 viewport |
| **Type** | SVG |

---

# 8. LOGO SYSTEM REQUIREMENTS

## 8.1 Primary Wordmark Specs

| Property | Specification |
|----------|--------------|
| **Typeface** | Custom — NOT an off-the-shelf font. Commissioned lettering for "REVUP" |
| **Weight** | Bold / ExtraBold — architectural presence |
| **Letter spacing** | Custom negative tracking (approximately -0.03em to -0.05em) — letters almost touching |
| **Character relationships** | R and E may share a stem. V and U may overlap or form a ligature. P caps at baseline or slightly below |
| **Tone** | Brutalist, confident, condensed |
| **Color** | Single solid color — designed to work in black (#111111) on light and white on dark |
| **Files needed** | `logo-revup-wordmark.svg` (300×80 viewport), `logo-revup-wordmark-dark.svg` (white version), `logo-revup-wordmark.png` (2x, 600×160) |

## 8.2 Monogram/Icon

| Property | Specification |
|----------|--------------|
| **Style** | Geometric abstract — could be two overlapping chevrons (forward motion), a stylized "R" with a forward-slash cut, or a diamond-with-notch motif |
| **Constraint** | Must be legible at 16×16px (favicon) and scalable to 512×512px |
| **Colors** | Single color. Black on light, white on dark |
| **Files needed** | `logo-revup-icon.svg`, `logo-revup-icon-{16,32,64,256,512}.png`, `logo-revup-icon-dark.svg` |

## 8.3 Spacing Rules

| Context | Minimum clear space |
|---------|-------------------|
| Header desktop | 48px on each side (to nearest nav link or edge) |
| Header mobile | 24px on each side |
| Footer | 40px on each side |
| Loading screen | Centered, 120px clear on all sides |
| On images | 10% of image width on each side |

## 8.4 Logo Placement Rules

- **Header**: Left aligned, serves as home link
- **Footer**: Top of brand column
- **Loading/splash**: Center of viewport
- **Email/favicon**: Monogram only
- **Social avatar**: Monogram on solid brand-red (#C1272D) circle background

---

# 9. DESIGN SYSTEM REQUIREMENTS

## 9.1 Complete Typography System

### Heading Scale

| Level | Font | Weight | Size (mobile → desktop) | Line Height | Letter Spacing | Transform | Usage |
|-------|------|--------|------------------------|-------------|----------------|-----------|-------|
| Display XL | Bebas Neue | 400 | 72px → 128px | 0.85 | -0.03em | Uppercase | Hero taglines (1-3 words) |
| Heading 1 | Bebas Neue | 400 | 48px → 96px | 0.9 | -0.02em | Uppercase | Page hero titles |
| Heading 2 | Bebas Neue | 400 | 36px → 64px | 0.95 | -0.01em | Uppercase | Section headers |
| Heading 3 | Instrument Serif* | 400 (italic optional) | 28px → 40px | 1.1 | 0em | Sentence case | Sub-section headers, editorial |
| Heading 4 | Inter | 600 | 18px → 24px | 1.2 | 0em | Sentence case | Card titles, form labels |
| Heading 5 | Inter | 500 | 16px → 18px | 1.3 | 0em | Sentence case | Product names, small titles |

\* **Recommendation**: Introduce a serif for editorial warmth (Instrument Serif or EB Garamond). If budget constraints prevent adding a font, H3/H4 can remain Inter at heavier weights with letter-spacing adjustment.

### Body Scale

| Level | Font | Weight | Size | Line Height | Usage |
|-------|------|--------|------|-------------|-------|
| Body Large | Inter | 300 | 20px | 1.6 | Hero paragraph, feature text |
| Body | Inter | 400 | 16px | 1.6 | Main body text |
| Body Small | Inter | 400 | 14px | 1.5 | Secondary text, metadata |
| Caption | Inter | 400 | 12px | 1.4 | Footers, legal, timestamps |
| Overline | Inter | 500 | 11px → 12px | 1.3 | Section labels (currently Label component) |
| Button | Inter | 500 | 12px → 14px | 1 | All buttons (uppercase, tracking-wide) |

### Typography Rules

- Maximum reading width for body text: 65ch (`max-w-prose`)
- Body text color: `#4A4A4A` minimum (current `#666666` is too light)
- Never use `font-light` (300) for text smaller than 18px
- Heading letter-spacing should narrow as font size increases (negative tracking on large, zero on small)

## 9.2 Spacing Scale

| Token | Value | Usage |
|-------|-------|-------|
| `--space-1` | 4px | Micro spacing, icon padding |
| `--space-2` | 8px | Tight element gaps |
| `--space-3` | 12px | Form field gaps, card inner padding |
| `--space-4` | 16px | Default gap, button padding |
| `--space-5` | 20px | Section element gaps |
| `--space-6` | 24px | Card padding, section padding (mobile) |
| `--space-8` | 32px | Large gaps, section padding (tablet) |
| `--space-10` | 40px | Section spacing, hero padding |
| `--space-12` | 48px | Component group spacing |
| `--space-16` | 64px | Section margins (desktop) |
| `--space-20` | 80px | Large section spacing |
| `--space-24` | 96px | Page section breaks |

### Vertical Rhythm

- Body text: `line-height: 1.6` with `margin-bottom: 1em`
- Heading margin-bottom: 0.5em (relative to heading size)
- Section padding-top = Section padding-bottom (symmetrical vertical rhythm)
- Between stacked sections: `48px` (mobile), `80px` (tablet), `120px` (desktop)

## 9.3 Elevation System

| Level | Surface | Use Case |
|-------|---------|----------|
| 0 | `bg-background` (#FAFAF8) | Page background |
| 1 | `bg-white` | Cards, section backgrounds |
| 2 | `bg-white` + border `#E5E3DF` | Elevated cards, product cards |
| 3 | `bg-white` + subtle shadow | Dropdown menus, tooltips |
| 4 | `bg-white` + medium shadow | Modals, drawers |
| 5 | `bg-black/50` backdrop | Overlay behind modals/drawers |

## 9.4 Shadow System

| Level | Shadow Value | Component |
|-------|-------------|-----------|
| None | `box-shadow: none` | Default cards, buttons |
| Subtle | `0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)` | Hover state on product cards |
| Medium | `0 4px 12px rgba(0,0,0,0.08)` | Dropdown menus |
| Elevated | `0 8px 24px rgba(0,0,0,0.10)` | Cart drawer, modals |
| Heavy | `0 12px 40px rgba(0,0,0,0.14)` | Large modals, alerts |

**Important**: Shadows use `rgba` black not `#000`. Keep opacity low — luxury brands use subtle, not dramatic, shadows.

## 9.5 Border System

| Token | Width | Color | Radius | Usage |
|-------|-------|-------|--------|-------|
| `--border-1` | 1px | `#E5E3DF` | 0 | Default borders, dividers, inputs |
| `--border-2` | 1px | `#1A1A1A` | 0 | Focus state, active state |
| `--border-3` | 1px | `#C1272D` | 0 | Selected size swatches |
| `--radius-none` | — | — | 0 | Default — maintain brutalist square corners |
| `--radius-sm` | — | — | 2px | Tags, badges |
| `--radius-md` | — | — | 4px | Checkboxes, radio buttons |

## 9.6 Animation Principles

| Principle | Definition |
|-----------|------------|
| **Duration** | Short: 200-300ms (micro-interactions). Medium: 400-600ms (transitions). Long: 700-1000ms (page entrances) |
| **Easing** | Primary: `cubic-bezier(0.16, 1, 0.3, 1)` (expo-out) — already defined. Secondary: `cubic-bezier(0.87, 0, 0.13, 1)` (expo-in-out) |
| **Stagger** | Children delay: 80ms between items. Grid: row-by-row at 100ms |
| **Scroll** | Lenis duration: 1.0-1.2s (current is correct). Easing: `(t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))` |
| **Motion reduction** | ALL animations must respect `prefers-reduced-motion` — replace with instant reveal or opacity only |
| **Page transitions** | (Future) Fade + slight scale (0.98→1) over 400ms between route changes |

### Interaction Principles

| Interaction | Behavior | Duration | Easing |
|-------------|----------|----------|--------|
| Button hover | Background color transition (no opacity) | 200ms | ease-out |
| Button click | Scale to 0.97, then return | 150ms | ease-out |
| Card hover | Lift 2px + shadow subtle | 300ms | expo-out |
| Image crossfade | Opacity transition | 700ms | ease-in-out |
| Drawer slide | Translate X from right | 500ms | expo-out |
| Modal overlay | Fade in | 300ms | ease-out |
| Accordion toggle | Height expansion via max-h | 300ms | ease-out |
| Dropdown open | Fade + translateY(4px→0) | 250ms | ease-out |
| Size selector | Border color + background fill | 200ms | ease-out |
| Added to cart | Button text changes, brief green flash | 1500ms (auto revert) | ease-in-out |

---

# 10. IMAGE CONSISTENCY RULES

## 10.1 Background Consistency

| Image Type | Background Requirement |
|------------|----------------------|
| Primary product shots | Pure #FAFAF8 — no shadows, no gradients, no reflections |
| Secondary/hover images | Consistent environmental background per collection. If using concrete, use the SAME concrete surface for ALL images in that collection |
| Gallery product images | Same as primary — pure #FAFAF8 across ALL angles |
| Editorial images | No background constraint but must share the same color grade (see 10.4) |

## 10.2 Aspect Ratio Consistency

| Context | Fixed Aspect Ratio | Requires Cropping |
|---------|-------------------|-------------------|
| Product Card (primary) | 3:4 — STRICT | YES — must crop to exact ratio |
| Product Card (hover) | 3:4 — STRICT | YES |
| Product Gallery | 3:4 — STRICT | YES |
| Hero Image | 4:5 | YES |
| Category Card | 3:4 | YES |
| Collection Card | 16:9 | YES |
| Collection Banner | 2.35:1 (cinematic) | YES |
| Editorial | 4:3 | YES |
| About (craft) | 4:5 | YES |
| Thumbnails (gallery) | 5:6 (square-ish) | YES |

**Rule**: Every image must be delivered at the target aspect ratio — never use CSS `object-fit` to hack different ratios in the same grid. CSS containment (`object-fit: cover`) is allowed only for hero/editorial images where dynamic cropping is intentional.

## 10.3 Lighting Consistency

### Studio Product Lighting (Primary/Gallery images)

- **Key light**: 45° left of camera, 45° elevation, diffused (softbox), 5500K
- **Fill light**: 30° right of camera, same elevation, 1 stop less power, 5500K
- **Back light**: Rim light from behind-right, bare bulb, 1/4 power, 5500K
- **Background**: Lit separately to pure white (#FAFAF8) — two strobes pointed at background
- **Exposure**: Product at 18% gray card reading. Highlights at 95 IRE. No blown-out specular highlights

### Editorial / Lifestyle Lighting

- **Natural light**: Only use window light + bounce. No direct flash
- **Directional light**: If using studio for editorial, key should be hard (beauty dish or bare bulb) with deep shadows
- **Consistency rule**: ALL editorial images within a single collection must be shot under the same lighting setup. No mixing natural and hard studio light

## 10.4 Color Grading Consistency

| Asset Group | Grade Spec |
|-------------|-----------|
| Product (primary) | None — true-to-life, calibrated white balance |
| Product (hover/secondary) | +3 warmth, -5 vibrance, +5 contrast, matte curve |
| Hero (homepage) | Warm highlights (#FAF8F5), cool shadows (#2A2A2A), +10 contrast |
| Editorial | Desaturated (-15), warm highlights (+5), teal shadows, matte finish |
| Campaign | Split-toned: warm highlights, cool shadows. Matte black point |
| Collection banners | Per-collection grade but unified by matte finish and lifted blacks |

**Rule**: Create a Lightroom/Capture One preset for each asset group. Export with embedded color profile. No ad-hoc color adjustments per image.

## 10.5 Cropping Consistency

- **Product (studio)**: Product centered, 30% margin on all sides. Bottom of product aligns with lower third
- **Product (hover/lifestyle)**: Model's head near upper third. Product near lower third. Never crop at joints (ankles, knees, wrists)
- **Hero**: Model's eyes at upper third line. Enough headroom for text overlay above
- **Gallery**: Product centered. Rotation identical (±1°) across all angles of the same SKU

## 10.6 Compression & Export Guidelines

| Output | Format | Quality | Max Dimensions | Max Size |
|--------|--------|---------|---------------|----------|
| Primary product (WebP) | WebP | 85% | 1200×1600 | 300 KB |
| Primary product (JPEG fallback) | JPEG | 85% | 1200×1600 | 400 KB |
| Gallery (WebP) | WebP | 90% | 2400×3200 | 600 KB |
| Hero/Editorial (WebP) | WebP | 82% | 2400×3000 | 800 KB |
| Hero/Editorial (JPEG fallback) | JPEG | 85% | 2400×3000 | 1.2 MB |
| Collection banner (WebP) | WebP | 85% | 3840×1646 | 1 MB |
| Textures | WebP | 80% | 2048×2048 | 200 KB |
| Transparent PNG (product) | PNG-24 | — | 1200×1600 | 1.5 MB (only for design files) |
| SVG (logos, icons) | SVG | — | Vector | 5-15 KB |

**Export Rules:**
- Always strip EXIF data (removes camera info, GPS, timestamp)
- Use sRGB color space ONLY (no Adobe RGB or ProPhoto RGB for web)
- Progressive JPEG for hero images
- `sizes` attribute must match display dimensions (no downscaling large images on mobile)
- Generate 1x and 2x variants for all product images

---

# 11. PREMIUM FEEL RULES

## 11.1 What Visual Mistakes to Avoid (Anti-Patterns)

1. **Opacity fades for hover states** — "Primary/90" or any `opacity`-based hover looks washed out and cheap. Use solid color transitions only.
2. **Pure black #000000 on white** — Too harsh. Use `#1A1A1A` or `#111111` for near-black.
3. **Flat gradients** — `from-gray-100 to-gray-200` is what bootstrap templates use. Either use actual photography or a subtle texture.
4. **Over-saturation** — Any color above 85% saturation in the sRGB gamut looks digital and artificial. Keep muted.
5. **Inconsistent image ratios** — If one product card uses 3:4 and another uses 4:5 in the same grid, it destroys the grid rhythm and immediately looks unprofessional.
6. **Clipped highlights** — Blown-out white areas in product photography say "point-and-shoot." Preserve highlight detail.
7. **Uncalibrated color between images** — Two product images on the same page with different white balance = instantly amateur.
8. **Text on busy images without overlay** — The collection cards currently use `bg-black/30` overlay. This is fine, but gradient overlays (`bg-gradient-to-t from-black/60 via-black/30 to-transparent`) look more premium than flat darkening.
9. **Stock photo telltales** — Artificially lit office environments, fake smiles, people in sterile white rooms. Avoid entirely.
10. **System UI fonts in headings** — Bebas Neue is fine, but relying on it without a custom wordmark for the logo reduces brand distinction.

## 11.2 What Destroys Luxury Perception

| Factor | Why it hurts | Current status |
|--------|-------------|----------------|
| **No product photography** | A fashion site with no product images is not a fashion site | **CRITICAL** — all placeholders |
| **Placeholder gradients** | Shouts "not finished" | Present in hero, categories, editorial |
| **Low text contrast** | Body text at #666666 + font-light = hard to read, looks like a wireframe | Present across all body text |
| **Inconsistent borders** | #EAEAEA on white is invisible in some lights | Present everywhere |
| **No shadows/elevation** | Flat UI with zero depth feels like 2015 Bootstrap | Present on all cards |
| **Missing micro-interactions** | The UI feels static, not crafted | Buttons, cards, nav all have minimal feedback |
| **No logo** | Text in a web font is not a logo | Header uses `<span>` |
| **Generic copy** | "Footwear that carries presence" could be any brand | About page, editorial sections |
| **Raw green for success** | #16A34A clashes with the brand red | Cart drawer, ProductInfo |
| **No social proof** | Missing testimonials, reviews, UGC, influencer content | Entire site |
| **No loading states** | Skeleton screens, spinners, transition progress — absent | Everywhere |

## 11.3 What Creates Premium Perception

| Factor | How to achieve | Implementation priority |
|--------|---------------|----------------------|
| **Uniform product imagery** | Every product shot at the same angle, same lighting, same background | P0 |
| **Subtle depth** | Cards lift 2px on hover with a soft shadow; drawer is elevated above content | P1 |
| **Typography contrast** | Bebas Neue for impact + a warm serif for editorial + clean Inter for UI | P1 |
| **Motion fluidity** | Lenis smooth scroll + stagger entrance animations + micro-interactions | P1 |
| **Material textures** | Subtle concrete/leather/noise backgrounds at low opacity | P2 |
| **Color restraint** | A 4-color palette (warm white, near-black, crimson, stone gray) with occasional muted green for success | P0 |
| **Generous whitespace** | Consistent section spacing, no elements feeling cramped. Current spacing is already decent — maintain | Keep |
| **Custom logo** | Commissioned wordmark with proprietary ligatures | P1 |
| **Authentic brand copy** | Specific, voice-driven copywriting that names real materials, real places, real processes | P1 |
| **Loading states** | Skeleton screens that show the layout structure while content loads | P2 |
| **Responsive perfection** | Every breakpoint feels intentional, not broken | P2 |

---

# 12. PRODUCTION CHECKLIST

## Phase 1: Photography (Critical Path)

- [ ] Commission 1 hero editorial shoot (urban setting, 1 model, 3 looks)
- [ ] Commission 1 studio product shoot (all SKUs, 5 angles each, white background)
- [ ] Commission 1 macro detail shoot (materials, stitching, textures)
- [ ] Commission 1 campaign lifestyle shoot per collection (3-6 collections)
- [ ] Commission 1 craft/workshop shoot (about page)
- [ ] Produce custom wordmark + monogram (design studio)

## Phase 2: Post-Production

- [ ] Color grade all images to spec per asset group
- [ ] Export all images at correct resolutions and aspect ratios
- [ ] Create and verify WebP + JPEG fallback pairs
- [ ] Generate texture overlays (concrete, leather, noise)
- [ ] Generate SVG icon set (if replacing Lucide)
- [ ] Generate favicon set + PWA icons
- [ ] Generate payment icons + social icons

## Phase 3: Implementation

- [ ] Replace ALL `<Image>` placeholder references with real assets
- [ ] Update next.config.js for remote image domains if using CDN
- [ ] Verify `sizes` attributes on all product images
- [ ] Test lazy loading behavior on all product grids
- [ ] Test zoom on product gallery (high-res required)
- [ ] Verify aspect ratios render correctly at all breakpoints
- [ ] Implement skeleton loading states for images
- [ ] Add `priority` to above-the-fold images (hero, first product row)
