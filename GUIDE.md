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

## 8. Current limitations
The first commit is a visual prototype. The rose is currently a stylized CSS illustration rather than the final text-particle rose; the lake reflection is a placeholder; the music toggle does not yet play audio; and the chapter transitions are not yet tied to scroll progress. These are planned implementation steps, not finished features.
