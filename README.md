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
Run `npm run build`. Vite writes the production site to `dist/`. A GitHub Actions workflow (`.github/workflows/production-build.yml`) also runs the type-check and production build on pushes and pull requests, then stores `dist/` as a downloadable artifact.

## Where to edit
- `src/App.tsx`: chapter content, names, messages, rose phrase data and interactions.
- `src/styles.css`: colors, layout, responsive rules and visual effects.
- `src/main.tsx`: React entry point.
- `index.html`: page metadata and font loading.
- `GUIDE.md`: beginner-friendly editing and testing instructions.

## Change the portrait image (IMPORTANT)

A real pink rose photograph is now shown in the reflection frame as a temporary visual. It is **not Rimm's photo**. The image is hosted by Unsplash and credited to [Sandy Millar](https://unsplash.com/photos/pink-rose-flower-14cY2huT_C8).

### The one line you will change later

Open **`src/App.tsx`**, find the `reflection-chapter` section, and look for this image element:

```tsx
// CHANGE THIS URL when you add Rimm's approved photo.
<img
  className="portrait-placeholder"
  src="https://images.unsplash.com/photo-1554836712-e6754d8f02ad?auto=format&fit=crop&w=1400&q=85"
  alt="A soft blush-pink rose in bloom, photographed by Sandy Millar"
  loading="lazy"
  decoding="async"
/>
```

When you have Rimm's approved photo:

1. Open the GitHub folder **`public/images/portrait/`**.
2. Upload her photo there. For example, name it **`rimm.jpg`**.
3. In `src/App.tsx`, change only the `src` line above to:

```tsx
src="/images/portrait/rimm.jpg"
```

4. Update the `alt` text to describe the portrait, then commit the changes.

**Important:** the filename and extension in `src` must match the uploaded file exactly. Keep the new photo inside `public/images/portrait/`. For this local-file version, replace the current Unsplash URL with `src="/images/portrait/rimm.jpg"`.

**Privacy:** this repository is currently public. Make it private before uploading Rimm's personal photo; files committed to a public repository can be viewed and downloaded by anyone.

## Mobile-first notes
The layout uses safe-area padding, touch-friendly controls and a reduced-motion fallback. Test at 320px, 375px, 390px, 430px and desktop widths.

## Next milestones
1. Expand and verify the phrase data to 143 distinct languages.
2. Replace the temporary Unsplash rose photograph with Rimm's approved portrait after repository privacy is enabled.
3. Add a licensed ambient soundtrack with a functional play/pause control.
4. Refine the lake reflection and add subtle parallax.
5. Run mobile and accessibility QA, then deploy.
