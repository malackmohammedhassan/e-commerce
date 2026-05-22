# REVUP — Production Asset Implementation Plan

**Based On:** Asset Requirements Document
**Stack:** Next.js 15 + TypeScript + Tailwind CSS v4
**Image Component:** `next/image` (built-in optimization)
**Target:** Transform placeholder-only site into premium editorial e-commerce

---

# 1. COMPLETE FOLDER STRUCTURE

```
ecom_1/public/
├── favicon.ico
├── favicon-16x16.png
├── favicon-32x32.png
├── apple-touch-icon.png
├── site.webmanifest
│
├── logos/
│   ├── logo-revup-wordmark.svg
│   ├── logo-revup-wordmark-dark.svg          # white version for dark backgrounds
│   ├── logo-revup-wordmark@2x.png
│   ├── logo-revup-monogram.svg
│   ├── logo-revup-monogram-dark.svg
│   ├── logo-revup-monogram-16x16.png
│   ├── logo-revup-monogram-32x32.png
│   ├── logo-revup-monogram-64x64.png
│   ├── logo-revup-monogram-256x256.png
│   └── logo-revup-monogram-512x512.png
│
├── products/
│   ├── {sku}/
│   │   ├── {sku}-primary.webp                 # primary card image
│   │   ├── {sku}-primary.jpg                  # JPEG fallback
│   │   ├── {sku}-hover.webp                   # secondary hover image
│   │   ├── {sku}-hover.jpg
│   │   ├── {sku}-front.webp                   # gallery: front view
│   │   ├── {sku}-front.jpg
│   │   ├── {sku}-side.webp                    # gallery: side view
│   │   ├── {sku}-side.jpg
│   │   ├── {sku}-back.webp                    # gallery: back view
│   │   ├── {sku}-back.jpg
│   │   ├── {sku}-sole.webp                    # gallery: sole detail
│   │   ├── {sku}-sole.jpg
│   │   ├── {sku}-detail.webp                  # gallery: material close-up
│   │   └── {sku}-detail.jpg
│   ├── placeholder-product.webp               # fallback if image missing
│   └── _index.json                            # product-to-image mapping
│
├── collections/
│   ├── {collection-slug}/
│   │   ├── {slug}-card.webp                   # 16:9 grid card
│   │   ├── {slug}-card.jpg
│   │   ├── {slug}-banner.webp                 # 21:9 page banner
│   │   ├── {slug}-banner.jpg
│   │   ├── {slug}-hero.webp                   # optional: collection hero cut
│   │   └── {slug}-hero.jpg
│   └── _index.json
│
├── editorial/
│   ├── hero-primary.webp                      # homepage hero
│   ├── hero-primary.jpg
│   ├── hero-primary-mobile.webp               # mobile-cropped variant
│   ├── hero-primary-mobile.jpg
│   ├── editorial-philosophy.webp              # "Built for Motion" section
│   ├── editorial-philosophy.jpg
│   ├── editorial-campaign.webp                # product page campaign block
│   ├── editorial-campaign.jpg
│   ├── category-lifestyle.webp
│   ├── category-lifestyle.jpg
│   ├── category-formal.webp
│   ├── category-formal.jpg
│   ├── category-athleisure.webp
│   └── category-athleisure.jpg
│
├── about/
│   ├── about-hero.webp
│   ├── about-hero.jpg
│   ├── about-craft.webp
│   ├── about-craft.jpg
│   ├── about-sustainability.webp
│   └── about-sustainability.jpg
│
├── textures/
│   ├── texture-concrete.webp                  # repeatable tile
│   ├── texture-leather.webp                   # repeatable tile
│   └── overlay-grain.webp                     # CSS-repeatable noise
│
├── icons/
│   ├── social/
│   │   ├── instagram.svg
│   │   ├── tiktok.svg
│   │   ├── x.svg
│   │   └── pinterest.svg
│   ├── payment/
│   │   ├── visa.svg
│   │   ├── mastercard.svg
│   │   ├── amex.svg
│   │   ├── paypal.svg
│   │   └── apple-pay.svg
│   └── ui/                                    # (optional custom UI icons)
│       └── (if replacing Lucide)
│
├── videos/
│   ├── hero-loop.webm                         # optional: hero background loop
│   ├── hero-loop.mp4                          # H.264 fallback
│   ├── product-{sku}-360.webm                 # optional: 360° product spin
│   └── product-{sku}-360.mp4
│
└── _design-tokens/
    └── color-palette.png                      # reference: branded color swatches
```

## Naming Conventions

| Entity | Pattern | Example |
|--------|---------|---------|
| Product SKU | `{category}-{number}` | `lifestyle-001` |
| Product image | `{sku}-{view}` | `lifestyle-001-primary.webp` |
| Collections | `{collection-slug}` | `new-arrivals` |
| Collection image | `{slug}-{purpose}` | `new-arrivals-banner.webp` |
| Editorial | `editorial-{descriptor}` | `editorial-philosophy.webp` |
| Categories | `category-{category-slug}` | `category-formal.webp` |
| Textures | `texture-{material}` | `texture-concrete.webp` |
| Videos | `{context}-{descriptor}` | `hero-loop.mp4` |

## Index Files

Each `_index.json` maps slugs → filenames:

