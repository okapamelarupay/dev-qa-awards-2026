# DEV & QA AWARDS 2026

An interactive awards ceremony website for the DEV & QA AWARDS 2026. It is a single-page site, built as one HTML file (`index.html`) with inline CSS and JavaScript, and no build step.

## What it does

- **Intro screen:** an animated photo carousel with a "Start" button.
- **Category stage:** a 16-category awards stage. Categories appear in a random order, and a selector in the bottom bar lets you jump to any visible category.
- **Reveal flow:** each category starts with four nominees shown face-down. Pressing the reveal button flips each card to show the nominee's photo and name. After the nominees, the first-place winner is revealed, followed by the second-place winner when there is one.
- **Passcode-protected winners:** the winners list is stored encrypted (AES-256-GCM, key derived with PBKDF2-SHA256). The winners are revealed only after entering the passcode. Recognition categories are hidden until the passcode is entered.
- **Responsive layout:** the stage scales to fit landscape screens and reflows into a single column on phones held upright. Tablets and desktops get the full stage.
- **Motion:** gold floating particles, spotlight effects, card flips, and a confetti burst for winners. Motion respects the `prefers-reduced-motion` setting.

## Project structure

```
index.html        Entire site: markup, styles, data, and logic
img/
  estatua.png     Statue illustration (used in the category header and winners)
  nominado.jpeg   Stage background shown on the face-down nominee cards
  personas/       Nominee photos
  claude/         Photos for one category
```

## Running it locally

No build or install is needed. Open `index.html` in a browser, or serve the folder with any static server, for example:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Notes

- Nominee and category data live in the `CATS` array in `index.html`. Each category has its nominees, optional photos, and optional reference links.
- Winner data is encrypted. Changing winners requires re-encrypting the `WIN` block with the passcode.
