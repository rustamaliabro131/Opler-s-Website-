---
name: Rose & Cream Aesthetic
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0eded'
  surface-container-high: '#eae7e7'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#574143'
  inverse-surface: '#313030'
  inverse-on-surface: '#f3f0ef'
  outline: '#8b7173'
  outline-variant: '#debfc1'
  surface-tint: '#ab2f4a'
  primary: '#a82d47'
  on-primary: '#ffffff'
  primary-container: '#c9465e'
  on-primary-container: '#fffbff'
  inverse-primary: '#ffb2ba'
  secondary: '#655c5e'
  on-secondary: '#ffffff'
  secondary-container: '#eddfe1'
  on-secondary-container: '#6c6264'
  tertiary: '#6e5659'
  on-tertiary: '#ffffff'
  tertiary-container: '#886e71'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffd9dc'
  primary-fixed-dim: '#ffb2ba'
  on-primary-fixed: '#400011'
  on-primary-fixed-variant: '#8b1433'
  secondary-fixed: '#eddfe1'
  secondary-fixed-dim: '#d0c3c5'
  on-secondary-fixed: '#201a1b'
  on-secondary-fixed-variant: '#4d4546'
  tertiary-fixed: '#fbdbde'
  tertiary-fixed-dim: '#debfc2'
  on-tertiary-fixed: '#281719'
  on-tertiary-fixed-variant: '#574144'
  background: '#fcf9f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 64px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  margin-mobile: 1rem
  margin-desktop: 5rem
  gutter: 1.5rem
  section-gap: 4rem
  container-max-width: 1280px
---

## Brand & Style

The design system is centered around a "Premium Refreshment" narrative, blending the vibrancy of floral rose notes with the smooth, comforting texture of dairy. The personality is approachable yet sophisticated—targeting a modern consumer who values both health and indulgence. 

The visual style is **Modern Minimalism with Tactile accents**. It leverages heavy whitespace to simulate a "clean" dairy environment, while using high-quality imagery of fluid splashes and condensation to evoke an appetizing, refreshing response. The UI should feel airy and light, avoiding heavy dark containers in favor of soft, layered surfaces.

## Colors

The palette is derived directly from the Rose Milk visual identity. 
- **Primary (Rose Pink):** A vibrant, energetic pink used for calls-to-action and key brand moments.
- **Secondary (Creamy White):** A warm, off-white background color that prevents the UI from feeling "clinical" and reinforces the milk product's richness.
- **Tertiary (Soft Petal):** Used for subtle backgrounds, hover states, and tonal layering.
- **Neutrals:** Deep charcoal for typography to ensure high legibility without the harshness of pure black, and soft grays for borders.

## Typography

This design system uses **Plus Jakarta Sans** for headlines to provide a friendly, optimistic, and slightly geometric appearance that mirrors the curvature of the product packaging. **Inter** is used for body text and labels to maintain a professional and highly legible utilitarian foundation.

Scale titles dramatically to create a sense of premium "editorial" layout. Headlines should use tighter letter spacing to feel more cohesive and impactful.

## Layout & Spacing

The layout follows a **Fluid Grid** model with generous margins to evoke a sense of luxury and "breathing room." 
- **Desktop:** A 12-column grid with 80px (5rem) margins.
- **Mobile:** A 4-column grid with 16px (1rem) margins.

Spacing should favor "generosity"—elements are allowed to sit wide apart to emphasize the refreshing and light nature of the brand. Vertical rhythm is established using 8px increments, with larger gaps (64px+) between distinct content sections.

## Elevation & Depth

To mimic the softness of milk and the delicacy of rose petals, the design system utilizes **Ambient Shadows** and **Tonal Layers**. 

1.  **Surfaces:** Use the Secondary (Cream) color as the base "Floor." Elevated cards use pure white (#FFFFFF).
2.  **Shadows:** Avoid pure black shadows. Use a "Rose-tinted" shadow (Primary color at 5-8% opacity) with a large blur radius (20px+) and a slight vertical offset to create a soft, floating effect.
3.  **Depth Hierarchy:** 
    - Level 0: Background (Cream).
    - Level 1: Content Cards (White with soft pink-tinted shadow).
    - Level 2: Interactive elements like buttons (Primary color with slight glow).

## Shapes

The shape language is consistently **Rounded**, reflecting the organic curves of the liquid splashes and the bottle's silhouette. 

- **Cards and Containers:** Use 1rem (16px) corners to feel modern and friendly.
- **Interactive Elements:** Buttons and tags should utilize "Pill" shapes (maximum rounding) to reinforce the "soft" and "smooth" product characteristics.
- **Icons:** Use rounded caps and joins to match the typography and container language.

## Components

### Buttons
Primary buttons are pill-shaped with the vibrant Rose Pink background and white text. Secondary buttons use a Rose Pink border with a subtle Cream fill. All buttons should have a slight "lift" (shadow increase) on hover.

### Cards
Cards are pure white with a 16px corner radius. They should feature generous internal padding (min 24px) and use the soft pink-tinted shadow defined in the Elevation section. Images within cards should have a subtle zoom effect on hover.

### Inputs & Fields
Text fields use a soft cream background with a 1px border that turns Rose Pink on focus. Labels are placed above the field in a bold `label-md` style.

### Refreshment Indicators
A custom component for this design system: use "Glassmorphic" tags (semi-transparent white with backdrop blur) to highlight product benefits (e.g., "High Calcium," "Refreshing") when overlaying images of the product.

### List Items
Lists should feature generous vertical padding and be separated by very light pink horizontal dividers rather than harsh gray lines.