```json
// public/products/_index.json
{
  "lifestyle-001": {
    "sku": "lifestyle-001",
    "primary": "/products/lifestyle-001/lifestyle-001-primary.webp",
    "hover": "/products/lifestyle-001/lifestyle-001-hover.webp",
    "gallery": [
      "/products/lifestyle-001/lifestyle-001-front.webp",
      "/products/lifestyle-001/lifestyle-001-side.webp",
      "/products/lifestyle-001/lifestyle-001-back.webp",
      "/products/lifestyle-001/lifestyle-001-sole.webp",
      "/products/lifestyle-001/lifestyle-001-detail.webp"
    ],
    "aspectRatio": "3:4"
  }
}
```

---

# 2. COMPLETE ASSET INVENTORY TABLE

## 2.1 Hero Assets

| Filename | Resolution | Aspect | Format | Used In | Mobile Variant | WebP+JPEG | Transparent | Loading | Lazy |
|----------|-----------|--------|--------|---------|---------------|-----------|-------------|---------|------|
| `hero-primary.webp/jpg` | 2400×3000 | 4:5 | WebP+JPEG | Homepage hero | Yes | Yes | No | `priority` | No |
| `hero-primary-mobile.webp/jpg` | 1200×1600 | 3:4 | WebP+JPEG | Homepage hero (mobile) | N/A | Yes | No | `priority` | No |
| `editorial-philosophy.webp/jpg` | 2400×1800 | 4:3 | WebP+JPEG | Homepage editorial | No | Yes | No | `eager` | No |
| `category-lifestyle.webp/jpg` | 1600×2133 | 3:4 | WebP+JPEG | Homepage categories | No | Yes | No | `eager` | Yes (lazy) |
| `category-formal.webp/jpg` | 1600×2133 | 3:4 | WebP+JPEG | Homepage categories | No | Yes | No | `eager` | Yes (lazy) |
| `category-athleisure.webp/jpg` | 1600×2133 | 3:4 | WebP+JPEG | Homepage categories | No | Yes | No | `eager` | Yes (lazy) |

## 2.2 Product Assets (per SKU, multiply by total SKU count)

| Filename | Resolution | Aspect | Format | Used In | Mobile | WebP+JPEG | PNG | Loading | Lazy |
|----------|-----------|--------|--------|---------|--------|-----------|-----|---------|------|
| `{sku}-primary.webp/jpg` | 1200×1600 | 3:4 | WebP+JPEG | ProductCard, CartDrawer, Search | No | Yes | No | `eager` (first 4), then lazy |
| `{sku}-hover.webp/jpg` | 1200×1600 | 3:4 | WebP+JPEG | ProductCard hover | No | Yes | No | `lazy` | Yes |
| `{sku}-front.webp/jpg` | 2400×3200 | 3:4 | WebP+JPEG | ProductGallery main | No | Yes | No | `eager` (first) | No |
| `{sku}-side.webp/jpg` | 2400×3200 | 3:4 | WebP+JPEG | ProductGallery | No | Yes | No | `lazy` | Yes |
| `{sku}-back.webp/jpg` | 2400×3200 | 3:4 | WebP+JPEG | ProductGallery | No | Yes | No | `lazy` | Yes |
| `{sku}-sole.webp/jpg` | 2400×3200 | 3:4 | WebP+JPEG | ProductGallery | No | Yes | No | `lazy` | Yes |
| `{sku}-detail.webp/jpg` | 2400×3200 | 3:4 | WebP+JPEG | ProductGallery | No | Yes | No | `lazy` | Yes |

## 2.3 Collection Assets

| Filename | Resolution | Aspect | Format | Used In | Mobile | WebP+JPEG | Loading | Lazy |
|----------|-----------|--------|--------|---------|--------|-----------|---------|------|
| `{slug}-card.webp/jpg` | 2880×1620 | 16:9 | WebP+JPEG | Collections grid | No | Yes | `eager` | No |
| `{slug}-banner.webp/jpg` | 3840×1646 | 21:9 | WebP+JPEG | Collection page hero | Yes (crop) | Yes | `priority` | No |

## 2.4 About Page Assets

| Filename | Resolution | Aspect | Format | Used In | Mobile | WebP+JPEG | Loading | Lazy |
|----------|-----------|--------|--------|---------|--------|-----------|---------|------|
| `about-hero.webp/jpg` | 3840×2160 | 16:9 | WebP+JPEG | About hero background | Yes | Yes | `priority` | No |
| `about-craft.webp/jpg` | 2400×3000 | 4:5 | WebP+JPEG | "The Craft" section | No | Yes | `eager` | Yes (lazy) |
| `about-sustainability.webp/jpg` | 2400×3000 | 4:5 | WebP+JPEG | "Responsibility" section | No | Yes | `eager` | Yes (lazy) |

## 2.5 Editorial Assets

| Filename | Resolution | Aspect | Format | Used In | Mobile | WebP+JPEG | Loading | Lazy |
|----------|-----------|--------|--------|---------|--------|-----------|---------|------|
| `editorial-campaign.webp/jpg` | 2400×3000 | 4:5 | WebP+JPEG | Product page campaign | No | Yes | `lazy` | Yes |

## 2.6 Textures & Overlays

| Filename | Resolution | Aspect | Format | Used In | Mobile | WebP+JPEG | Notes |
|----------|-----------|--------|--------|---------|--------|-----------|-------|
| `texture-concrete.webp` | 4096×4096 | 1:1 | WebP | CategoryBanner, newsletter | No | WebP only | Repeatable tile |
| `texture-leather.webp` | 2048×2048 | 1:1 | WebP | ProductInfo, checkout sidebar | No | WebP only | Repeatable tile |
| `overlay-grain.webp` | 2048×2048 | 1:1 | WebP | Editorial images | No | WebP only | CSS-repeatable |

## 2.7 Logo Assets

