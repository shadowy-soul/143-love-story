# 143 — A Thousand Ways to Say I Love You

A mobile-first, scroll-based digital love story made for **Rimm 💝**, from **Harry Potter**.

## Current build
The first visual foundation is committed: a responsive opening, six connected story chapters, a stylized rose, a dreamy CSS landscape, bouquet artwork and a personalized closing letter.

## Tech stack
- React + TypeScript
- Vite
- CSS animations and responsive layouts
- Lucide icons
- GSAP is planned for later scroll choreography

## Run locally
1. Install Node.js LTS.
2. Clone this repository.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

## Production build
Run `npm run build`. Vite writes the production site to `dist/`.

## Where to edit
- `src/App.tsx`: chapter content, names, messages and interactions.
- `src/styles.css`: colors, layout, responsive rules and visual effects.
- `src/main.tsx`: React entry point.
- `index.html`: page metadata and font loading.
- `GUIDE.md`: beginner-friendly editing and testing instructions.

## Personalization and privacy
The portrait is currently a placeholder. Add Rimm's approved image only after deciding whether the repository should be private: this repository is currently **public**, so any committed photo would be publicly accessible. The soundtrack toggle is a visual placeholder until a licensed audio file is added.

## Mobile-first notes
The layout starts with narrow screens, uses safe-area padding, touch-friendly controls and a reduced-motion fallback. Test at 320px, 375px, 390px, 430px and desktop widths.

## Next milestones
1. Add and optimize the approved portrait (after repository privacy is addressed).
2. Build the true 143-language rose from text particles.
3. Add real scroll-triggered transitions and chapter choreography.
4. Add a licensed ambient soundtrack and functional sound control.
5. Run mobile and accessibility QA, then deploy.
