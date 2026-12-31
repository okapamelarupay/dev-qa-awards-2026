# DEV & QA AWARDS 2026

An interactive awards ceremony website for the DEV & QA AWARDS 2026. It is a single-page site, built as one HTML file (`index.html`) with inline CSS and JavaScript, and no build step.

## What it does

- **Intro screen:** an animated photo carousel with a "Start" button and a "Clave" (passcode) button of the same size. Background music starts on load. If the browser blocks autoplay, the first click, tap or key press starts it.
- **Category stage:** a 17-category awards stage. Categories appear in a random order, and a selector in the bottom bar lets you jump to any visible category.
- **Reveal flow:** each category starts with its nominees shown face-down. Pressing the reveal button flips each card to show the nominee's photo and name. After the nominees, the first-place winner is revealed, followed by the second-place winner when there is one. "Todos ganan" categories (14 to 17) reveal every nominee as a winner.
- **Passcode-protected winners:** the winners list is stored encrypted (AES-256-GCM, key derived with PBKDF2-SHA256). Winners are revealed only after entering the passcode. Recognition categories (14 to 17) are hidden until the passcode is entered.
- **Audio:** three Academy-style tracks. The intro and end screens use `academy-closing.m4a`. Winner reveals play a looping track that stops at "Next category": categories 1 to 13 alternate between `academy-closing.m4a` and `academy-categorias2.m4a`, and categories 14 to 17 alternate between `academy-categorias.m4a` and `academy-categorias2.m4a`. The sound button in the top-left corner mutes and unmutes the music; the choice is saved in `localStorage`.
- **Responsive layout:** the stage scales to fit landscape screens and reflows into a single column on phones held upright. Tablets and desktops get the full stage.
- **Motion:** gold floating particles, spotlight effects, card flips, a confetti burst for winners, and a photo carousel on the intro and end screens. Motion respects the `prefers-reduced-motion` setting.

## Project structure

```
index.html                 Markup and screens; links the files below
css/
  styles.css               All styles
js/
  audio.js                 Background music and winner audio (AudioManager)
  app.js                   Categories, reveal flow, passcode, carousel, and data (CATS, WIN)
audio/
  academy-closing.m4a      Intro, end, and winner reveals in categories 2, 4, ... 12
  academy-categorias.m4a   Winner reveals in categories 14 and 16
  academy-categorias2.m4a  Winner reveals in categories 1, 3, ... 13, 15 and 17
img/
  estatua.png              Statue illustration (used in the category header and winners)
  nominado.jpeg            Stage background shown on the face-down nominee cards
  categorias/              Category background images (JPEG)
  categorias-sin-fondo/    Category statues with transparent background (PNG)
  personas/                Nominee photos (JPG)
  claude/                  Photos for one category
```

## Running it locally

No build or install is needed. Open `index.html` in a browser, or serve the folder with any static server, for example:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`. Serving over HTTP is recommended, because some browsers do not load local audio or script files from `file://`.

## Notes

- Nominee and category data live in the `CATS` array in `js/app.js`. Each category has its title, subtitle, statue images, nominees, optional photos, and optional reference links. A "todos ganan" category uses `todos: true` and `todosLabel`.
- Nominee photos are looked up by slug from the nominee name: `img/personas/<name-in-kebab-case>.jpg`.
- Winner data (the `WIN` block) is encrypted and also lives in `js/app.js`. Winners are stored in the order of `CATS`, so changing winners or reordering categories requires re-encrypting the `WIN` block with the passcode, keeping the same order.
- The intro carousel reuses the nominee photos in four columns. Adjacent photos are reordered so the same visual style (for example, white suits) does not sit next to each other.