| Filename | Resolution | Format | Used In | Variants |
|----------|-----------|--------|---------|----------|
| `logo-revup-wordmark.svg` | Vector (300×80) | SVG | Header (default) | Light background |
| `logo-revup-wordmark-dark.svg` | Vector (300×80) | SVG | Footer, dark sections | Dark background |
| `logo-revup-wordmark@2x.png` | 600×160 | PNG | Legacy/email fallback | Light background |
| `logo-revup-monogram.svg` | Vector (64×64) | SVG | Mobile nav, loading states | Light background |
| `logo-revup-monogram-dark.svg` | Vector (64×64) | SVG | Dark backgrounds | Dark background |
| `logo-revup-monogram-512x512.png` | 512×512 | PNG | PWA manifest | Light bg |
| `favicon.ico` | 32×32 | ICO | Browser tab | Monogram |

## 2.8 Icon Assets

| Filename | Format | Viewport | Used In |
|----------|--------|----------|---------|
| `icons/social/instagram.svg` | SVG | 24×24 | Footer |
| `icons/social/tiktok.svg` | SVG | 24×24 | Footer |
| `icons/social/x.svg` | SVG | 24×24 | Footer |
| `icons/social/pinterest.svg` | SVG | 24×24 | Footer |
| `icons/payment/visa.svg` | SVG | 48×32 | Checkout, Footer |
| `icons/payment/mastercard.svg` | SVG | 48×32 | Checkout, Footer |
| `icons/payment/amex.svg` | SVG | 48×32 | Checkout, Footer |
| `icons/payment/paypal.svg` | SVG | 48×32 | Checkout, Footer |
| `icons/payment/apple-pay.svg` | SVG | 48×32 | Checkout, Footer |

---

# 3. AI IMAGE PROMPTS

All prompts are optimized for **Midjourney v6 / Flux Pro / DALL-E 3 / Stable Diffusion XL**. Each includes negative prompts for quality control.

## 3.1 Homepage Hero Image

### Prompt (Midjourney)

```
full-body fashion photograph of a model wearing premium minimalist footwear, walking mid-stride on wet urban asphalt at golden hour -- dramatic side lighting, deep shadows, desaturated warm color palette with cream highlights and charcoal shadows, muted tones, cinematic depth of field, shot on medium format Hasselblad, anamorphic lens look, editorial fashion photography, Acne Studios campaign aesthetic, Peter Lindbergh style lighting, 4:5 portrait aspect ratio, high contrast, matte finish, film grain texture, 8k detail --ar 4:5 --style raw --s 250
```

### Prompt (SDXL / Flux)

```
Cinematic editorial full-body fashion photograph. Model walking on wet urban street at golden hour, wearing minimalist premium footwear. Strong directional sidelight creating deep diagonal shadows. Desaturated warm color grade: cream-white highlights (#FAF8F5), charcoal shadows (#2A2A2A). Matte finish with subtle film grain. Shot on Hasselblad X1D, 80mm f/2.8. Anamorphic lens compression. Acne Studios campaign reference. Peter Lindbergh lighting. High contrast. Primary red (#C1272D) appears only on shoe accent. 4:5 portrait composition. Negative space on right side for text overlay.

Negative: overexposed highlights, bright colors, saturated tones, blue sky, smiling model, direct eye contact with camera, studio background, artificial lighting, HDR, sharp edges, digital look, clutter, multiple subjects, daytime bright sun, reflector hotspots.
```

### Camera & Lens Specs

| Parameter | Value |
|-----------|-------|
| Camera | Hasselblad X1D II 50C / Fuji GFX 100S |
| Lens | 80mm f/2.8 (medium format) or 50mm f/1.4 (full-frame equivalent ~40mm) |
| Aperture | f/2.8 - f/4 (shallow DOF but full subject in focus) |
| Focal length | 40mm full-frame equivalent |
| ISO | 200 |
| Shutter | 1/250s |

### Lighting Setup

| Light | Position | Modifier | Power | Color Temp |
|-------|----------|----------|-------|------------|
| Key light | Camera-left 45°, 45° elevation | Large octabox (150cm) | 500Ws | 5600K |
| Fill | Camera-right 30°, same elevation | V-flat bounce (white) | Passive | 5600K |
| Background | Behind subject, camera-left | Bare reflector | 200Ws | 4300K (warm) |
| Atmosphere | Haze machine at ground level | — | Minimal | — |

## 3.2 Category Card Images (Lifestyle / Formal / Athleisure)

### Prompt (Midjourney)

```
product flat lay of a premium leather shoe on honed limestone surface, natural north light window, soft diffused shadows, 45-degree angled product view, Aesop product photography style, clean and minimal, matte finish, warm stone background (#C4BFB8), tactile texture visible, shallow depth of field focusing on stitching details, 8k product photography, museum-quality lighting --ar 3:4 --style raw --s 300

vary this treatment across three versions:
- Lifestyle: shoe on textured concrete with urban backdrop
- Formal: derby shoe on marble surface
- Athleisure: sneaker on linen fabric
```

### Consistent Constraints Across All Category Shots

| Parameter | Fixed Value |
|-----------|-------------|
| Background | Natural material surface (concrete / marble / linen) |
| Product angle | 15° offset from center, slightly top-down |
| Lighting | North window light only — no artificial fill |
| Color grade | +5 warmth, -10 vibrance, +5 contrast, matte curve |
| Shadow | Soft, diffused, falling at 45° to the right |
| Stitching visibility | Must be sharp and in-focus |

## 3.3 Editorial Philosophy Image

### Prompt (SDXL / Flux)

