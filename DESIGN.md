---
name: The Underground Editorial
colors:
  surface: '#f9f9fa'
  surface-dim: '#dadadb'
  surface-bright: '#f9f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f4'
  surface-container: '#eeeeef'
  surface-container-high: '#e8e8e9'
  surface-container-highest: '#e2e2e3'
  on-surface: '#1a1c1d'
  on-surface-variant: '#46464a'
  inverse-surface: '#2f3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#77777b'
  outline-variant: '#c7c6ca'
  surface-tint: '#5f5e5f'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1c1b1c'
  on-primary-container: '#858384'
  inverse-primary: '#c8c6c7'
  secondary: '#bb0012'
  on-secondary: '#ffffff'
  secondary-container: '#e12727'
  on-secondary-container: '#fffbff'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1a1b22'
  on-tertiary-container: '#83838c'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e3'
  primary-fixed-dim: '#c8c6c7'
  on-primary-fixed: '#1c1b1c'
  on-primary-fixed-variant: '#474647'
  secondary-fixed: '#ffdad6'
  secondary-fixed-dim: '#ffb4ab'
  on-secondary-fixed: '#410002'
  on-secondary-fixed-variant: '#93000c'
  tertiary-fixed: '#e3e1ec'
  tertiary-fixed-dim: '#c6c5cf'
  on-tertiary-fixed: '#1a1b22'
  on-tertiary-fixed-variant: '#46464e'
  background: '#f9f9fa'
  on-background: '#1a1c1d'
  surface-variant: '#e2e2e3'
typography:
  headline-xl:
    fontFamily: Space Grotesk
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 60px
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 34px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 26px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Space Mono
    fontSize: 13px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.05em
  label-md:
    fontFamily: Space Mono
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 14px
    letterSpacing: 0.08em
  label-sm:
    fontFamily: Space Mono
    fontSize: 10px
    fontWeight: '400'
    lineHeight: 12px
    letterSpacing: 0.1em
spacing:
  gutter: 1.5rem
  margin: 2rem
  space-xs: 0.25rem
  space-sm: 0.75rem
  space-md: 1.5rem
  space-lg: 3rem
  space-xl: 6rem
---

## Brand & Style

This design system channels an uncompromising, high-end editorial automotive aesthetic. The persona is dual-layered: a pristine, museum-grade architectural catalog on the surface, concealing a raw, nocturnal street-racing underground pulse beneath. The target audience comprises automotive purists, collectors, and high-performance tuners who demand both uncompromising precision and unapologetic mechanical obsession. 

The visual style blends **Minimalism** with stark **High-Contrast/Bold** accents. It relies on heavy whitespace, immaculate grid alignment, and ultra-refined typography, subverted by sudden, visceral flashes of high-octane red and pitch-black void spaces. The UI must evoke the emotional response of flipping through a heavy, imported Japanese car culture monograph while standing in a dimly lit, professional dyno tuning bay at 3:00 AM.

## Colors

The color palette is strictly disciplined. The canvas is a crisp, sterile white and pale neutral gray (`#F4F4F5`), providing the high-end catalog facade. Primary text and structural elements use a deep dark charcoal (`#0F0F10`) that commands high legibility and gravitas. 

The secondary color is a searing, high-voltage racing red (`#E52B2A`), used exclusively to draw the eye to telemetry spikes, critical callouts, and performance stats. Tertiary grays (`#71717A`) manage metadata, secondary labels, and inactive states. Color is deployed with surgical restraint—never decorative, always signaling function, tachometer alerts, or structural hierarchy.

## Typography

Typography fuses architectural editorial layouts with precision telemetry data. **Space Grotesk** anchors all headlines with a technical, forward-looking geometric stance. **Inter** serves as the neutral, highly legible workhorse for long-form magazine journalism and catalog specifications. **Space Mono** handles all labels, part numbers, RPM limits, and metadata, providing a utilitarian, tachometer-inspired aesthetic.

Large display type should be tracked tightly to mimic high-end Swiss print layout design. Ensure that all technical data points (boost pressures, part serial numbers, dyno figures) utilize tabular numerals to maintain rigid vertical alignment across parts tables.

## Layout & Spacing

The layout employs a strict **12-column fluid grid** system engineered for editorial spreads and dense technical data catalogs. Spacing is generous and unapologetic, using vast fields of negative space to elevate the editorial photography and product isolation shots. 

- **Breakpoints:** Mobile (< 768px), Tablet (768px - 1200px), Desktop (> 1200px).
- **Mobile Adaptations:** Margins collapse to `1rem`, gutters tighten to `0.75rem`, and multi-column catalog specs stack into single-column vertical telemetry lists. 
- **Reflow Rules:** Editorial text blocks never exceed 75 characters per line to maintain magazine-grade readability.

## Elevation & Depth

Depth is conveyed through **low-contrast outlines** and stark tonal layering rather than conventional drop shadows. The aesthetic relies on crisp, hairline borders (`1px solid #E4E4E7`) and flat neutral containers (`#F4F4F5`) that create a clean, architectural blueprint feel. 

When the nocturnal underground persona breaks through (e.g., active telemetry overlays, night-mode view toggles, or high-performance cart drawers), surfaces invert to absolute void black (`#0F0F10`) with glowing red accent lines and ghost-border glass panels, signaling a shift from public catalog view to restricted trackside data.

## Shapes

The shape language is strictly **Sharp (`0`)**. All UI elements, containers, image frames, and input fields feature hard `0px` corners. This industrial, zero-radius approach references precision CNC machining, carbon fiber chassis bulkheads, and Swiss graphic design minimalism. Softness or rounded pill badges are strictly forbidden; every boundary is a calculated, laser-cut edge.

## Components

### Buttons
Primary action buttons are solid dark charcoal (`#0F0F10`) with sharp corners, tracking-wide uppercase monospaced labels, and zero border radius. On hover, they invert to the searing racing red (`#E52B2A`) with stark white text. Secondary buttons utilize ghost outlines with a 1px solid charcoal border, filling with neutral gray on interaction.

### Chips & Tags
Used for part categories (e.g., `TURBOCHARGER`, `SUSPension`, `FORGED`), chips are styled as flat, unrounded micro-containers in neutral gray with mono labels. Active states flip the chip to solid red with white text to indicate telemetry selection.

### Lists & Tables
Catalog specifications and magazine index lists rely on rigid horizontal grid rules (`1px` dividers in light gray). Alternating row shading is avoided in favor of ample whitespace and strict typographic weight contrast between part names and serial codes.

### Checkboxes & Radio Buttons
Built as sharp-edged squares (`0px` radius). Unchecked states are clean outlined boxes; checked states fill completely with the solid racing red, embedding a stark white minimal check glyph or center point.

### Input Fields
Search bars and checkout forms feature a stark 1px solid border, zero border radius, and generous internal padding. Focus states instantly swap the neutral border for a high-contrast charcoal or racing red outline, accompanied by a monospace tracking cursor.

### Cards
Editorial and product cards utilize a stark border frame with zero corner rounding. High-contrast imagery sits flush to the top edge, while typography and pricing specs occupy a neutral background container below, punctuated by a mono-styled SKU identifier.