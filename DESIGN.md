# Hooked on Cakes: Design Direction

## Concept

**The Cake Atelier.** Hooked on Cakes is a couture patisserie, not a cupcake shop. Every cake is commissioned like a garment: size, flavour, finish, and inscription are chosen, then the studio makes it by hand. The site should read like a fashion lookbook that happens to sell cake.

**One sentence:** A couture patisserie where every cake is commissioned, layered, and finished like a piece from an atelier.

## Audience and register

- Celebration buyers in Mumbai, ordering for birthdays, weddings, and brand moments.
- Register: warm, precise, quietly luxurious. Editorial, not corporate.
- The site should feel like paper, cocoa, and hand-finished detail, not a generic Shopify theme.

## Dials

- **ENERGY 2:** confident, not loud.
- **RHYTHM 3:** asymmetric editorial layouts, varied section composition.
- **MOTION 2:** purposeful entrances, image reveals, configurator transitions. No scroll-gated content.

## Palette

| Token | Hex | Role |
|---|---|---|
| `paper` | `#F4EEE4` | Page ground, warm ivory |
| `paper-deep` | `#E9DFD0` | Section bands, cards |
| `ink` | `#1A120B` | Primary text, dark panels |
| `cocoa` | `#3B2416` | Secondary dark, cake imagery |
| `honey` | `#C28A4A` | Primary accent, price and small marks |
| `pistachio` | `#70805B` | Secondary accent, quiet contrast |
| `berry` | `#8F3D4A` | Editorial highlight, focus ring |
| `line` | `rgba(26,18,11,0.14)` | Rules and borders |
| `muted` | `rgba(26,18,11,0.62)` | Body copy |

No gold gradients, no glassmorphism, no colored glows.

## Typography

- **Display:** Bodoni Moda. High-contrast couture serif, used large and sparingly.
- **Body:** Manrope. Clear, modern, quiet.
- **Labels and data:** IBM Plex Mono. Prices, edition numbers, captions, small metadata.
- Fluid scale using `clamp()`.
- Headlines use `text-wrap: balance`; body copy uses `text-wrap: pretty`.
- Avoid Playfair Display and Inter. They are the default luxury pairing.

## Layout

- 12-column editorial grid, max width 1440px.
- Asymmetric image and text splits. No centered hero with two CTAs and a screenshot.
- Big margins, thin rules, small mono captions.
- Images are rectangular and full-bleed within their column. No excessive pill radii or floating glass cards.

## Signature moment

**The Atelier configurator.** The visitor chooses size, flavour, finish, and inscription. A custom cake illustration updates in place, with the price and serving count. The finished request opens a real email draft with the configuration. This is the one memorable interaction; everything else stays quieter.

## Motion

- Entrance: short fades and small translations, `cubic-bezier(0.22, 1, 0.36, 1)`.
- Image reveals: `clip-path` inset, 500-700ms.
- Configurator: colour and height transitions, 200-350ms.
- Hover states: subtle image scale, underline movement.
- `prefers-reduced-motion: reduce` removes movement and keeps content visible.
- Content is never hidden waiting for a scroll trigger.

## Content rules

- Real catalog data and real cake photography only.
- No "award-winning" unless the studio can prove it.
- No fake testimonials, statistics, phone numbers, or social links.
- Demo disclaimers are explicit where a flow is simulated.
- Copy is specific: size, flavour, finish, serving count, allergens, lead time.

## What to avoid

- Playfair Display, gold-on-cream luxury, floating glass badges, emoji icons.
- Identical three-card rows with centered headings on every section.
- Scroll-triggered opacity that hides content in screenshots or with JavaScript off.
- Auto-playing carousels, pulsing dots, and decorative marquees.
- Dead `#` links and developer status text such as "Backend Online".