```
Cinematic close-up of a shoe sole mid-stride on wet asphalt, motion blur in background, raindrops on ground, extreme low angle, shoe filling lower 40% of frame, deep shadows, ultra-desaturated teal-to-amber split tone, coarse film grain, high contrast, gritty urban texture, Nike campaign editorial style, Peter Lindbergh documentary feel, shallow depth of field with background compression, f/2.8 on 135mm lens, Hunter S. Thompson gonzo journalism visual tone, 4:3 composition, cinematic anamorphic aspect ratio, brutalist concrete environment visible in background blur.

Negative: clean bright images, studio lighting, smiling people, blue sky, green grass, product catalog look, HDR, oversharpened, artificial colors, product in center frame, white background, product on pedestal.
```

## 3.4 About Page Hero — Workshop

### Prompt (Midjourney)

```
documentary style wide shot of a leather artisan's workshop, hands working on a premium shoe last, warm tungsten light from workshop lamps, natural window light mixing with warm artificial, amber color palette, deep browns and warm blacks, film grain, shallow depth of field focused on hands and leather, tools visible in foreground, raw and unpolished, Hermes workshop documentary reference, Nigel Cabourn workshop aesthetic, 16:9 cinematic frame, gritty textured look, heritage craftsmanship feel --ar 16:9 --style raw --s 400
```

## 3.5 About Craft — Macro Detail

### Prompt (Flux / SDXL)

```
Extreme macro close-up of premium leather shoe stitching, thick waxed thread passing through full-grain leather, raking light from 15-degree angle to emphasize texture, visible pores in leather surface, warm amber tones, ultra-sharp focus on thread and needle hole, depth of field measured in millimeters, leather grain filling 80% of frame, warm tungsten lighting, craftsmanship photography, Aesop ingredients style macro, shallow DOF with thread as sharp focal point, black background with rim light, 4:5 portrait orientation.

Negative: dirty leather, uneven stitching, visible glue, plastic textures, synthetic materials, bright background, cold/blue lighting, out of focus main subject, dust particles, finger prints.
```

## 3.6 Collection Card Image

### Prompt (Midjourney)

```
editorial wide establishing shot of a model wearing full REVUP outfit, standing in brutalist architectural setting, concrete walls, geometric shadows from overhead structure, overcast sky, muted color palette with warm skin tones, desaturated background, model looking away from camera, confident stance, Acne Studios campaign reference, Raf Simons architectural fashion influence, 16:9 cinematic aspect, medium format look, soft natural light, high fashion editorial, deep shadows, film grain, timeless street style --ar 16:9 --style raw --s 350
```

## 3.7 Collection Banner (Ultra-wide)

### Prompt (Flux)

```
Ultra-wide cinematic landscape, 2.35:1 aspect ratio, model walking across a wide brutalist plaza, tiny figure in lower third, massive concrete structure filling upper two-thirds, overcast dramatic sky, warm skin tones against cool concrete, desaturated teal shadows, amber highlights, matte finish, ghostly atmospheric haze, Peter Lindbergh photography, Wim Wenders film still, architectural fashion editorial, anamorphic lens flare, grain texture, timeless European fashion aesthetic. 8k detail.
```

## 3.8 Sustainability Image — Flat Lay

### Prompt (SDXL)

```
Top-down flat lay of natural shoe materials arranged on raw linen fabric: full-grain leather offcuts, cork insoles, recycled rubber sole samples, natural cotton laces, brass eyelets, beeswax polish tin in corner, warm north-facing window light, soft even illumination, true-to-life color, desaturated palette, slight +2 warmth, matte finish, Patagonia materials honesty style, Aesop ingredients layout, organized but organic composition, slight shadows from the 2pm window light direction, 4:5 crop for web. 8k detail.
```

---

# 4. PRODUCT PHOTOGRAPHY RULES

## 4.1 Studio Setup (Consistent Across ALL Product Shots)

### Camera Position

```
[Product]
    |
    |--- 120cm (distance from product center to sensor plane)
    |
[Camera] --- lens axis at 50% of product height

Camera height: 90cm (midpoint of product)
Camera angle: 0° (straight on) for primary, gallery
```

### Focal Lengths

| Shot Type | Full-Frame Focal Length | Notes |
|-----------|------------------------|-------|
| Primary (full product) | 85mm-105mm | No distortion, natural perspective |
| Hover / lifestyle | 50mm-70mm | Slightly wider for environmental context |
| Front view | 85mm | Exact front-on |
| Side view | 85mm | Exact 90° profile |
| Back view | 85mm | Exact back-on |
| Sole | 105mm | Slight top-down, 30° from vertical |
| Detail / macro | 100mm f/2.8 macro | Extreme close-up with 1:1 reproduction |

### Lighting Positions (Studio Product)

```
Top view schematic:

         [Back Rim Light]
              |
              |
   [Key] --- [PRODUCT] --- [Fill]
   45° L       |            30° R
              |
           [Camera]
```

| Light | Angle | Elevation | Modifier | Power | CTO |
|-------|-------|-----------|----------|-------|-----|
| Key | 45° camera-left | 45° above product | 90×120cm softbox | 500Ws | None (5600K) |
| Fill | 30° camera-right | 45° above product | 60×90cm softbox or V-flat | 250Ws (or passive) | None |
| Rim | Behind-right | 30° above product | 10° grid spot | 200Ws | None |
| Background | Behind product, aimed at bg | — | Two bare strobes with reflector umbrellas | 300Ws each | None |

### Exact Exposure Targets

