# UI/UX Refinement Report — Visual System 2.0

## 1. Visual Identity Tokens (`src/app/globals.css`)
- **Canvas:** `#F7F4EE` (primary content background)
- **Warm Stone:** `#E7DED0` (section bands, subtle panels)
- **Travertine:** `#D4C6B2` (hairline borders, natural card framing)
- **Walnut:** `#49382D` (primary CTAs and executive accents)
- **Champagne:** `#B49A78` (restrained accent highlights only, avoiding excessive gold borders)
- **Deep Charcoal:** `#252522` (3D viewport overlays, editorial contrast, footer)

## 2. Typography & Accessibility
- **Fonts:** `Cormorant Garamond` (editorial headings with `clamp()` fluid sizing) + `Manrope` (navigation, specs, forms).
- **Accessibility:** Explicit `:focus-visible` outlines (`2px solid #49382D`), semantic `<main>`/`<nav>`/`<aside>`/`<dialog>` roles, `prefers-reduced-motion` support, and keyboard-accessible controls.

## 3. New Interior-Specific Customer Features
- **My Moonlight Design Board (`DesignBoardContext.tsx`):** Persistent non-PII shortlist drawer allowing visitors to save rooms, hotspots, and finishes, and attach them directly to enquiries.
- **Before/After Slider (`BeforeAfterSlider.tsx`):** Interactive comparison slider on project detail pages.
- **Live Material Switcher:** Real-time countertop (`Calacatta` / `Quartz` / `Granite`) and cabinetry (`Walnut` / `Ivory` / `Charcoal`) finish toggling in the 3D villa.
- **Restrained Hero Composition:** Villa scene occupies ~80% of the viewport with the hero typography anchored cleanly on the left.
