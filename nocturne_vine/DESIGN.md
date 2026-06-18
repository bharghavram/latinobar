---
name: Nocturne & Vine
colors:
  surface: '#0a1328'
  surface-dim: '#0a1328'
  surface-bright: '#31394f'
  surface-container-lowest: '#050d22'
  surface-container-low: '#131b30'
  surface-container: '#171f34'
  surface-container-high: '#21293f'
  surface-container-highest: '#2c344b'
  on-surface: '#dae2ff'
  on-surface-variant: '#c2c7ca'
  inverse-surface: '#dae2ff'
  inverse-on-surface: '#283046'
  outline: '#8c9295'
  outline-variant: '#42484a'
  surface-tint: '#aecbd8'
  primary: '#aecbd8'
  on-primary: '#17343e'
  primary-container: '#88a5b1'
  on-primary-container: '#1e3b45'
  inverse-primary: '#46626d'
  secondary: '#e9c349'
  on-secondary: '#3c2f00'
  secondary-container: '#af8d11'
  on-secondary-container: '#342800'
  tertiary: '#e9bea1'
  on-tertiary: '#452a16'
  tertiary-container: '#c0987d'
  on-tertiary-container: '#4c311c'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#c9e7f4'
  primary-fixed-dim: '#aecbd8'
  on-primary-fixed: '#001f28'
  on-primary-fixed-variant: '#2f4b55'
  secondary-fixed: '#ffe088'
  secondary-fixed-dim: '#e9c349'
  on-secondary-fixed: '#241a00'
  on-secondary-fixed-variant: '#574500'
  tertiary-fixed: '#ffdcc5'
  tertiary-fixed-dim: '#e9bea1'
  on-tertiary-fixed: '#2d1604'
  on-tertiary-fixed-variant: '#5e402a'
  background: '#0a1328'
  on-background: '#dae2ff'
  surface-variant: '#2c344b'
  deep-slate: '#1A1F2B'
  soft-ivory: '#F8F8F8'
  terracotta-accent: '#A35C44'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '700'
    lineHeight: 72px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
  body-lg:
    fontFamily: Montserrat
    fontSize: 18px
    fontWeight: '300'
    lineHeight: 28px
  body-md:
    fontFamily: Montserrat
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: Montserrat
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.15em
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  section-gap: 120px
---

## Brand & Style

The brand personality is sophisticated, atmospheric, and culturally rich, blending the precision of a high-end European wine bar with the warmth and rhythm of Latin-inspired hospitality. It evokes a sense of "slow luxury"—where time slows down, and the environment encourages deep conversation and sensory appreciation.

The design system adopts a **Minimalist-Lux** style. It prioritizes heavy whitespace (or rather, "dark-space"), intentional typography, and a cinematic approach to layout. Every element is curated to feel bespoke and deliberate, avoiding clutter in favor of high-impact visual storytelling and tactile elegance.

## Colors

The palette is anchored by a moody, deep slate foundation (`#353D54` and `#1A1F2B`), creating a nocturnal atmosphere that allows photography and metallic accents to shine. 

- **Primary:** A muted, sophisticated blue-grey used for subtle highlights and secondary text elements.
- **Secondary:** A metallic gold/brass tone that provides a "candlelit" warmth against the dark backgrounds.
- **Accent:** A muted terracotta is introduced to bridge the Latin-inspired warmth with the cool, modern base.
- **Backgrounds:** Use the darkest tones for page foundations, reserving the soft ivory only for high-contrast text or specific "day-mode" menu sections.

## Typography

The typography strategy relies on the tension between the classic, editorial elegance of **Playfair Display** and the clean, architectural modernity of **Montserrat**. 

Headlines should be treated as design elements; use generous line heights and occasionally italicize key words in Playfair Display to emphasize the Latin flair. Body text is kept light and airy using Montserrat with increased tracking for improved legibility against dark backgrounds. Labels and navigation should always use the uppercase "label-caps" style to maintain a disciplined, high-end feel.

## Layout & Spacing

This design system uses a **fixed-center grid** for desktop to maintain an editorial, magazine-like feel, and a fluid 4-column grid for mobile. 

The spacing rhythm is "loose." Sections are separated by significant vertical gaps (`120px+`) to create a sense of prestige and allow high-quality food and interior photography to breathe. Content blocks should be asymmetrical—for example, a headline might be offset to the left while an image sits to the right, mimicking the organic yet curated feel of a luxury menu.

## Elevation & Depth

Depth is achieved through **tonal layering** and **glassmorphism** rather than traditional shadows. 

- **Surfaces:** Use slightly lighter shades of the neutral slate to indicate interactive areas or floating panels. 
- **Backdrop Blur:** For navigation bars and modal overlays, use a high-density background blur (20px+) with a low-opacity tint of the primary color. This mimics the appearance of frosted glass or a dimly lit wine bottle.
- **Outlines:** Use thin (1px), low-contrast borders in the primary or secondary color to define edges without breaking the dark, immersive flow.

## Shapes

The design system utilizes **Sharp (0)** roundedness. All containers, buttons, and image frames feature crisp 90-degree angles. This geometric rigidity reinforces the modern, architectural nature of the brand. Exceptions are made only for specific decorative elements (like circular "stamp" badges for vintage wines) to provide a singular point of visual interest against the linear grid.

## Components

- **Buttons:** Primary buttons are ghost-style with a 1px gold border and "label-caps" typography. Hover states involve a subtle gold fill with dark slate text.
- **Input Fields:** Minimalist under-lines rather than boxes. The label sits above in the "label-caps" style.
- **Cards:** For menu items or wine listings, use a "no-border" card style. Images should have a subtle zoom-in effect on hover. Price points are styled in Playfair Display italics.
- **Navigation:** A centered, minimalist top bar. On scroll, it transitions into a glassmorphic background.
- **Reservation Widget:** A persistent, discreet floating action button in the secondary gold color, placed in the bottom right, using a simple calendar icon.
- **Lists:** Menu lists use generous padding between items with a very faint horizontal divider that doesn't reach the container edges.