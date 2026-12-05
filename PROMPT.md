# SEVEN WONDERS: the prompt (reconstruction)

> **Note:** @devteamdrew posted the original piece, "The 7 Wonders of the World, drawn and
> animated with Claude Fable 5.2" (Nov 10, 2026). As far as I could find, he did not publish the
> prompt for it. He did publish a long prompt for an earlier piece ("SKY WHALE", Nov 4), and it
> asks for work drawn and animated entirely in code for the web. The prompt below is my
> reconstruction in that style. It is the spec this repo's `index.html` was built from.

---

Make a single self-contained web page: **"All seven wonders of the ancient world, drawn and set in motion."**

The page holds seven small square illustrations, one for each wonder, laid out in a grid beside a title card. Each one is a living picture: a hand-painted scene that keeps moving quietly, like a looping picture-book plate.

## Hard rules

- Draw every pixel in code: Canvas 2D and JavaScript only. Use no image files, photos, video, image models, SVG downloads or icon fonts.
- Use one HTML file with no build step. Opening it locally should just work.
- Make it deterministic: use a seeded RNG for every texture and placement, so each scene looks the same on every load.
- It must hold 60 fps on a laptop. Pre-render everything static, and animate only what moves.

## Art direction

- **Medium:** gouache and dry-brush on warm cream paper, close to a risograph print. Shapes are flat, with a lit face and a shadow face, wobbly hand-cut edges, speckle inside the fills and paper showing through.
- **Paper:** warm cream (#f3ebd8) with soft mottling and fine tooth.
- **Palette:** ochre and sand for stone and desert, three or four greens for palms and cypress, Nile and Aegean blues for water. Add small accents of red, orange and saffron on the people's robes. Bronze-gold goes on the Colossus and Zeus, and lapis blue on the Ishtar Gate.
- **Water:** build it from hundreds of short horizontal brush dabs in five blues, with gaps of cream. Make the dabs denser and darker toward the viewer. Under each monument, add a broken reflection of its colours.
- **Light:** comes from the upper left. Every mass gets a base, a shadow plane and a light edge.
- **People and animals:** tiny, geometric, side-on, with robes in strong colours, for scale and life.
- **Composition:** one large subject per plate, foreground framing (palms, cypress, rocks) at an edge, and three to five depth layers, with the far ones paler.

## The seven plates and what moves in each

1. **Great Pyramid of Giza.** Khufu, Khafre (with its white casing cap) and Menkaure, plus queens' pyramids and the Sphinx. Draw masonry courses and joints on every face, and palms at the right edge.
   *Motion:* a camel caravan with a guide crosses the sand; two travellers walk by in the foreground; palm crowns sway; birds pass.
2. **Hanging Gardens of Babylon.** A stepped, arcaded terrace drowning in greenery, with hanging vines, flowers, palms on every level and the Euphrates in front. Behind it stand the blue Ishtar Gate with its stepped crenellations and animal friezes, and a pale ziggurat.
   *Motion:* water cascades down the terraces; a round reed coracle drifts on the river; the river ripples and reflects the gardens; palms sway.
3. **Temple of Artemis at Ephesus.** An Ionic temple front with volute capitals and carved lower drums, a painted blue frieze and a sculpted pediment, set among cypress and olive trees in sage hills.
   *Motion:* a procession walks up the path to the steps; smoke rises from an altar fire; a deer grazes and lifts its head.
4. **Statue of Zeus at Olympia.** The interior of the cella, with two-storey colonnades in perspective. Zeus sits on an ebony and gold throne, with an ivory body and a gold robe, holding Nike in one hand and a sceptre with an eagle in the other. His head nearly touches the roof, and a pool of olive oil sits at his feet.
   *Motion:* lamp flames flicker; dust drifts through a shaft of light; the oil pool ripples his reflection; visitors look up.
5. **Mausoleum at Halicarnassus.** A podium with painted frieze bands, a ring of columns, a 24-step pyramid roof and a bronze four-horse chariot on top. It stands on a terrace above the harbour, flanked by cypress.
   *Motion:* boats in the harbour; people strolling on the terrace; birds.
6. **Colossus of Rhodes.** A bronze Helios with a radiate crown, shading his eyes, with drapery over one arm. He stands astride the harbour on two marble plinths, as in the legend. The white town is on the left and a rocky headland with cypress on the right.
   *Motion:* a sailing boat passes between his legs; gulls circle his head; a glint runs along the crown; the water shimmers.
7. **Lighthouse of Alexandria.** A three-tier tower (square, octagonal, round) with a fire lantern and a statue on top, set on the walled island of Pharos.
   *Motion:* a beam of light rotates, foreshortening as it turns and flaring when it faces you. Smoke drifts away downwind, the fire flickers, boats sail past, and two watchers stand on the rocks.

## Interface

- Lay out a title card plus seven plates in a grid: four columns on desktop, two in a 720px pane, one on a phone. Caption each plate with the wonder's name, place and date.
- Clicking a plate opens it large in a dialog, with a short accurate paragraph and its height and fate. Previous and Next buttons work, as do the arrow keys and Esc. The open plate is reflected in the URL hash.
- Animate only the plates on screen. Pause when the tab is hidden. Under `prefers-reduced-motion`, show one still frame.
- Support light and dark themes. The paintings stay as they are; the page around them changes.

## Technique (suggested)

- Draw every scene in a 1000×1000 unit space, scaled to device pixels with a DPR of 2 at most.
- Use per-scene layers: a baked background (paper plus the static scene), animated mid-ground elements, a static foreground layer, then swaying sprites (palm crowns).
- Make the paint texture with a pre-computed 512×512 noise tile. Use it to punch dry-brush holes in the alpha and add slight value jitter to every layer.
- Make water from a pre-rendered texture of brush dabs, redrawn each frame in 6-unit rows with sine offsets, so it ripples and reflections break up. Add sparkle dashes that fade in and out.
- Smoke, beams and palm crowns are textured sprites, transformed each frame.
