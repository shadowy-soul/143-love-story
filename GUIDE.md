# Beginner Guide

Welcome! This guide explains where to make common changes in the 143 project.

## 1. Change the names and story text
Open `src/App.tsx`. Search for `Rimm` or `Harry Potter` and edit the visible words. The six main section IDs are `home`, `rose`, `dream`, `reflection`, `bouquet` and `letter`.

## 2. Change the color palette
Open `src/styles.css`. The `:root` block contains the main CSS variables:
- `--pink`: primary pink accent.
- `--rose`: brighter rose accent.
- `--lav`: lavender accent.
- The page background is `#090611`.

You can change these values to adjust the site's mood without rewriting every component.

## 3. Understand the chapters
Each chapter is a semantic `<section>` in `src/App.tsx`. Keep the section IDs unique: the navigation links use them to scroll to the correct chapter. The matching styles are grouped by chapter class in `src/styles.css`.

## 4. Add the portrait safely
The reflection scene is currently a placeholder. Before committing a real photo, note that the GitHub repository is public. Either change the repository visibility to Private or use an image host with appropriate access controls. Do not commit a personal photograph to a public repository unless the person has knowingly agreed to that public use.

Once privacy is handled, place the image at `public/images/portrait/rimm.jpg` and replace the placeholder with:
```tsx
<img src="/images/portrait/rimm.jpg" alt="Rimm" />
```
Style it with `width: 100%; height: 100%; object-fit: cover;` and tune `object-position` to preserve the face.

## 5. Run the project locally
1. Install Node.js LTS.
2. Open a terminal in the repository folder.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL shown in the terminal.
6. Run `npm run build` to check TypeScript and create the production build.

## 6. Mobile testing checklist
Test at widths 320px, 375px, 390px, 430px and desktop:
- No horizontal scrolling.
- Body text is readable without zooming.
- Buttons have comfortable touch targets.
- The rose and bouquet remain inside the screen.
- The portrait crop preserves the face.
- Animations remain smooth on a mid-range phone.

## 7. Accessibility and motion
Keep meaningful image alt text, keyboard-accessible links and buttons, and the `prefers-reduced-motion` CSS rule. Avoid relying on hover alone; important interactions must also work with touch.

## 8. Current implementation notes
- Chapters now reveal as they enter the viewport using `IntersectionObserver`; the effect automatically switches off for visitors who prefer reduced motion.
- The rose now renders 143 individual text notes in an SVG. The current phrase bank contains a smaller set of multilingual translations repeated to create the 143-note composition. It is not yet a verified set of 143 distinct languages; that translation pass still needs careful review.
- The portrait remains a placeholder until the repository is made private. Then add the chosen photo at `public/images/portrait/rimm.jpg` and replace the placeholder markup in `src/App.tsx`.
- Music is not wired yet, so the non-functional sound toggle has been removed rather than pretending to play audio.

## 9. Next build milestones
1. Expand and review the translation data with native-language references until there are 143 distinct languages.
2. Add the approved portrait after repository privacy is enabled.
3. Add a real soundtrack with a clear play/pause control and a visitor gesture to start it.
4. Add subtle parallax and a more convincing water reflection, then test on small phones.
