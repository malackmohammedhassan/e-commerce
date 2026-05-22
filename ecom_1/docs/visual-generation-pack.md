# REVUP — Visual Asset Generation Pack

**Phase:** Production-ready visual generation (pre-implementation)
**Status:** Design system locked, logo finalized, photography specs production-grade
**Goal:** Generate every visual asset needed to replace all placeholders

---

# ASSET MAP — Quick Reference

```
public/
├── editorial/
│   ├── hero-primary.webp              ← HERO IMAGE (DO THIS FIRST)
│   ├── hero-primary-mobile.webp       ← CROPPED VARIANT
│   ├── editorial-philosophy.webp      ← EDITORIAL SUPPORT
│   ├── editorial-campaign.webp        ← CAMPAIGN BOTTOM
│   ├── category-lifestyle.webp        ← CATEGORY CAMPAIGN
│   ├── category-formal.webp           ← CATEGORY CAMPAIGN
│   └── category-athleisure.webp       ← CATEGORY CAMPAIGN
├── products/{sku}/
│   ├── {sku}-primary.webp             ← PRODUCT PHOTOGRAPHY
│   ├── {sku}-hover.webp               ← HOVER VARIANT
│   ├── {sku}-front.webp               ← GALLERY VIEW
│   ├── {sku}-side.webp                ← GALLERY VIEW
│   ├── {sku}-back.webp                ← GALLERY VIEW
│   ├── {sku}-sole.webp                ← GALLERY VIEW
│   └── {sku}-detail.webp              ← MACRO DETAIL
├── textures/
│   ├── texture-concrete.webp          ← BACKGROUND OVERLAY
│   ├── texture-leather.webp           ← SURFACE TEXTURE
│   └── overlay-grain.webp             ← FILM NOISE
└── _specs/
    └── before-after-color-chart.png   ← COLOR GRADING REFERENCE
```

---

# 1. HERO IMAGE — PRODUCTION PACK

## 1.1 Concept Summary

**Narrative:** A lone figure walks through a brutalist urban landscape at the edge of golden hour. The frame is dominated by architectural geometry — raw concrete, heavy shadows, and warm light cutting diagonally across the scene. The product (footwear) is visible but not foregrounded — the shot sells an attitude, not a catalog item. This is Acne Studios meets Peter Lindbergh.

