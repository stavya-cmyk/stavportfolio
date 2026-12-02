# Stavya's Portfolio 2026
Open this folder in VS Code and run index.html with the "Live Server" extension (or just double-click index.html).

- index.html: all content and text
- css/style.css: colours, layout, spinning vinyl (change 14s in `.disc` to adjust speed), project window styles
- js/main.js: draws the stars and opens/closes the project windows
- assets/img: your artwork. assets/fonts: PAKU_Exact.ttf

Stars: <i class="star" data-color="#5cffe0" data-points="9" data-rotate="10"></i>. Change colour, number of points or rotation, and set the size with CSS width.

## Animations
- Hero: assets/img/hero-base.webp is the title + stars. Each folder is its own transparent image (hero-pacman, hero-capyblue, hero-charsmall, hero-pinkfolder, hero-tealfolder, hero-alphabet, hero-capypair). They fly in one after another, then float gently. Change the order/speed with `--d` (delay), `--bd` (float speed) and `--fly` (where it flies in from) on each `<img class="pc">` in index.html. The original hero.webp is kept but no longer used.
- Scroll reveals: add `data-reveal="up|left|right|pop"` to any element to make it animate in as you scroll to it.
- Stars slowly spin and pulse; the vinyl drops in and spins up.
- Everything switches off automatically for visitors with "reduce motion" turned on.

## Layout
Content is up to 1280px wide on laptops and fluid on phones. Side padding is `--pad` at the top of css/style.css.

## Project frames
Tapping a piece on the vinyl opens that project as its own full-screen page (circle reveal from the piece you tapped). Esc / ✕ / back closes it, the browser back button works, prev/next links sit at the bottom, and a link like `index.html#type` opens it directly. Frame colours: `#book`, `#packaging`, `#character`, `#type` in css/style.css.
Images in assets/img were upscaled (about 1.5-2x, high-quality encode) for sharp retina display; if you have the original high-res artwork, drop it in with the same file names for the best result. The hero images sit inside `.stage`, which crops the empty margin around the artwork.