| Zone | Target | Notes |
|------|--------|-------|
| Product highlight | 85-90 IRE | Leather sheen, no clipped speculars |
| Product shadow | 10-15 IRE | Deep but retains detail |
| Background | 95-100 IRE | Pure white #FAFAF8 |
| Midtone (18% gray card) | 45-50 IRE | At product center |

### White Balance

- **Color temperature**: 5500K ± 100K (daylight balanced)
- **Gray card calibration**: Shoot a ColorChecker Passport at the start of each session. Apply white balance sample from the gray patch to ALL images from that session
- **Consistency**: Every SKU shot within the same studio session uses the SAME white balance preset

## 4.2 Crop & Framing Rules

### Primary Product Image

```
+---------------------------------------+
|  ♢  ♢  ♢  ♢  ♢  ♢  ♢  ♢  ♢  ♢  ♢  |   ← 10% margin top
|  ♢                                ♢  |
|  ♢          ______________         ♢  |
|  ♢         |              |        ♢  |   ← product centered
|  ♢         |   PRODUCT    |        ♢  |
|  ♢         |   (70% of    |        ♢  |
|  ♢         |    frame)    |        ♢  |
|  ♢         |______________|        ♢  |
|  ♢                                ♢  |
|  ♢  ♢  ♢  ♢  ♢  ♢  ♢  ♢  ♢  ♢  ♢  |   ← 10% margin bottom
+---------------------------------------+
```

**Rule**: Product occupies 60-70% of frame height. Margins are exactly 10% on each side. Product base aligns with the 80% vertical guideline (rule-of-thirds lower line).

### Gallery Rotation Consistency

| View | Angle | Tolerance |
|------|-------|-----------|
| Front | 0° (dead front) | ±1° |
| Side | 90° (exact profile) | ±1° |
| Back | 180° | ±1° |
| Sole | 30° from horizontal (slight tilt to show depth) | ±2° |
| 3/4 (primary) | 15° offset from front | ±1° |

**Critical**: The product must be at the SAME rotation (±1°) for the same view across ALL SKUs. A customer seeing two product cards side-by-side must see the exact same angle.

---

# 5. IMAGE CONSISTENCY SYSTEM

## 5.1 Consistency Governance

### The Color Charter

Every image batch must pass these checks before being added to production:

