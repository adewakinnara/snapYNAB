---
name: Fintech Precision
colors:
  surface: '#101128'
  surface-dim: '#101128'
  surface-bright: '#363750'
  surface-container-lowest: '#0b0c23'
  surface-container-low: '#181931'
  surface-container: '#1c1d35'
  surface-container-high: '#272840'
  surface-container-highest: '#32334b'
  on-surface: '#e1e0ff'
  on-surface-variant: '#bdcab9'
  inverse-surface: '#e1e0ff'
  inverse-on-surface: '#2d2e47'
  outline: '#889485'
  outline-variant: '#3e4a3d'
  surface-tint: '#6ade7b'
  primary: '#6ade7b'
  on-primary: '#003911'
  primary-container: '#36ad51'
  on-primary-container: '#003911'
  inverse-primary: '#006e29'
  secondary: '#bec2ff'
  on-secondary: '#000ba6'
  secondary-container: '#242fc1'
  on-secondary-container: '#a8afff'
  tertiary: '#f7be30'
  on-tertiary: '#402d00'
  tertiary-container: '#c19000'
  on-tertiary-container: '#3f2d00'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#86fb94'
  primary-fixed-dim: '#6ade7b'
  on-primary-fixed: '#002107'
  on-primary-fixed-variant: '#00531d'
  secondary-fixed: '#e0e0ff'
  secondary-fixed-dim: '#bec2ff'
  on-secondary-fixed: '#00046a'
  on-secondary-fixed-variant: '#242fc1'
  tertiary-fixed: '#ffdf9f'
  tertiary-fixed-dim: '#f7be30'
  on-tertiary-fixed: '#261a00'
  on-tertiary-fixed-variant: '#5c4300'
  background: '#101128'
  on-background: '#e1e0ff'
  surface-variant: '#32334b'
typography:
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  data-mono:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  sidebar-width: 260px
  row-height: 40px
---

## Brand & Style
The design system is engineered for high-density information management, specifically targeting personal finance and data-heavy SaaS applications. The brand personality is authoritative, reliable, and meticulously organized. It evokes a sense of control and clarity through a "Modern Corporate" aesthetic that prioritizes utility over decoration.

The visual narrative relies on a dark-themed foundation to reduce eye strain during prolonged data entry. It utilizes high-contrast accents to signal financial health and required actions, creating an environment that feels both professional and empowering.

## Colors
This design system utilizes a sophisticated dark palette designed for depth and hierarchy.
- **Primary Green (#36AD51):** Reserved for positive balances, primary action buttons, and success states. It represents growth and stability.
- **Deep Navy (#111229):** The foundational canvas. All secondary surfaces and headers derive from this hue, ensuring a cohesive dark-mode experience.
- **Action Blue (#4A56E2):** Used for secondary interactions like "View" buttons or text links.
- **Warning Yellow (#D39E00):** Used specifically for attention-required states, such as uncategorized transactions.
- **Semantic Red (#E05666):** Indicates negative outflows, overspending, or critical errors.

## Typography
We use **Hanken Grotesk** across the entire system for its exceptional legibility in dense tabular layouts and its modern, sharp character. 

- **Numerical Data:** While not a true monospace, Hanken Grotesk is used with tabular figures (lining numerals) to ensure that currency columns align perfectly.
- **Hierarchy:** Weight is used aggressively to differentiate between "Cleared" and "Uncleared" states. Labels use uppercase styling with slight tracking to provide clear section signifiers within tight spaces.

## Layout & Spacing
The layout follows a **Fixed-Sidebar / Fluid-Content** model. The sidebar remains fixed at 260px to provide a persistent navigation anchor, while the main data grid expands to occupy the remaining viewport.

A rigorous 4px baseline grid is used to maintain "High-Density" information architecture. Vertical spacing in lists and tables is condensed to 40px per row to maximize the number of visible transactions without sacrificing legibility. Margins are kept tight (16px - 24px) to ensure the interface feels efficient and tool-like.

## Elevation & Depth
Depth is achieved through **Tonal Layering** rather than shadows. 
- **Level 0 (Base):** The darkest navy (#0C0D1D) is used for global navigation and sidebars.
- **Level 1 (Surface):** The main workspace (#111229) sits slightly "above" the sidebar.
- **Level 2 (Active/Hover):** Interactive rows or active menu items use a lighter tint (#1A1B35) to signify focus.
- **Inlays:** Input fields and search bars are recessed using a slightly darker, border-defined background to create a "punched-in" tactile feel.

## Shapes
The design system uses a **Soft (0.25rem)** rounding strategy. This provides a subtle modern touch that softens the "grid-heavy" nature of financial data without making the professional tool feel overly casual or "bubbly." Larger components like modal containers or action buttons may scale up to 0.5rem, but the majority of the UI remains crisp.

## Components
- **Buttons:** Primary buttons are solid green (#36AD51) with white text. Ghost buttons are used for utility actions (Undo, Redo) with secondary text colors to maintain hierarchy.
- **Data Tables:** Alternating row stripes (Zebra striping) are essential. Columns for currency should be right-aligned for balance comparison.
- **Status Chips:** Small, pill-shaped indicators. For example, "Needs a category" uses a yellow background with dark text to act as a high-contrast visual "speed bump."
- **Inputs:** Search inputs feature a subtle 1px border (#2A2B45) and an inset icon to save horizontal space.
- **Sidebar Nav:** Uses high-contrast icons (white) and bold typography for the active state, with a subtle left-aligned vertical "indicator" bar in primary green.