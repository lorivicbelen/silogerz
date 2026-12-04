# Silogerz — Design Notes

Reference for future work and new ideas. The brand is **Silogerz**: an all-day silog house. The whole silog family is the star, not one dish.

## Brief
- Mouth-watering (*nakakagutom*), modern, simple but slick, very Pinoy.
- Soft effects and transitions only: nothing snappy or flashy.
- Taglish copy that is warm and casual (*Kain na!*, *Busog guaranteed*, *Libreng sabaw*).

## Palette
| Token | Hex | Used for |
|---|---|---|
| `--c-green` | `#3F7D58` | Banig sections, topbar, logo, "si" tile |
| `--c-light` | `#FDEBDC` | Page background: pale orange (replaced the gray `#EFEFEF`) |
| `--c-yolk` | `#EF9651` | Highlighter, price pills, food backdrops, "log" tile |
| `--c-chili` | `#EC5228` | CTA band, stickers, hero ulam word, "ulam" tile |
| `--c-ink` *(derived)* | `#1D3426` | Body text, dark buttons, footer |
| `--c-green-deep` *(derived)* | `#2F6145` | Small labels on light backgrounds |

Contrast rules learned:
- White text on chili and white on yolk fail for small text. On chili, use **large and bold** white text only.
- On yolk, use ink text.
- White on green passes. Light `#EFEFEF` on green does not, so use pure white.

## Type
- **Bricolage Grotesque** 800 for headings: chunky, like tapsihan signage, tight letter-spacing.
- **DM Sans** for body text.

## Signature elements
- **Silog name tiles:** `Tap` (chili) `si` (green) `log` (yolk). Used in the explainer, the builder and the menu cards.
- **Yolk highlighter** (`<mark>`) under key words in headings. It draws itself in on reveal.
- **Sticker tags** (`.tag`): white pill with a chili dot. Variants: green, yolk and ink.
- **Banig textures:** woven diagonal pattern (`.banig`, `.banig--yolk`) and a striped band (`.banig-strip`) above the footer.
- **Plate illustrations:** `src/_includes/macros/plate.njk`, a flat top-down plate with sinangag, itlog, kamatis and the ulam. Each ulam shape and its colors are set in `_data/silogs.json` (`shape`, `color`, `accent`). Swap them for real photos later.
- **Floating hero stickers:** "Silog of the moment" with price, the "Unli sabaw!" circle, and "Malasado ang itlog ✓".

## Soft motion (all respects reduced motion)
- Reveal on scroll: fade up, un-blur, staggered by `--i`.
- Plates float gently. Steam wisps rise from the food (`partials/steam.njk`).
- `[data-spin]` plates turn a little as you scroll.
- Hover: cards lift with a warm shadow, the plate rotates and the glow behind it brightens.
- Hero cycles through every silog: the plate spins out and in, the word blurs and swaps, and the sticker updates.
- Builder: pick an ulam, the plate spins in and the name tiles pop in.
- Menu filter: cards fade and scale in.
- Page-to-page crossfade with `@view-transition`.
- Plain JavaScript only (`src/js/main.js`), no GSAP or Lenis.

## Pages and sections
- **Home:** hero (rotating family) → *Ano ang silog?* explainer (Tapa + Sinangag + Itlog = Tapsilog, as an example) → family grid with filters → *Kahit anong oras* clock (6 AM, 12 NN, 7 PM, 2 AM after inuman) → build your own silog → sawsawan bowls → chili CTA.
- **Menu:** green page header with jump links → classics, seafood and specials → extras and drinks boards.
- **Kwento:** story → how we cook each part (anatomy steps) → *Bawang. Maraming bawang.* band → glossary.
- **Bisita:** order form (dine in or take out toggle) and info cards.

## Placeholders to replace
- Prices, address, phone, email, hours, socials: `src/_data/site.json`, `src/_data/silogs.json`.
- Order form endpoint: `formAction` in `src/bisita/index.njk`.

## Idea backlog
- Real food photography (top-down, on banig or a white plate) to replace the illustrations.
- Silog of the Week / limited specials.
- Combo and barkada (group) meals.
- Branch locations with a map.
- "Paano kumain ng silog" (how to eat it): break the yolk, mix it into the rice, add suka.
- Customer photos (Instagram) and real reviews only, never made-up ones.
- Loyalty card: "10th silog libre" stamp-card UI.
- Mood-based picker: "Gutom level?" → suggests a silog.
- Dark "after inuman" late-night theme after 10 PM.
