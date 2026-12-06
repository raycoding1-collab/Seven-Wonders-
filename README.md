# Seven Wonders in Motion

All seven wonders of the ancient world, drawn and set in motion: seven small animated gouache-style paintings, made entirely with Canvas 2D code. It uses no images, video or image models.

It recreates @devteamdrew's Claude Fable 5.2 piece. He doesn't seem to have published the prompt for that piece, so [`PROMPT.md`](PROMPT.md) is a reconstruction in the style of his published "SKY WHALE" prompt, and it is the spec this page was built from.

## View it

Public site: https://rayexy-seven-wonders.static.hf.space (a Hugging Face static Space that loads `index.html` from this repo via jsDelivr). You can also turn on GitHub Pages for this repo (Settings → Pages → Deploy from branch, root) to serve it at `https://raycoding1-collab.github.io/Seven-Wonders-/`.


Open `index.html` in a browser. It is a single self-contained file. Fonts load from Google Fonts when online and fall back to system fonts otherwise. Choose a plate to see it large; Previous and Next, the arrow keys and Esc work in the large view, and `#great-pyramid`, `#colossus` and so on open a plate directly.

## How it's made

- Each scene paints in a 1000×1000 unit space, scaled to device pixels (DPR capped at 2), with a seeded RNG so it looks the same on every load.
- Static parts are painted once into offscreen layers. A pre-computed noise tile punches dry-brush holes and adds value jitter, and the result is baked onto procedurally textured cream paper.
- Each frame redraws the baked background, then the animated parts: people, camels, boats, birds, smoke and the lighthouse beam. Swaying palm crowns are textured sprites.
- Water is a pre-rendered texture of brush dabs, redrawn each frame in thin rows with sine offsets, so it ripples and its reflections break up.
- Only plates on screen animate, and nothing runs while the tab is hidden. Plates are built just before they scroll into view, one at a time and in small slices so scrolling never freezes. Layers are freed as soon as they are baked in.
- Phones and tablets draw at 30 fps and 1.5x resolution, and keep every canvas, including the visible ones, within a 48 MB budget (32 MB on 2 GB devices). Plates far off screen are released.
- A Pause motion button stops all drawing; the choice is remembered.
- On phones the large view is a full-screen sheet: swipe sideways for the next wonder, and the back gesture closes it.
- Under `prefers-reduced-motion`, the page starts paused on one still frame.

## Source layout

| Path | What it is |
| --- | --- |
| `src/core.js` | Shared painting toolkit: noise, grain, paper, layers, palms, cypress, water, people, camels, boats, flames |
| `src/scenes/*.js` | One file per wonder, each registering `SC.<key>` |
| `src/boot.js` | Facts for each wonder, grid, large view, animation loop |
| `src/template.html` | Markup and CSS |
| `tools/build.mjs` | Inlines everything into `index.html` (`node tools/build.mjs`) |
| `deploy/` | The Hugging Face Space files: a small loader pinned to one commit of `index.html` here. After pushing a change, update the commit id in `deploy/index.html` and upload it to the Space. |
| `tools/shot.mjs` | Renders scenes or the page to PNG with Playwright, for checking |

After editing anything in `src/`, rebuild with `node tools/build.mjs`.