**Emotional target:** Confidence, forward motion, urban authority.
**Color axis:** Warm cream highlights (#FAF8F5) → Charcoal shadows (#2A2A2A).
**Anchor:** The only saturated element is the product accent (REVUP red #C1272D).

## 1.2 Desktop Hero — Midjourney Prompt

```
full-body editorial fashion photograph of a model walking mid-stride on wet urban asphalt, brutalist concrete architecture framing the background, golden hour sidelight cutting diagonally across the scene, deep charcoal shadows, warm cream highlights, desaturated muted palette, the only saturated color is the shoe accent in deep crimson red, model looking away from camera, confident posture, shot on medium format Hasselblad X1D with 80mm f/2.8, anamorphic lens aesthetic, Peter Lindbergh dramatic lighting, Acne Studios campaign editorial style, high contrast with matte finish, subtle film grain texture, 8k detail, fashion magazine cover quality, negative space on right side of frame for text overlay, 4:5 portrait aspect ratio --ar 4:5 --style raw --s 250 --v 6.1
```

## 1.3 Desktop Hero — Flux Prompt

```
Cinematic editorial full-body fashion photograph. Model walking mid-stride on wet urban asphalt. Background framed by brutalist concrete architecture — raw geometry, repeating columns, deep shadows. Golden hour sidelight from camera-left creates dramatic diagonal light cutting across the scene. Warm cream highlights (#FAF8F5). Charcoal shadows (#2A2A2A). Entire frame desaturated except one element: the shoe accent in deep crimson red (#C1272D). Model facing away from camera, three-quarter profile visible, confident posture. Shot on Hasselblad X1D II 50C, 80mm f/2.8 HC lens. Anamorphic look with subtle lens flare at bottom-left edge. Peter Lindbergh lighting style — hard key light from single source, deep shadows, no fill. Matte finish with subtle film grain (Kodak Portra 400 simulation). Acne Studios FW campaign reference. High contrast - black point at 10 IRE, white point at 90 IRE. 4:5 portrait composition. Negative space on right side of frame reserved for text overlay. Architectural geometry draws eye toward model. 8k detail, fashion magazine cover quality.

NEGATIVE: overexposed highlights, bright saturated colors, blue sky visible, smiling model, direct eye contact with camera, cluttered background, studio lighting, softbox catchlights, HDR effect, oversharpening, artificial look, green vegetation, colorful clothing, warm skin tones that compete with the red accent, multiple subjects, daytime sun position, reflector hotspots, gradient backgrounds. The scene must feel like late evening in an urban center, not a studio stage.
```

## 1.4 Desktop Hero — SDXL Prompt

```
Cinematic editorial fashion photography, full body shot, model walking mid-stride on wet urban asphalt, brutalist concrete architecture background with geometric columns casting deep shadows, dramatic golden hour sidelight from camera left, high contrast between warm cream highlights (#FAF8F5) and charcoal shadows (#2A2A2A), desaturated muted color palette with selective saturation only on crimson red shoe accent, Peter Lindbergh lighting with single hard key light source, Hasselblad medium format look, 80mm f/2.8 equivalent, matte film finish, fine grain texture, model in three-quarter profile facing away from camera, confident stride, negative space composition right side, 4:5 aspect ratio editorial portrait, architectural framing, moody urban atmosphere, fashion campaign aesthetic

Negative prompt: bright daylight, blue sky, green grass, smiling, eye contact, multiple people, cluttered background, soft even lighting, HDR, oversharpened, synthetic look, studio backdrop, reflector catchlights, colorful outfit, warm skin tones dominating frame, product in center frame, product catalog white background, shallow depth of field that loses architectural context
```

## 1.5 Mobile Hero Crop Strategy

**Source:** Same 4:5 master image, recropped to 3:4.

### Crop Decision Matrix

| Element | Desktop (4:5) | Mobile (3:4) |
|---------|--------------|--------------|
| Model position | Full body, negative space right | Waist-up, tighter on torso |
| Architecture | Wide — columns visible | Cropped — only nearest column |
| Text overlay | Right side, 30% width | Bottom third overlay (under model) |
| Product | Visible at bottom of frame | Less visible — cropped closer |
| Horizon | Full street visible | Street mostly cropped |

**Crop coordinates (from 2400×3000 source):**

```
Desktop:           Mobile:
2400×3000          1800×2400
                  │
+--2400px--+      +--1800px--+
│          │      │          │
│   FULL   │  →  │  WAIST   │  →  Crop from center-top,
│   BODY   │      │  UP      │     300px from top edge
│          │      │          │
│  RIGHT   │      │   NO     │
│  TEXT    │      │  SPACE   │
│  SPACE   │      │          │
+----------+      +----------+
```

The mobile crop removes the right-side negative space (text moves to bottom overlay) and crops from full-body to waist-up, increasing model presence on small screens.

## 1.6 Lighting Setup (Studio or Location)

### Option A: Location Shoot (Golden Hour, Urban)

| Element | Specification |
|---------|--------------|
| Time | 45 minutes before sunset (civil twilight) |
| Location | Brutalist architecture — concrete parking structure, government building, or modern art museum exterior |
| Weather | Overcast with break for directional golden light, or clear sky with building casting shadow line |
| Artificial augmentation | 1× Profoto D2 with 7-inch reflector + barn doors (camera-left, 45° angle, 8ft height) to simulate sun edge + add contrast if natural light is too soft |
| Haze | Light atmospheric haze (haze machine) to create light rays and depth |

### Option B: Studio Build

| Element | Specification |
|---------|--------------|
| Backdrop | 20ft wide painted concrete texture backdrop (or large-format print of brutalist architecture) |
| Floor | Wet-look vinyl or sealed concrete floor tile (4×4m) — wet with water spray before each take |
| Key light | Broncolor Grafit pack + standard reflector with 20° grid, 6ft height, camera-left 45° |
| Fill | None — let shadows go dark. If necessary, V-flat at 6ft distance for 1/4 stop bounce |
| Rim/Hair | Another standard reflector camera-right behind subject, bare bulb, 1/4 power |
| Atmosphere | Hazer at ground level behind subject |
| Wind | Wind machine aimed at model's hair/clothing from camera-left |

## 1.7 Color Grading Recipe (Lightroom / Capture One)

| Adjustment | Value |
|------------|-------|
| White balance | 5600K → Warm to 6200K |
| Tint | +5 (slight magenta) |
| Exposure | 0 EV (base) |
| Contrast | +25 |
| Highlights | -40 (pull back from golden hour flare) |
| Shadows | +10 (lift slightly to retain detail) |
| Whites | -15 |
| Blacks | -20 (crush) |
| Clarity | +10 |
| Dehaze | +5 |
| Vibrance | -20 |
| Saturation | -15 |
| **Tone curve** | Strong S-curve, matte black point lifted to 10% |
| **HSL — Red** | Hue +5, Sat -15, Luminance -10 (deepen the accent) |
| **HSL — Orange** | Hue -5, Sat -20, Luminance 0 (desaturate skin) |
| **HSL — Blue** | Hue +10, Sat -30, Luminance -15 (kill sky blues) |
| **Split toning** | Highlights: 40° (warm cream), +8 saturation. Shadows: 240° (cool slate), +5 saturation |
| **Grain** | Amount 25, Size 20, Roughness 60 |

**Output profile:** sRGB IEC61966-2.1, embedded.

## 1.8 Negative Prompt Reference (Universal)

```
overexposed highlights, bright saturated colors, blue sky visible, smiling model, direct eye contact with camera, cluttered background, studio lighting effect with softbox catchlights in eyes, HDR look, oversharpened unnatural edges, artificial or synthetic feel, green grass or vegetation, colorful clothing beyond dark neutrals, warm dominant skin tones that compete with crimson accent, strong magenta in shadows, multiple subjects, daytime high sun position, reflector hotspots on face, gradient/backdrop studio backgrounds, white seamless background, product isolated on white, clean commercial product look, catalog aesthetic, flat even lighting, lens flare that obscures the subject, motion blur on the subject (only background can blur), rain visible, umbrella, puddles that reflect sky
```

---

# 2. PRODUCT PHOTOGRAPHY SYSTEM

## 2.1 System Overview

All product images across all SKUs must be visually identical in setup. The goal: when a user scrolls through the product grid, every card presents the product at the SAME angle, under the SAME light, against the SAME background. This creates the visual rhythm of a luxury catalog.

## 2.2 Exact Camera Setup

| Parameter | Value |
|-----------|-------|
| Camera | Full-frame 35mm or Medium Format |
| Lens | 85mm prime (full-frame) or 100mm (medium format) |
| Aperture | f/8 (maximum depth of field — product must be fully sharp) |
| ISO | 100 (base — no noise) |
| Shutter | 1/125s |
| Tripod | YES — locked position, never move between SKUs |
| Tethering | Capture One / Lightroom tether for live composition check |

### Camera Position Diagram

```
[TOP VIEW]

                    [PRODUCT]
                        |
                        |--- 120cm ---
                        |
  [KEY LIGHT]       [CAMERA]       [FILL]
  45° LEFT                         30° RIGHT

[SIDE VIEW]

        [KEY LIGHT]
        45° above
           |
           v
        [PRODUCT]————[CAMERA]
                        |
                   Lens center at 50%
                   of product height
```

**Distance from product center to camera sensor:** 120cm (fixed — do not change between shots).
**Camera height:** Height such that the center of the lens is at 50% of the product's height. For a shoe: ~15cm from ground.
**Tripod position:** Mark the floor with tape. Never move the tripod during the session.

## 2.3 Primary Product Image Spec

| Property | Specification |
|----------|--------------|
| Angle | 15° offset from dead front (rotate product turntable 15°, not camera) |
| Elevation | 0° (camera level with product midpoint) |
| Focal length | 85mm (full-frame) |
| Framing | Product occupies 70% of frame height. 15% margin top, 15% margin bottom |
| Background | Pure white (#FAFAF8) — must fill entire frame behind product |
| Shadow | Soft shadow falling at 45° behind-right. Not a hard cast shadow — a subtle ambient occlusion below the product |
| Exposure | Product highlight: 85 IRE. Product shadow: 15 IRE. Background: 98 IRE |

### Lighting Setup (Studio — 3-Point + Background)

| Light | Position | Modifier | Power | Height | Grid? |
|-------|----------|----------|-------|--------|-------|
| Key | 45° camera-left | 90×120cm softbox (single layer diffusion) | 500Ws | 45° above product | Standard |
| Fill | 30° camera-right | 60×90cm softbox or white V-flat bounce | 250Ws | 45° above product | Standard |
| Rim | Behind-right, pointing at product back edge | 10° grid spot with silver reflector | 200Ws | 30° above product | Yes — 10° grid |
| Background | Behind product, aimed at background | Two bare bulb strobes with white umbrella | 300Ws each | 2m height | No |

**Lighting tip:** The fill should be subtle — barely registering. You want the key light to define 80% of the product's visual. The rim light should catch only the trailing edge of the product, creating a thin highlight line that separates product from background.

## 2.4 Hover Image Spec

| Property | Specification |
|----------|--------------|
| Purpose | Secondary image revealed on card hover — lifestyle variant |
| Angle | Same 15° offset as primary (product on same turntable position) |
| Background | NOT white — seamless light stone gray (#E8E5E0) |
| Lighting | Single large softbox camera-left at 60° above + white bounce board camera-right |
| Tone | Warm (+5 warmth from white balance) |
| Exposure | 1/3 stop darker than primary (slightly moodier) |
| Styling | Product on raw linen or honed stone surface — not floating |
| Shadow | Natural cast shadow on the surface, falling camera-right |

**Consistency rule:** Every hover image uses the same surface material (linen or stone — pick one and stick with it). Every hover image has the product at the same angle as its primary counterpart. The only difference is the background and the addition of a surface with cast shadow.

## 2.5 Gallery Angle Specs (5 views per SKU)

| View | Rotation | Elevation | Focal Length | Framing Rule |
|------|----------|-----------|-------------|--------------|
| Front | 0° (exact front) | 0° (level) | 85mm | Product centered, symmetric, facing camera |
| Side | 90° (exact profile right) | 0° (level) | 85mm | Product profile, sole on bottom edge of lower third |
| Back | 180° (exact back) | 0° (level) | 85mm | Heel/back centered, symmetric |
| Sole | 0° (front facing) | 45° above (looking down at sole) | 85mm | Bottom of product in lower third, 45° showing sole + front |
| Detail | N/A | Macro (specific feature) | 100mm f/2.8 macro | Close-up on most detailed material area (stitching, texture, logo) |

**Rotation axis:** Product sits on a calibrated turntable with degree markings. The camera never moves between views — only the turntable rotates. This guarantees consistent framing and lighting across all angles.

**Tolerance for all angles:** ±1°. Use a laser-cut angle guide or digital turntable with repeatable presets.

## 2.6 Macro Detail Shot Spec

| Property | Specification |
|----------|--------------|
| Purpose | Hero material close-up for product detail page |
| Lens | 100mm f/2.8 macro (1:1 reproduction ratio) |
| Aperture | f/5.6 (compromise between DOF and sharpness) |
| Distance | ~30cm from product surface |
| Framing | Leather/texture fills 80% of frame |
| Lighting | Raking light at 15° across the surface — emphasizes grain and texture |
| Focus | Manual focus on most detailed area (stitching intersection, logo emboss, or material grain) |
| Exposure | +0.3 EV (slightly bright to show detail in shadows) |

**Critical:** The macro shot must be of the MOST visually interesting material detail on the product. If the shoe has a unique stitch pattern, that's the target. If it has an embossed logo, that's the target. If it has mixed materials (leather + mesh), the transition point is the target.

## 2.7 Product Color Grading Consistency

| Image Type | White Balance | Contrast | Vibrance | Saturation | Curve |
|------------|-------------|----------|----------|------------|-------|
| Primary | 5500K (neutral) | +5 | -5 | 0 | Linear |
| Hover | 5800K (warm) | +10 | -10 | -5 | Matte lift |
| Front/Side/Back | 5500K (match primary) | +5 | 0 | 0 | Linear |
| Sole | 5500K | +8 | -5 | 0 | Linear |
| Detail | 5500K | +15 (texture pop) | -10 | 0 | Medium contrast S-curve |

**One preset to rule them all (Primary + Gallery):** Create ONE Capture One/Lightroom preset for all studio product images. Name it `REVUP_Studio_Product.xmp`. Apply it to every primary and gallery image. The preset:

```
Temp: 5500
Tint: +2
Exposure: 0
Contrast: +5
Highlights: -5
Shadows: +5
Whites: +5
Blacks: 0
Texture: +10
Clarity: +5
Dehaze: 0
Vibrance: -5
Saturation: 0
Sharpening: Amount 40, Radius 0.8, Detail 25
Luminance Noise: 20
Color Noise: 25
```

No image-by-image adjustments. Apply the preset. If the lighting was set up correctly, every image will match.

## 2.8 Product Shadow Rules

| Shadow Type | Primary Image | Hover Image |
|-------------|--------------|-------------|
| Cast shadow | None — product is floating on white | Soft cast shadow on surface, 45° right, opacity 30% |
| Contact shadow | Subtle darkening where product meets "ground" (use gradient in post if needed) | Natural cast shadow from key light |
| Ambient occlusion | Very subtle (can be ignored if background is pure white) | Not needed — surface handles depth |
| Post-processing | Products can be clipped from background for pure white | Do not clip — keep the surface texture |

**Implementation:** Primary images are best achieved by having the product on a clear acrylic shelf with white background lit separately. Clip the product from the white in post if necessary to achieve pure white. Hover images: product on actual physical surface (linen or stone), lit normally.

---

# 3. CATEGORY CAMPAIGN IMAGES

## 3.1 Campaign Concept

**Unified theme:** "Concrete & Crimson" — Three categories, three urban moments, one consistent visual language. Each image places the product in a specific environment that communicates the category's mood, but all three share the same brutalist-warm-desaturated grading as the hero image.

**Visual throughline (all three):**
- Same color grade (warm highlights, cool shadows, matte finish)
- Same lighting philosophy (directional, dramatic, single-source feel)
- Same color accent (REVUP red #C1272D as the only saturated element)
- Same filmic texture (grain overlay applied to all)
- Model in all three (continuity — same model for all category shots if possible)

## 3.2 Lifestyle — Midjourney Prompt

```
editorial fashion photograph of a model in casual urban setting, wearing premium sneakers, standing on concrete steps in a brutalist plaza, late afternoon golden light casting long diagonal shadows across the scene, model leaning against a raw concrete pillar, relaxed confident posture, looking away from camera, desaturated warm cream and charcoal palette, the sneaker sole shows the only saturated color in the frame (crimson red accent #C1272D), shallow depth of field on the model, background architecture rendered in soft focus, Acne Studios casual campaign aesthetic, matte finish, film grain, 3:4 portrait aspect, editorial magazine quality, natural light with subtle bounce fill, medium format Hasselblad look, 85mm f/2.8 --ar 3:4 --style raw --s 300 --v 6.1
```

## 3.3 Formal — Midjourney Prompt

```
editorial fashion photograph of a model in formal tailored clothing, wearing premium dress shoes, standing in a brutalist concrete corridor with geometric window cutouts casting razor-sharp light stripes across the floor, model in a confident stance, one hand in pocket, looking down and away, severe architectural lines, monochromatic palette with deep charcoal shadows, the dress shoe's subtle red welt or lining is the only saturated element in frame, single hard light source from above-right creating dramatic chiaroscuro, Ralph Lauren Purple Label campaign mood, high contrast, matte finish, fine grain, 3:4 portrait aspect, museum-quality luxury editorial, large format camera aesthetic, ultra-sharp detail on leather, timeless architectural fashion, 8k detail --ar 3:4 --style raw --s 300 --v 6.1
```

## 3.4 Athleisure — Midjourney Prompt

```
editorial fashion photograph of a model in premium athleisure wear, wearing high-end performance sneakers, sitting on a raw concrete ledge in an urban brutalist space, one leg extended, the other bent, relaxed but alert posture, golden hour light from a high window casting warm diagonal light across the scene, sport-luxury aesthetic, desaturated warm palette with charcoal shadows, the sneaker's crimson accent is the only saturated element, Lululemon / Outdoor Voices elevated campaign aesthetic, shot on medium format Hasselblad, natural window light with subtle fill bounce, architectural framing with concrete columns, matte finish with slight film grain, 3:4 portrait aspect, editorial sportswear campaign quality, modern luxury activewear aesthetic, 8k detail --ar 3:4 --style raw --s 300 --v 6.1
```



## 3.5 Unified Color Grade (All Three Category Images)

Apply this preset to all three category images after generation:

| Adjustment | Value |
|------------|-------|
| White Balance | 6000K (warm) |
| Contrast | +20 |
| Highlights | -30 |
| Shadows | +15 (lift) |
| Whites | -10 |
| Blacks | -15 |
| Clarity | +5 |
| Vibrance | -15 |
| Saturation | -10 |
| Split Toning — Highlights | 45°, +10 saturation |
| Split Toning — Shadows | 210°, +8 saturation |
| Grain | Amount 30, Size 25, Roughness 50 |
| Tone Curve | Matte black point lifted to 15% |

## 3.6 Campaign Continuity Rules

1. **All three use the same model** (or at minimum the same model type — similar build, style, and skin tone)
2. **All three share the same color grade** (apply the preset above to all)
3. **All three have the REVUP red accent as the ONLY saturated color**
4. **All three are 3:4 aspect ratio** (matches product card ratio)
5. **All three use the same film grain overlay** (same texture file)
6. **All three have negative space for text overlay in the same position** (upper or lower third, consistent)

---

# 4. TEXTURE SYSTEM

## 4.1 Concrete Texture

| Property | Specification |
|----------|--------------|
| **Asset name** | `texture-concrete.webp` |
| **Source** | High-resolution photograph of honed/polished concrete floor or wall |
| **Resolution** | 4096 × 4096 px |
| **Format** | WebP Quality 80 (lossy — texture detail is non-critical) |
| **Tileability** | Must tile seamlessly (use Photoshop Offset filter + clone stamp on seams) |
| **Color** | Desaturated warm gray — convert to grayscale, then tint +3% warmth |
| **Contrast** | Low — reduce contrast by 50% from source. Texture should be barely visible |
| **Blending on page** | `mix-blend-mode: multiply` or `opacity: 5-8%` as CSS background |
| **CSS usage** | `background-image: url('/textures/texture-concrete.webp'); background-repeat: repeat;` |
| **Components** | Section.tsx (alternate sections), newsletter section, hero backgrounds |
| **Export** | No JPEG fallback needed — WebP only |

## 4.2 Leather Texture

| Property | Specification |
|----------|--------------|
| **Asset name** | `texture-leather.webp` |
| **Source** | Macro scan of full-grain leather — visible pores, subtle grain variation |
| **Resolution** | 2048 × 2048 px |
| **Format** | WebP Quality 80 |
| **Tileability** | Must tile seamlessly |
| **Color** | Deep chocolate (#3C3028) — convert to grayscale, then reduce opacity to achieve desired darkness |
| **Blending on page** | `opacity: 3-5%` as CSS background. On dark backgrounds, `mix-blend-mode: screen` at 10% |
| **Components** | ProductInfo.tsx size selector area (subtle luxury accent), checkout order summary sidebar |
| **Export** | WebP only |

## 4.3 Grain / Noise Overlay

| Property | Specification |
|----------|--------------|
| **Asset name** | `overlay-grain.webp` |
| **Source** | Generate from Photoshop: Add Noise (monochromatic, 5%, Gaussian) on 50% gray layer. Reduce contrast to 50%. Blur by 0.3px. Or use a scanned Portra 400 frame at 50% gray |
| **Resolution** | 1024 × 1024 px (CSS repeats naturally) |
| **Format** | WebP Quality 90 (grain quality matters) |
| **Tileability** | The pattern must tile without visible seams — use the Offset filter at 512px both axes and clone the center seam |
| **Blending on page** | Applied via CSS pseudo-element on editorial image wrappers: `mix-blend-mode: overlay; opacity: 15-25%` |
| **CSS implementation** | ```css .editorial-image-wrapper::after { content: ''; position: absolute; inset: 0; background-image: url('/textures/overlay-grain.webp'); background-repeat: repeat; mix-blend-mode: overlay; opacity: 0.2; pointer-events: none; }``` |
| **Components** | Hero image wrapper, editorial image sections, about page hero, collection banners |
| **Export** | WebP only |

---

# 5. SUPPORTING EDITORIAL VISUALS

## 5.1 Editorial Philosophy Image (Homepage)

| Property | Specification |
|----------|--------------|
| **Asset name** | `editorial-philosophy.webp` |
| **Folder** | `public/editorial/` |
| **Aspect ratio** | 4:3 |
| **Resolution** | 2400 × 1800 px |
| **Format** | WebP Quality 85 + JPEG Quality 85 fallback |
| **Used in** | `src/app/page.tsx` — "Built for Motion" editorial section |
| **Usage position** | Left side of 2-column grid, paired with text right side |
| **Photography style** | Cinematic low-angle close-up of a shoe in motion — mid-stride, wet ground, shallow DOF with background motion blur |
| **Lens** | 135mm f/2.0 (full-frame) |
| **Lighting** | Low-key, single hard source from above-left |

### Flux Prompt

```
Cinematic low-angle close-up of a premium leather shoe mid-stride on wet urban asphalt. Shallow depth of field — the shoe is in sharp focus at f/2.0 on 135mm lens, the background dissolves into horizontal motion blur. Low-key dramatic lighting from a single hard source above-left, casting the shoe's shadow diagonally across the wet ground. Wet surface reflects the warm golden light. Desaturated palette with warm cream highlights (#FAF8F5) and deep charcoal shadows (#2A2A2A). The sole edge shows the only saturated element in the frame: deep crimson red (#C1272D). Matte finish with film grain. Nike campaign editorial style. 4:3 cinematic aspect. Gritty urban texture. The frame feels like a freeze-frame from a film — captured motion, not a posed product shot. 8k detail on the leather texture.

NEGATIVE: clean studio background, bright daylight, full product visible, model visible in frame, green or blue tones dominating, HDR, oversharpened edges, synthetic AI smoothness, flat even lighting, product isolated on white, catalog look, commercial advertising style with visible branding, lens flare that hits the product, warm skin tones, multiple subjects, sky visible
```

## 5.2 Editorial Campaign Image (Product Page Bottom)

| Property | Specification |
|----------|--------------|
| **Asset name** | `editorial-campaign.webp` |
| **Folder** | `public/editorial/` |
| **Aspect ratio** | 4:5 |
| **Resolution** | 2400 × 3000 px |
| **Format** | WebP Quality 85 + JPEG fallback |
| **Used in** | `src/app/product/[slug]/page.tsx` — The Campaign section at bottom |
| **Photography style** | Environmental editorial portrait — model wearing featured product in atmospheric urban setting |
| **Lens** | 50mm f/1.4 (full-frame) — environmental, not isolated |
| **Lighting** | Mixed ambient — golden hour window light mixing with cool interior fill |

### Midjourney Prompt

```
editorial fashion environmental portrait of a model standing in a brutalist interior space with large concrete windows, late afternoon warm light streaming in through the window, model in three-quarter profile looking out the window, wearing the featured footwear prominently visible, desaturated warm palette with creamy highlights and deep cool shadows, Acne Studios editorial campaign look, museum-like atmosphere, concrete walls, geometric light patterns on the floor, the shoe's red accent is the only saturated color in frame, matte film finish, subtle grain, 4:5 portrait aspect ratio, fashion magazine editorial quality, Ralph Lauren Purple Label campaign mood, timeless luxury fashion photography, medium format Hasselblad X1D with 50mm f/1.4 equivalent, natural light with subtle fill from concrete wall bounce --ar 4:5 --style raw --s 350 --v 6.1
```

---

# 6. OUTPUT & COMPRESSION TABLE

## Complete Asset Output Specs

| Asset | Folder | Resolution | Ratio | WebP Q | JPEG Q | PNG | Mobile Variant |
|-------|--------|-----------|-------|--------|--------|-----|---------------|
| `hero-primary` | `editorial/` | 2400×3000 | 4:5 | 85 | 85 | No | Yes |
| `hero-primary-mobile` | `editorial/` | 1200×1600 | 3:4 | 85 | 85 | No | N/A |
| `editorial-philosophy` | `editorial/` | 2400×1800 | 4:3 | 85 | 85 | No | No |
| `editorial-campaign` | `editorial/` | 2400×3000 | 4:5 | 85 | 85 | No | No |
| `category-lifestyle` | `editorial/` | 1600×2133 | 3:4 | 85 | 85 | No | No |
| `category-formal` | `editorial/` | 1600×2133 | 3:4 | 85 | 85 | No | No |
| `category-athleisure` | `editorial/` | 1600×2133 | 3:4 | 85 | 85 | No | No |
| `{sku}-primary` | `products/{sku}/` | 1200×1600 | 3:4 | 85 | 85 | No | No |
| `{sku}-hover` | `products/{sku}/` | 1200×1600 | 3:4 | 82 | 82 | No | No |
| `{sku}-front` | `products/{sku}/` | 2400×3200 | 3:4 | 90 | 90 | No | No |
| `{sku}-side` | `products/{sku}/` | 2400×3200 | 3:4 | 90 | 90 | No | No |
| `{sku}-back` | `products/{sku}/` | 2400×3200 | 3:4 | 90 | 90 | No | No |
| `{sku}-sole` | `products/{sku}/` | 2400×3200 | 3:4 | 85 | 85 | No | No |
| `{sku}-detail` | `products/{sku}/` | 2400×3200 | 3:4 | 90 | 90 | No | No |
| `texture-concrete` | `textures/` | 4096×4096 | 1:1 | 80 | — | No | No |
| `texture-leather` | `textures/` | 2048×2048 | 1:1 | 80 | — | No | No |
| `overlay-grain` | `textures/` | 1024×1024 | 1:1 | 90 | — | No | No |

---

# 7. IMPLEMENTATION STRUCTURE

## 7.1 Folder Creation

```
mkdir -p public/editorial
mkdir -p public/products
mkdir -p public/collections
mkdir -p public/about
mkdir -p public/textures
mkdir -p public/logos
mkdir -p public/icons/social
mkdir -p public/icons/payment
mkdir -p public/videos
```

## 7.2 Naming Convention Enforcement

| Rule | Standard |
|------|----------|
| All lowercase | `hero-primary.webp` NOT `Hero-Primary.webp` |
| Hyphens for spaces | `category-lifestyle.webp` NOT `category_lifestyle.webp` |
| View suffix after SKU | `lifestyle-001-primary.webp` NOT `primary-lifestyle-001.webp` |
| Format first | `{name}.webp` with JPEG fallback `{name}.jpg` |
| No version numbers | Use CDN cache-busting via hash in URL, not filenames |
| No spaces | Never |

## 7.3 Image Import Patterns (React/Next.js)

### Hero Image (Page-level, priority)

```tsx
// src/app/page.tsx
import Image from 'next/image'

// Desktop Hero
<Image
  src="/editorial/hero-primary.webp"
  alt="REVUP — Premium footwear for the modern urban lifestyle"
  fill
  priority
  className="object-cover"
  sizes="100vw"
/>

// Mobile Hero (shown below md breakpoint via CSS)
<Image
  src="/editorial/hero-primary-mobile.webp"
  alt="REVUP"
  fill
  priority
  className="object-cover md:hidden"
  sizes="100vw"
/>
```

### Product Card Image

```tsx
// src/components/commerce/ProductCard.tsx
<Image
  src={primaryImage} // e.g. "/products/lifestyle-001/lifestyle-001-primary.webp"
  alt={name}
  fill
  className="object-cover"
  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
/>
```

### Product Gallery Image (with zoom support)

```tsx
// src/components/commerce/ProductGallery.tsx
<Image
  src={images[selectedIndex]} // e.g. "/products/lifestyle-001/lifestyle-001-front.webp"
  alt={`${productName} — Front view`}
  fill
  priority={selectedIndex === 0}
  className={cn('object-cover', isZoomed && 'scale-150')}
  sizes="(max-width: 1024px) 100vw, 50vw"
/>
```

### Texture as CSS Background

```css
/* src/styles/globals.css */
.section-concrete-bg {
  background-image: url('/textures/texture-concrete.webp');
  background-repeat: repeat;
}
```

```css
/* Grain overlay: no file change needed — applied via Tailwind or CSS */
.editorial-grain::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image: url('/textures/overlay-grain.webp');
  background-repeat: repeat;
  mix-blend-mode: overlay;
  opacity: 0.2;
  pointer-events: none;
}
```

## 7.4 next.config.js Image Configuration

```js
// next.config.js
const nextConfig = {
  images: {
    formats: ['image/webp'],
    deviceSizes: [480, 640, 768, 1024, 1280, 1536, 1920, 2560],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 604800, // 7 days
  },
}

module.exports = nextConfig
```

---

# 8. EXECUTION CHECKLIST

## Photography Session Prep

- [ ] Secure location (brutalist architecture) or build studio set
- [ ] Calibrate monitor to 5500K / 120 cd/m² / Gamma 2.2
- [ ] Charge all batteries, format memory cards
- [ ] Set up tethering to Capture One
- [ ] Shoot ColorChecker Passport as first frame each session
- [ ] Set camera to manual (M) — no auto-exposure between shots
- [ ] Set white balance to 5500K Daylight (fixed)
- [ ] Set file format to RAW + JPEG (RAW for master, JPEG for quick reference)
- [ ] Level tripod head, mark position on floor with tape
- [ ] Level product turntable, mark 0° position

## Quality Gates (Before Accepting Any Image)

- [ ] White balance matches the ColorChecker reference (±150K)
- [ ] Product angle matches the reference template (±1°)
- [ ] Exposure midtone reads 45-50 IRE on product center
- [ ] Background reads 95-100 IRE (pure white for primary)
- [ ] No clipped highlights in product detail areas
- [ ] No clipped shadows where material detail is visible
- [ ] Product edges are sharp (confirm at 100% zoom)
- [ ] Lint/dust/spots removed (clone stamp in post)
- [ ] Color profile is sRGB (not Adobe RGB)
- [ ] EXIF data is stripped (remove GPS, camera serial, timestamp)

## Export Pipeline

- [ ] Apply the REVUP_Studio_Product.xmp preset to all product images
- [ ] Apply the REVUP_Editorial.xmp preset to all editorial images
- [ ] Batch-rename using the naming convention
- [ ] Export WebP via Photoshop Save for Web (or ImageOptim CLI)
- [ ] Export JPEG fallback at matching resolution
- [ ] Run all images through ImageOptim (strip metadata, optimize compression)
- [ ] Verify file sizes are within budget
- [ ] Upload to CDN or copy to `public/`
- [ ] Verify aspect ratios in browser at all breakpoints
- [ ] Verify WebP displays correctly in Safari (fallback to JPEG)

---

# 9. RESPONSIVE IMAGE LOADING MAP

| Page Component | Image | Sizes Attribute | Priority | Fallback |
|---------------|-------|----------------|----------|----------|
| Homepage Hero (desktop) | `hero-primary.webp` | `100vw` | `priority` | `.jpg` |
| Homepage Hero (mobile) | `hero-primary-mobile.webp` | `100vw` | `priority` | `.jpg` |
| Homepage Categories | `category-*.webp` | `(max-width: 768px) 100vw, 33vw` | `eager` | `.jpg` |
| Homepage Editorial | `editorial-philosophy.webp` | `(max-width: 1024px) 100vw, 50vw` | `lazy` | `.jpg` |
| Product Card (first row) | `{sku}-primary.webp` | `(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw` | `eager` (first 4) | `.jpg` |
| Product Card (rest) | `{sku}-primary.webp` | `(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw` | `lazy` | `.jpg` |
| Product Card Hover | `{sku}-hover.webp` | Same as primary | `lazy` (preload not needed) | `.jpg` |
| Product Gallery Main | `{sku}-front.webp` | `(max-width: 1024px) 100vw, 50vw` | `priority` | `.jpg` |
| Product Gallery Others | `{sku}-{view}.webp` | Same | `lazy` | `.jpg` |
| Collections Grid | `{slug}-card.webp` | `(max-width: 768px) 100vw, 50vw` | `eager` | `.jpg` |
| Collection Banner | `{slug}-banner.webp` | `100vw` | `priority` | `.jpg` |
| About Hero | `about-hero.webp` | `100vw` | `priority` | `.jpg` |
| About Body | `about-*.webp` | `(max-width: 1024px) 100vw, 50vw` | `lazy` | `.jpg` |

---

# 10. GENERATION ORDER (DO NOT DEVIATE)

```
SESSION 1 — Product Studio
  1. {sku}-primary (all SKUs)
  2. {sku}-front / side / back / sole (all SKUs)  
  3. {sku}-detail (all SKUs)
  4. {sku}-hover (all SKUs)

SESSION 2 — Hero + Campaign (Location or Studio Build)
  5. hero-primary (4:5 desktop master)
  6. hero-primary-mobile (crop from master)
  7. category-lifestyle / formal / athleisure

SESSION 3 — Editorial
  8. editorial-philosophy
  9. editorial-campaign

SESSION 4 — Textures (can be sourced from stock or generated)
  10. texture-concrete (tileable)
  11. texture-leather (tileable)
  12. overlay-grain (generate in Photoshop)

SESSION 5 — About (can be combined with Session 2 if location permits)
  13. about-hero
  14. about-craft
  15. about-sustainability

SESSION 6 — Collections (can be grouped with Session 2 or shot as separate looks)
  16. {slug}-card (per collection)
  17. {slug}-banner (per collection)
```

**Session 1 must be completed first** — it produces the images that unblock the entire product grid, product page, cart, and search. Without Session 1, the site cannot function as an e-commerce store.

Session 2 produces the most visible image (hero) — do immediately after Session 1.

Sessions 4 and 6 can be parallelized (different photographers/teams).

---

This generation pack is the complete executable spec. Each section contains the exact prompts, camera settings, lighting positions, color grades, and output configurations needed to brief a photographer, retoucher, and frontend developer — no interpretation required.
