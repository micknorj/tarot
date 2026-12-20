# Tarot Reader

Tarot Reader is part of Mick’s Arcana. Think of a question and draw one card for a focused reflection. Draw three to consider your situation, a potential difficulty and what you could try next. Select a numbered card again to remove it before you see the reading.

## Use and develop

Open `index.html` in a modern browser. The reader uses Web Crypto to shuffle and determine orientations before selection. No build or package installation is required. To check a change, try both reading sizes, remove and reselect a card, then reveal the reading and check the images and titles. With the local test suite present, `node --test` also checks the deck, image mappings, interpretations and shuffle.

The reader requests all 78 illustrations in deck order, keeping your choices private. Once the artwork has loaded, readings work offline in the open tab.

## Interpretations and credits

Each card has an upright and a reversed interpretation. In a three-card reading, the first card describes your situation, the second explores a possible difficulty and the third offers a way to respond. The summary brings the three together. Use these readings for reflection. They cannot predict events or reveal another person’s thoughts.

- Pamela Colman Smith illustrated the historic Rider–Waite–Smith deck. The original 22 Major Arcana are joined by 56 matching faces from the owner-supplied set, used with permission. Only the optimized WebP images are included. The card backs are drawn by the site. [Source filenames and earlier scan references](assets/cards/sources.tsv) · [Deck history at the V&A](https://www.vam.ac.uk/articles/tarot-cards)
- These contemporary interpretations draw on A. E. Waite’s [symbolism](https://en.wikisource.org/wiki/The_Pictorial_Key_to_the_Tarot/Part_2) and [traditional card meanings](https://en.wikisource.org/wiki/The_Pictorial_Key_to_the_Tarot/Part_3) in *The Pictorial Key to the Tarot*.

The application is licensed under the [MIT License](LICENSE).

## Shared styles

Keep [design](https://github.com/micknorj/design) beside this folder. Open `index.html` directly or serve only this site’s public files under `/tarot/` and the shared CSS under `/design/src/`. GitHub Pages serves the same live styles and may process connection information. The page sends no referrer.
