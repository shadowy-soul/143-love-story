# 143 — A Thousand Ways to Say I Love You

A mobile-first, scroll-based digital love story made for **Rimm 💝**, from **Harry Potter**.

## Current build
The site now has a responsive opening, six connected story chapters, a text-particle rose made from 143 individual multilingual notes, a dreamy CSS landscape, bouquet artwork and a personalized closing letter. Chapters reveal as they enter the viewport, with a reduced-motion fallback.

**Translation note:** the rose currently uses a smaller multilingual phrase bank repeated across 143 particles. It is not yet a verified collection of 143 distinct languages. That careful translation pass remains on the roadmap.

## Tech stack
- React + TypeScript
- Vite
- Responsive CSS and SVG text artwork
- IntersectionObserver for lightweight scroll reveals
- Lucide icons

## Run locally
1. Install Node.js LTS.
2. Clone this repository.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

## Production build
Run `npm run build`. Vite writes the production site to `dist/`.

## Where to edit
- `src/App.tsx`: chapter content, names, messages, rose phrase data and interactions.
- `src/styles.css`: colors, layout, responsive rules and visual effects.
- `src/main.tsx`: React entry point.
- `index.html`: page metadata and font loading.
- `GUIDE.md`: beginner-friendly editing and testing instructions.

## Change the portrait image

The current portrait is a **temporary decorative placeholder**, not a photo of Rimm.

1. Open `public/images/portrait/` in the repository.
2. Upload Rimm's approved photo there and name it `rimm.jpg` (or keep another filename).
3. In `src/App.tsx`, find the image element inside the `reflection-chapter` section.
4. Change the `src` value to `/images/portrait/rimm.jpg` (or your chosen filename).
5. Commit the changes and refresh the site.

**The exact line to change in `src/App.tsx`:**

```tsx
src="/images/portrait/temporary-placeholder.svg"
```

Change it to:

```tsx
src="/images/portrait/rimm.jpg"
```

If you choose a different filename or extension, make the `src` path match exactly. Keep the image inside `public/images/portrait/`.

**Privacy:** make the repository private before uploading Rimm's personal photo. A public repository makes committed images publicly viewable and downloadable.

## Mobile-first notes
The layout uses safe-area padding, touch-friendly controls and a reduced-motion fallback. Test at 320px, 375px, 390px, 430px and desktop widths.

## Next milestones
1. Expand and verify the phrase data to 143 distinct languages.
2. Add the approved portrait after repository privacy is enabled.
3. Add a licensed ambient soundtrack with a functional play/pause control.
4. Refine the lake reflection and add subtle parallax.
5. Run mobile and accessibility QA, then deploy.
