# End Game Project Memory

## 1. Project Overview
- **Project name**: End Game
- **Project type**: Premium electronics and accessories website
- **Structure**: Hybrid site with a homepage landing page (`/`) and a separate Store page (`/store`)

## 2. Tech Stack
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- Lenis (smooth‑scroll provider)
- Canvas frame‑sequence animation (Hero and CinematicReveal sections)

## 3. Current Routes
- `/` – Homepage
- `/store` – Store page

## 4. Homepage Status
- Fully rebranded from NeuralCore to End Game
- All sections are complete and functional:
  - Hero
  - CinematicReveal
  - About
  - Features (Products / Collection)
  - Process (Setups)
  - FAQ
  - FinalCTA
  - Footer

## 5. Store Page Status
- Located at `src/app/store/page.tsx`
- Product grid complete with category filtering
- Product cards enhanced with abstract CSS visuals per category
- Product specs fully implemented
- Product Preview Modal complete (includes Escape‑key close, backdrop close, scroll lock, focus‑visible styles, ARIA attributes)
- Mobile and modal polish applied
- Final QA passed

## 6. Important Files
- `src/app/layout.tsx` – Root layout, fonts, metadata, SmoothScrollProvider
- `src/app/page.tsx` – Homepage composition (imports and orders sections)
- `src/app/store/page.tsx` – Store page implementation
- `src/components/ui/Navbar.tsx` – Responsive navbar with mobile menu
- `src/components/sections/Hero.tsx` – Hero section with canvas frame‑sequence animation
- `src/components/sections/CinematicReveal.tsx` – Cinematic reveal section with canvas frame‑sequence animation
- `src/components/sections/About.tsx` – About section
- `src/components/sections/Features.tsx` – Features / product collection section
- `src/components/sections/Process.tsx` – Process / setups section
- `src/components/sections/FAQ.tsx` – FAQ accordion section
- `src/components/sections/FinalCTA.tsx` – Final call‑to‑action section
- `src/components/sections/Footer.tsx` – Footer section
- `src/lib/hero.ts` – Frame count, path builder, dialogue definitions for Hero animation
- `src/lib/cinematic.ts` – Frame count, path builder, beat definitions for CinematicReveal animation
- `public/frames` – Folder containing Hero frame images (`frame_0001.jpg` … `frame_0169.jpg`)
- `public/frames2` – Folder containing CinematicReveal frame images (`frame_0001.jpg` … `frame_0169.jpg`)

## 7. Restricted Areas (Do Not Touch Unless Explicitly Requested)
- Canvas frame‑sequence animation logic in `Hero.tsx` and `CinematicReveal.tsx`
- Frame loading, `drawFrame`, `resizeCanvas`, scroll handlers, and the `requestAnimationFrame` loop
- Constants `FRAME_COUNT` / `CINE_FRAME_COUNT` and path helpers in `lib/hero.ts` and `lib/cinematic.ts`
- The actual frame image files in `public/frames/` and `public/frames2/`
- Do not rewrite or rebuild the animation logic from scratch
- Do not change frame paths or image filenames
- Do not add cart, checkout, login, backend, or external libraries unless explicitly approved

## 8. Current Verified Status
- Homepage (`/`) returns HTTP 200 and renders correctly
- Store page (`/store`) returns HTTP 200 and renders correctly
- Homepage visual consistency review passed
- Store page final QA passed
- Canvas animation remains untouched and fully functional

## 9. Known Notes
- Store modal includes basic accessibility: `role="dialog"`, `aria-modal`, `aria-label`, Escape‑key close, backdrop close, scroll lock, and focus‑visible styles.
- A full focus trap has not yet been implemented but can be added later if needed.
- `src/components/sections/SystemsNominal.tsx` exists but is currently unused; do not edit unless requested.
- `CLAUDE.md` contains only a reference to `AGENTS.md`.
- `AGENTS.md` contains an important warning about this Next.js version and must remain unchanged.

## 10. Recommended Next Steps (Optional)
- Make a backup or create a git commit of the current state
- Optional enhancements (only after explicit approval):
  - Add a search bar to the Store page
  - Add sorting options to the Store page
  - Implement a shopping cart (state management, localStorage, mock API)
  - Add dedicated product detail pages
  - Prepare for deployment (Vercel, environment variables, caching)
  - Improve accessibility further (full focus trap, color‑contrast audit, skip‑to‑content link)
  - Add unit/integration tests for core components (product filtering, modal, navbar)
  - Introduce a dark‑mode toggle (store preference in `localStorage`)
  - Add analytics (Plausible, Google Analytics) via `next/script`
- All future work must respect the restricted areas listed above.

---
*This file is intended to preserve the current End Game project context for future Claude Code sessions. It should be read, not edited, unless the project scope changes and an update is approved.*