---
name: Celestial Protocol
colors:
  surface: '#10131a'
  surface-dim: '#10131a'
  surface-bright: '#363940'
  surface-container-lowest: '#0b0e14'
  surface-container-low: '#191c22'
  surface-container: '#1d2026'
  surface-container-high: '#272a31'
  surface-container-highest: '#32353c'
  on-surface: '#e1e2eb'
  on-surface-variant: '#d0c5af'
  inverse-surface: '#e1e2eb'
  inverse-on-surface: '#2e3037'
  outline: '#99907c'
  outline-variant: '#4d4635'
  surface-tint: '#e9c349'
  primary: '#f2ca50'
  on-primary: '#3c2f00'
  primary-container: '#d4af37'
  on-primary-container: '#554300'
  inverse-primary: '#735c00'
  secondary: '#c6c6c6'
  on-secondary: '#2f3131'
  secondary-container: '#484949'
  on-secondary-container: '#b8b8b8'
  tertiary: '#e3c2ff'
  on-tertiary: '#4a0080'
  tertiary-container: '#d09eff'
  on-tertiary-container: '#602397'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffe088'
  primary-fixed-dim: '#e9c349'
  on-primary-fixed: '#241a00'
  on-primary-fixed-variant: '#574500'
  secondary-fixed: '#e3e2e2'
  secondary-fixed-dim: '#c6c6c6'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#464747'
  tertiary-fixed: '#f0dbff'
  tertiary-fixed-dim: '#ddb7ff'
  on-tertiary-fixed: '#2c0050'
  on-tertiary-fixed-variant: '#622599'
  background: '#10131a'
  on-background: '#e1e2eb'
  surface-variant: '#32353c'
typography:
  headline-xl:
    fontFamily: Space Grotesk
    fontSize: 4rem
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 2.5rem
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 1.5rem
    fontWeight: '500'
    lineHeight: '1.3'
    letterSpacing: 0.1em
  body-lg:
    fontFamily: Inter
    fontSize: 1.125rem
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 1rem
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Space Grotesk
    fontSize: 0.75rem
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.2em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  xs: 0.5rem
  sm: 1rem
  md: 1.5rem
  lg: 2.5rem
  xl: 4rem
  gutter: 1.5rem
  margin-safe: 3rem
---

## Brand & Style

The design system embodies the authoritative and majestic presence of an intergalactic federation. It bridges the gap between ancient, cosmic wisdom and hyper-advanced technology. The visual language is designed to evoke a sense of unity, vastness, and structural permanence.

The primary design style is a refined **Glassmorphism**, characterized by deep translucent layers that simulate holographic interfaces projected against the void of space. This is augmented by high-contrast metallic accents and glowing atmospheric effects. Every interface element should feel like a piece of high-precision instrumentation found on a flagship bridge—functional, sophisticated, and imposing.

## Colors

The palette is anchored in the deep expanse of the cosmos. The background is a solid, near-black blue that provides the necessary depth for glowing elements to resonate.

- **Primary (Cosmic Gold):** Reserved for high-importance actions, royal signatures, and authoritative status indicators. It represents the "Ancient" aspect of the federation.
- **Secondary (Ethereal Silver):** Used for structural lines, technical data, and secondary UI borders. It represents the "Advanced" engineering of the system.
- **Tertiary (Nebula Purple):** Utilized for atmospheric accents, data visualizations, and highlighting "unknown" or "ethereal" variables.
- **Neutral (Deep Space Blue):** The foundation of all surfaces, providing a cohesive dark mode environment that minimizes eye strain during long-range navigation.

## Typography

This design system utilizes a dual-font strategy to balance technical sophistication with bureaucratic clarity. 

**Headings** utilize a high-tech, geometric sans-serif with wide apertures and sharp terminals. For maximum impact, use increased letter-spacing on sub-headlines to mimic interstellar coordinates and official federation decrees.

**Body text** relies on a highly legible, utilitarian sans-serif. It is optimized for reading long-form galactic charters and technical specifications. Use silver-tinted whites for body text to reduce contrast harshness against the deep blue background.

## Layout & Spacing

The layout philosophy follows a **Fixed Grid** model to simulate the controlled environment of a command console. All content is housed within a 12-column system with generous outer margins (Safe Areas) to ensure the UI feels like a floating projection rather than an edge-to-edge web page.

The spacing rhythm is mathematical and rigid, based on a 4px baseline. Use large vertical gaps between sections to create a sense of "Space" and importance. Elements should feel intentionally placed, with specific attention paid to symmetry and balance.

## Elevation & Depth

Depth is not conveyed through shadows, but through **Tonal Layers** and **Backdrop Blurs**.

- **Level 1 (The Void):** The base background (#0B0E14).
- **Level 2 (The Shroud):** Semi-transparent surfaces (10-20% opacity) with a high-intensity backdrop blur (20px - 40px). This creates the "Glassmorphism" effect.
- **Level 3 (The Projection):** Floating elements and tooltips with glowing silver or gold borders (1px width).
- **Interactive State:** When an element is active, apply an outer glow (box-shadow) using the primary gold or tertiary purple color to simulate a holographic pulse.

## Shapes

The shape language is "Soft" yet disciplined. While the overall feel is high-tech, slight rounding (4px to 12px) prevents the UI from feeling aggressive or hostile. 

Use **angular clippings** on the corners of cards or containers to suggest specialized military-grade hardware. Rectilinear shapes should dominate, with circular elements reserved strictly for avatars of alien species or planetary orbs.

## Components

- **Buttons:** Primary buttons feature a solid gold background with black text. Secondary buttons are "ghost" style with a silver border and a subtle internal glow on hover.
- **Cards:** Use semi-transparent backgrounds with a 1px silver border. Header areas of cards should feature a faint purple-to-blue gradient to represent nebula clouds.
- **Inputs:** Fields are bottom-bordered only, mimicking a terminal input line. The cursor should be a pulsing gold block.
- **Chips/Badges:** Small, pill-shaped elements with high-letter-spacing labels. Use purple for "Science," gold for "Command," and silver for "Engineering."
- **Data Visualizations:** Use thin, glowing lines and holographic dots. Avoid solid fills; favor strokes and gradients that suggest light and energy.
- **Imagery:** All photography of alien species or celestial bodies must feature high-contrast lighting and a consistent "film grain" overlay to maintain the cinematic quality of the system.