| Check | Method | Acceptable Variance |
|-------|--------|-------------------|
| White balance | ColorChecker in first frame, sample neutral gray | ±150K across the batch |
| Exposure | Incident meter reading at product center | ±0.3 stops |
| Color saturation | Hue/sat reading of primary red (#C1272D) | ±3% saturation |
| Background color | Eyedropper reading in Photoshop | Must read #FAFAF8 ±1% |
| Contrast | Black point at 10 IRE, white at 90 IRE | ±3 IRE |

### Pre-flight Checklist (Before Any Image Goes Live)

- [ ] All images in the same group have the same white balance (±150K)
- [ ] All product images in a grid share the exact same aspect ratio
- [ ] All primary images have the same product angle (±1°)
- [ ] Background is consistent across all studio product shots
- [ ] Shadows fall in the same direction across all studio product shots
- [ ] No clipped highlights in product areas
- [ ] No blocked shadows in product areas
- [ ] Color profile is sRGB (not Adobe RGB, not ProPhoto RGB)
- [ ] EXIF data is stripped
- [ ] File size is within budget (see compression table)

## 5.2 Avoiding Mixed Lighting

**The #1 consistency mistake** is mixing natural-light lifestyle shots with studio-lit product shots on the same page. These guidelines prevent it:

1. **Primary product images**: Studio-lit with calibrated 3-point setup. No natural light variation.
2. **Hover/secondary images**: Natural window light across ALL SKUs. Same window, same time of day, same bounce board position.
3. **Editorial images**: Natural or mixed ambient. Do NOT mix studio and natural light in the same editorial set.
4. **Hero images**: Directional studio light with warm color grade. Consistent across all seasonal hero updates.

## 5.3 Aspect Ratio Enforcement

| Asset Group | Ratio | Enforced At | Mechanism |
|-------------|-------|-------------|-----------|
| Product card (primary) | 3:4 | Export time | Crop canvas before export |
| Product card (hover) | 3:4 | Export time | Crop canvas before export |
| Product gallery | 3:4 | Export time | All angles cropped to the same 3:4 |
| Collection card | 16:9 | Export time | Crop before export |
| Collection banner | 21:9 | Export time | Must be shot framed for 21:9 |
| Homepage hero | 4:5 | Export time | Shot full-frame, cropped to 4:5 |
| Homepage hero (mobile) | 3:4 | Export time | Crop from same source, different framing |

**Rule**: Never trust `object-fit: cover` to fix aspect ratio mismatches. The source file must BE the target ratio. CSS `object-fit: cover` is used ONLY for dynamic container sizing (hero overlays, banners that span unknown widths).

---

# 6. IMPLEMENTATION ROADMAP

## Phase 1: Critical Visual Blockers (Week 1-2)

**Goal**: Remove every placeholder gradient and empty image box.

| Task | Files Affected | Effort | Impact |
|------|---------------|--------|--------|
| Produce hero image + mobile variant | `hero-primary.*`, `hero-primary-mobile.*` | 3 days | **Critical** — first visual on site |
| Produce 20 product primary images (all SKUs) | `products/{sku}/*-primary.*` | 5 days | **Critical** — every product card |
| Produce 20 product hover images | `products/{sku}/*-hover.*` | 3 days | **Critical** — card interaction |
| Produce 3 category card images | `editorial/category-*.*` | 2 days | **Critical** — homepage categories |
| Create texture overlays (concrete + grain) | `textures/*` | 1 day | **Critical** — atmosphere |
| Produce editorial philosophy image | `editorial/editorial-philosophy.*` | 2 days | High — homepage editorial |
| Replace all placeholder paths in code | All `page.tsx` files | 0.5 days | **Critical** — flip the switch |
| Remove gradient placeholder CSS | Global CSS, inline styles | 0.25 days | **Critical** |

**Definition of done**: No `<Image>` in the app points to `/placeholder.svg` or `/placeholder.jpg`.

## Phase 2: Premium Transformation (Week 3-4)

**Goal**: Elevate from "functional" to "premium editorial."

| Task | Files Affected | Effort | Impact |
|------|---------------|--------|--------|
| Commission custom wordmark + export SVG | `logos/logo-revup-wordmark.*` | 5 days | **High** — replaces text logo |
| Produce collection card + banner images | `collections/*/*` | 4 days | High — collections page is bare |
| Produce about page 3-image set | `about/*` | 3 days | Medium — secondary page |
| Produce editorial campaign image | `editorial/editorial-campaign.*` | 2 days | Medium — product page bottom |
| Produce 5 gallery images per SKU (100 total) | `products/{sku}/gallery/*` | 5 days | High — product detail quality |
| Generate monogram + favicon set | `logos/logo-revup-monogram*`, `favicon*` | 2 days | Medium — brand polish |
| Update footer with real logo + social icons | `icons/social/*` | 0.5 days | Low |
| Update checkout with payment icons | `icons/payment/*` | 0.5 days | Low |

## Phase 3: Polish & Micro-interactions (Week 5-6)

**Goal**: Refine every UI touchpoint.

| Task | Priority |
|------|----------|
| Add card hover elevation (shadow transition) | High |
| Add button focus-visible rings | High |
| Add form validation + error states (react-hook-form + Zod) | High |
| Add image skeleton loading states in ProductCard | High |
| Add scroll-triggered parallax on hero image | Medium |
| Add "added to cart" animation on ProductCard | Medium |
| Add free-shipping progress bar in CartDrawer | Medium |
| Add filter active count badge | Low |
| Add autocomplete to SearchBar | Low |
| Add page transition animation (framer-motion layout) | Low |

## Phase 4: Advanced Editorial (Week 7-8)

**Goal**: Move beyond parity — create a memorable brand experience.

| Task | Priority |
|------|----------|
| Produce hero background video loop (WebM + MP4) | Medium |
| Produce 360° product spin for hero SKU | Low |
| Add "how it's made" video section to about page | Low |
| Add testimonial / UGC gallery section to homepage | Low |
| Add size guide visual (foot measuring infographic) | Low |
| Add interactive material swatch component | Low |
| Add lookbook full-screen modal | Low |

---

# 7. REPLACEMENT PRIORITY MAP

## Priority 1: Replace Immediately (Destroying Premium Feel)

| Asset | Current | Page | Why It's Critical |
|-------|---------|------|-------------------|
| `hero-primary.*` | Gray gradient | Homepage | **First thing users see** — gradient screams "template" |
| `products/*-primary.*` | Gray gradient boxes | Product cards every page | **Every product interaction** — no product images = no e-commerce |
| `products/*-hover.*` | Same gradient | Product cards hover | **Card interaction is dead** without the crossfade working |
| `category-*.*` | Gray gradient + text | Homepage categories | **Second content fold** — categories look empty |

## Priority 2: High Impact

| Asset | Current | Page | Why It's High Priority |
|-------|---------|------|----------------------|
| `{slug}-card.*` | Image with `bg-black/30` | Collections grid | Collections page has broken image overlays |
| `about-hero.*` | `bg-text` black | About page | Hero is solid black — no visual engagement |
| `editorial-philosophy.*` | `bg-white/10` transparent | Homepage editorial | "Built for Motion" has no visual support |
| `logo-revup-wordmark.svg` | Bebas Neue text | Header, footer everywhere | **No brand logo** — text is not a brand |
| `texture-concrete.*` | None (plain white) | CategoryBanner, newsletter | Flat backgrounds lack depth |

## Priority 3: Medium Impact

| Asset | Current | Page | Why Medium |
|-------|---------|------|------------|
| `about-craft.*` | `bg-border` gray | About page | Secondary section, less traffic |
| `{slug}-banner.*` | None/no image | Collection page | Accessed after clicking from collection grid |
| `editorial-campaign.*` | `bg-white/10` | Product page | Bottom of product page — less visible |
| `products/*-gallery.*` | Missing | Product detail | Product detail is less trafficked than grid |
| `about-sustainability.*` | `bg-border` gray | About page | Bottom of about page |

## Priority 4: Polish (After Everything Above)

- Social icons, payment icons, favicon, monogram, texture overlays, noise overlays, loading skeletons, animations

---

# 8. CDN + OPTIMIZATION STRATEGY

## 8.1 Image Pipeline

```
Source Image (RAW/TIFF)
  → Color grade (Lightroom/C1)
  → Export to PNG (master, 16-bit ProPhoto)
  → Photoshop batch action:
      → Convert to sRGB
      → Resize to target dimensions (see asset table)
      → Crop to exact aspect ratio
      → Sharpen (output sharpening: 0.3px radius, 150% amount)
      → Save as:
          → JPEG Quality 85 (fallback)
          → WebP Quality 85 (primary)
          → PNG-24 (transparent variants only)
  → Verify with ImageOptim (remove metadata, strip chunks)
  → Upload to CDN or `/public`
```

## 8.2 Compression Strategy

| Image Type | WebP Quality | JPEG Quality | Effort | Notes |
|-----------|-------------|-------------|--------|-------|
| Product primary | 85 | 85 | Medium | Balance quality/speed |
| Product hover | 82 | 82 | Medium | Slightly smaller — secondary |
| Product gallery | 90 | 90 | Aggressive | Highest quality for zoom |
| Hero/Editorial | 82 | 85 | Balanced | Large images, quality > size |
| Collection banner | 85 | 85 | Medium | Ultra-wide, needs quality |
| Textures | 80 | N/A | Maximum compression | 5% opacity on page — quality invisible |
| Logos (raster) | 90 (PNG) | N/A | Lossless | Sharp vector rendering |

## 8.3 Responsive Image Strategy

Use `next/image` `sizes` attribute to serve optimal resolution:

```tsx
// Product Card (3:4, responsive grid)
<Image
  src={product.images[0]}
  alt={product.name}
  fill
  className="object-cover"
  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
/>
// → 640px: full width (1 col) → 640×853
// → 1024px: half width (2 col) → 512×683
// → Desktop: quarter width (4 col) → 320×427
```

```tsx
// Hero Image (4:5, full width)
<Image
  src={heroImage}
  alt="REVUP"
  fill
  priority
  className="object-cover"
  sizes="100vw"
/>
// → Always full viewport width
```

### Size Breakpoints

| Breakpoint | Viewport | Product Grid Column Count | Image Display Width |
|------------|----------|--------------------------|-------------------|
| Default (<640px) | 100vw | 1 | Viewport width |
| sm (640px) | 100vw | 2 | 50vw |
| lg (1024px) | 100vw | 3 | 33vw |
| xl (1280px) | 75vw (with sidebar) | 3 | 25vw |
| 2xl (1536px) | 75vw (with sidebar) | 4 | 18.75vw |

## 8.4 Lazy Loading Rules

| Context | Loading Strategy | Implementation |
|---------|-----------------|----------------|
| Hero image (homepage) | `priority` + `eager` | `<Image priority />` — preload |
| Hero image (all other pages) | `priority` + `eager` | `<Image priority />` |
| First row of product cards (4 images) | `priority` + `eager` | Explicit `priority` prop |
| All other product cards | `lazy` (default) | Let next/image handle it |
| Product gallery main image | `priority` + `eager` | First gallery image preloaded |
| Product gallery thumbnails | `lazy` | Standard lazy |
| About hero | `priority` + `eager` | Preload |
| About body images | `lazy` | Below fold |
| Collection card images | `eager` (not priority) | Grid is above fold in most cases |
| Collection banner | `priority` | Hero position |
| Textures (CSS backgrounds) | N/A | CSS background — no loading concern |
| Editorial images | `lazy` | Bottom of pages |

## 8.5 Caching Strategy

| Asset Type | CDN Cache TTL | Browser Cache TTL | Notes |
|------------|--------------|-------------------|-------|
| Product images | 7 days | 7 days | Regenerated when product updates |
| Collection images | 30 days | 30 days | Seasonal updates |
| Editorial images | 30 days | 30 days | Campaign-based |
| Hero images | 7 days | 7 days | Rotated with campaigns |
| Logos + icons | 365 days | 365 days | Immutable — versioned with hash |
| Textures | 365 days | 365 days | Immutable |
| Videos | 30 days | 30 days | Large files — longer TTL reduces bandwidth |

### CDN Setup (Recommended: CloudFront or Cloudflare)

```
User → CDN (Edge) → Origin (Vercel/Next.js)

Cache behavior:
  /products/* → Cache-Control: public, max-age=604800, stale-while-revalidate=86400
  /collections/* → Cache-Control: public, max-age=2592000, stale-while-revalidate=604800
  /editorial/* → Cache-Control: public, max-age=2592000, stale-while-revalidate=604800
  /logos/* → Cache-Control: public, max-age=31536000, immutable
  /textures/* → Cache-Control: public, max-age=31536000, immutable
  /icons/* → Cache-Control: public, max-age=31536000, immutable
```

### next.config.js Image Configuration

```js
// next.config.js
const nextConfig = {
  images: {
    formats: ['image/webp'],
    deviceSizes: [640, 768, 1024, 1280, 1536, 1920, 2560],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 604800, // 7 days
  },
}
```

---

# 9. QUALITY CONTROL CHECKLIST

## 9.1 Visual Consistency

- [ ] Every product grid image has the exact same aspect ratio (3:4)
- [ ] Every product grid image has the same product angle (±1°)
- [ ] Every product gallery image has the same background (#FAFAF8)
- [ ] All images in the same section share the same color grade
- [ ] No two adjacent sections have clashing color temperatures
- [ ] Shadows fall in the same direction across all studio shots
- [ ] White balance is consistent across all images of the same type
- [ ] No image has clipped highlights in product areas
- [ ] No image has blocked shadows in product areas
- [ ] Textures are visible but do not overpower content (max 10% opacity)

## 9.2 Spacing Consistency

- [ ] Product grid gap is consistent (`gap-x-6 gap-y-10`)
- [ ] Section spacing follows the spacing scale (no arbitrary values)
- [ ] Card padding is uniform across all card types
- [ ] Button padding is uniform across all button sizes
- [ ] Input heights match the Button heights they sit alongside
- [ ] Container padding matches the defined scale at each breakpoint
- [ ] Margin between heading and body text is consistent (0.5em of heading)

## 9.3 Typography Consistency

- [ ] Every heading uses `font-heading` (Bebas Neue for H1-H2, serif for H3+)
- [ ] Every body paragraph uses `font-body` (Inter)
- [ ] Body text color meets WCAG AA contrast (minimum 4.5:1)
- [ ] No body text uses `font-light` below 18px size
- [ ] All buttons are uppercase with `tracking-wide`
- [ ] Reading width does not exceed 65ch for body text
- [ ] Heading line-height matches the scale (0.9 for H1, 0.95 for H2, etc.)
- [ ] Letter-spacing decreases as font size increases (negative tracking on display sizes)

## 9.4 Color Consistency

- [ ] Every color on every page is from the defined palette (no raw Tailwind utility colors)
- [ ] No `green-600` for success states — replaced with `#2B6B4A`
- [ ] No `opacity`-based hover colors — replaced with solid variants
- [ ] Primary hover is `#9E1F24` (not `bg-primary/90`)
- [ ] Background is `#FAFAF8` (warm off-white), not `#FFFFFF`
- [ ] Text is `#1A1A1A` (near-black), not `#000000`
- [ ] Border is `#E5E3DF` (warm gray), not `#EAEAEA`
- [ ] Secondary text is `#8C8C8C`, not `#666666`

## 9.5 Responsiveness

- [ ] Hero image is 4:5 on desktop AND matches the mobile crop at <768px
- [ ] Product grid switches from 4-col → 3-col → 2-col → 1-col at correct breakpoints
- [ ] Filter sidebar opens as drawer on mobile, sticky on desktop
- [ ] Header collapses from full nav to hamburger at md breakpoint
- [ ] Footer switches from 4-col → 2-col → 1-col gracefully
- [ ] Cart drawer is full-width on mobile, max-w-md on desktop
- [ ] All images have correct `sizes` attribute for their responsive context
- [ ] No horizontal scroll on any viewport width
- [ ] Touch targets are minimum 44×44px on mobile
- [ ] Checkout form inputs span full width on mobile, two-column on tablet+

## 9.6 Accessibility

- [ ] All images have meaningful `alt` text (not empty, not "image")
- [ ] All icon buttons have `aria-label`
- [ ] All form inputs have associated `<label>` elements
- [ ] Focus-visible ring is visible on all interactive elements (`focus-visible:ring-2`)
- [ ] Error messages are associated with inputs via `aria-describedby`
- [ ] Dropdowns have `aria-expanded` and `role="listbox"`
- [ ] Color contrast meets WCAG AA minimum (4.5:1 normal text, 3:1 large text)
- [ ] Skip-to-content link is present and functional
- [ ] `prefers-reduced-motion` disables animations (Lenis + framer-motion both respect it)
- [ ] Keyboard navigation is fully functional through all pages

## 9.7 Performance

- [ ] Hero images use `priority` and are preloaded
- [ ] First row of product cards (4 max) use `priority`
- [ ] All other images are `lazy` loaded
- [ ] WebP is the primary format, JPEG is the fallback
- [ ] No image exceeds its file size budget (see compression table)
- [ ] All images have correct `sizes` attributes
- [ ] CDN caching headers are set correctly per asset type
- [ ] Textures are served as WebP only (no JPEG fallback needed)
- [ ] SVG icons are inline or served with `immutable` cache
- [ ] Font display is `swap` or `optional` (not `block`)

## 9.8 Premium Feel Validation

- [ ] No placeholder gradients remain on any page
- [ ] Every `<Image>` has a real image source
- [ ] The header displays a real logo (not a web font wordmark)
- [ ] Product photography is uniform across all SKUs
- [ ] Hero section makes an immediate positive impression
- [ ] Editorial images support the brand narrative visually
- [ ] The site looks intentional, not templated
- [ ] Animations are smooth but not distracting
- [ ] Loading states exist where content is async
- [ ] The overall visual impression matches a $200+ product price point

---

# 10. IMPLEMENTATION QUICK-REFERENCE

## Code Changes Required

| File | Change |
|------|--------|
| `src/app/page.tsx` | Replace gray gradient div with actual `<Image>` pointing to `hero-primary.webp`, `editorial-philosophy.webp`, `category-*.webp` |
| `src/components/commerce/ProductCard.tsx` | Update `primaryImage` fallback from `/placeholder.svg` to `/products/placeholder-product.webp` |
| `src/components/commerce/ProductGallery.tsx` | Update "No Image" fallback |
| `src/components/commerce/CartDrawer.tsx` | Update image fallback in cart items |
| `src/components/layout/Header.tsx` | Replace `font-heading text-3xl` REVUP text with `<Image src="/logos/logo-revup-wordmark.svg">` |
| `src/components/layout/Footer.tsx` | Replace text logo + add social icons |
| `src/app/about/page.tsx` | Replace all `bg-border` image containers with real images |
| `src/app/collections/page.tsx` | Update image sources |
| `src/app/collections/[slug]/page.tsx` | Update image sources |
| `src/app/cart/page.tsx` | Update image fallbacks |
| `src/app/checkout/page.tsx` | Update image fallbacks + add payment icons |
| `src/styles/globals.css` | Update color tokens (`--color-background` → `#FAFAF8`, `--color-secondary-text` → `#8C8C8C`, border → `#E5E3DF`, add `--color-primary-hover: #9E1F24`) |
| `tailwind.config.ts` | Add `primary-hover` color token |
| `src/app/layout.tsx` | Add favicon + PWA manifest links |
| `next.config.js` | Add image optimization config, remote CDN patterns |

---

This document defines every asset, every prompt, every camera angle, every compression setting, and every quality gate needed to go from placeholder site to premium editorial experience. The critical dependency is **Week 1 photography production** — without real images, no code change matters.
