---
name: SS Barokah Digital Print & Stationery
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#3e4947'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#6e7977'
  outline-variant: '#bdc9c6'
  surface-tint: '#006a63'
  primary: '#005c55'
  on-primary: '#ffffff'
  primary-container: '#0f766e'
  on-primary-container: '#a3faef'
  inverse-primary: '#80d5cb'
  secondary: '#006c49'
  on-secondary: '#ffffff'
  secondary-container: '#6cf8bb'
  on-secondary-container: '#00714d'
  tertiary: '#7f4025'
  on-tertiary: '#ffffff'
  tertiary-container: '#9c573a'
  on-tertiary-container: '#ffe5db'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#9cf2e8'
  primary-fixed-dim: '#80d5cb'
  on-primary-fixed: '#00201d'
  on-primary-fixed-variant: '#00504a'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#ffdbce'
  tertiary-fixed-dim: '#ffb598'
  on-tertiary-fixed: '#370e00'
  on-tertiary-fixed-variant: '#72361b'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 64px
    fontWeight: '700'
    lineHeight: 72px
    letterSpacing: -0.04em
  display-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  container-max: 1280px
  gutter: 24px
  section-padding-desktop: 120px
  section-padding-mobile: 64px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style
The design system for this brand bridges the gap between traditional utility services and a modern startup aesthetic. It targets a professional demographic that values precision, speed, and a premium experience. The personality is defined by reliability and high-end execution, ensuring that even a simple photocopy service feels like a curated professional interaction.

The style is **Corporate / Modern** with a strong emphasis on **Minimalism** and **Linear-inspired technical elegance**. It utilizes generous white space to evoke the "Stripe" aesthetic, ensuring that dense service lists or product inventories feel breathable and high-value. The interface should feel "expensive" through its restraint—relying on perfect alignment, subtle micro-interactions, and premium typography rather than heavy decorative elements.

## Colors
The palette is anchored by a deep Teal/Emerald primary, chosen to project trust and institutional stability. 

- **Primary (#0F766E):** Used for main actions, active navigation states, and branding elements.
- **Secondary (#10B981):** A vibrant green used for success states and highlighting the "freshness" aspect of the AICE ice cream products.
- **Accent (#F59E0B):** An Amber/Gold reserved for promotional call-outs, special offers, or premium memberships.
- **Background (#F8FAFC):** A cool gray base that provides a crisp, sterile canvas for content, maintaining the clean "Stripe" look.
- **Text (#0F172A):** Deep Slate for maximum legibility and high contrast, ensuring professional readability.

## Typography
While the original request suggested Satoshi, we utilize **Plus Jakarta Sans** across all levels to maintain a cohesive, soft, yet professional geometric rhythm that feels approachable for a neighborhood shop while retaining technical precision.

- **Headings:** Use tight letter-spacing and bold weights for "Apple-style" hero sections. Display sizes should be used sparingly for maximum impact.
- **Body Text:** Standardized on a 16px base for comfort. Line heights are kept generous (1.5x+) to ensure readability in product descriptions.
- **Labels:** Used for price tags, service categories (e.g., "Digital Print"), and metadata. Small labels use uppercase with slight tracking for a refined "Linear" feel.

## Layout & Spacing
This design system utilizes a **12-column fluid grid** for desktop and a **single-column layout** for mobile, adhering to a strict 4px/8px baseline rhythm.

- **Hero Sections:** Full-width (edge-to-edge) with centered or left-aligned content, inspired by Apple’s landing pages.
- **Service Cards:** Placed in a 3-column grid on desktop, transitioning to a vertical stack on mobile.
- **Product Grids (ATK & Ice Cream):** A 4-column grid (Airbnb-style) that allows for clear price visibility and high-quality product imagery.
- **Margins:** Large exterior margins (min 24px) are maintained to preserve the premium, spacious feeling.

## Elevation & Depth
The design avoids heavy drop shadows in favor of **Tonal Layers** and **Subtle Outlines**, mimicking the Linear design style.

- **Resting State:** Cards and containers use a subtle 1px border (#E2E8F0) with no shadow.
- **Interactive State (Hover):** Upon hover, elements transition to an elevation using a soft, multi-layered ambient shadow (e.g., `0 10px 15px -3px rgba(0,0,0,0.05)`) and a scale-up of 1.02x.
- **Backgrounds:** Use subtle gradients (White to Cool Gray) to create a sense of depth without clutter. High-quality imagery should sit "on top" of the background with crisp edges.

## Shapes
The shape language is consistently **Rounded**, providing a friendly and modern feel that balances the technical nature of printing services.

- **Small Components (Checkboxes, Tags):** 0.5rem (8px) radius.
- **Medium Components (Buttons, Inputs, Cards):** 1rem (16px) radius.
- **Large Components (Hero Overlays, Modals):** 1.5rem (24px) radius.
- **Images:** All product and service photography must carry the `rounded-xl` (1.5rem) radius to fit the modern card aesthetic.

## Components

### Buttons
- **Primary:** Solid `#0F766E` with white text. High-contrast, 16px padding (X) and 12px padding (Y).
- **Secondary:** Transparent with a `#0F766E` border. Focus on a "Ghost" style for less critical actions.
- **Hover:** Smooth background color transition and a 2px lift via transform.

### Service Cards
Inspired by Linear. These feature a subtle 1px border, 32px internal padding, and a high-resolution icon or image at the top. The background is white, and the border darkens slightly on hover.

### Product Grid (ATK & Ice Cream)
Inspired by Airbnb. Each product consists of a 1:1 aspect ratio image, followed by a bold title, a neutral subtext for availability, and the price in a medium-weight primary color.

### Input Fields
Minimalist design with a 1px border. On focus, the border transitions to Primary Teal with a subtle outer glow (3px spread).

### Motion (Framer-inspired)
- **Entrance:** Use staggered `y: 20 -> 0` fades for service cards on page load.
- **Transitions:** All hover states must use a `bezier(0.4, 0, 0.2, 1)` timing function over 200ms.
- **Scrolling:** Implement "smooth scroll" for navigation anchors.