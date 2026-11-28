# Noor Henna — Natural Henna Studio (concept storefront)

A polished, motion-rich single-page storefront for a natural henna brand: organic cones,
studio-mixed paste, and bridal mehndi in Kannur and Calicut.

Everything is original: the code, the copy, the generated photography, and the SVG mandala
artwork. No build step, no dependencies, no tracking.

## Run it

```bash
git clone https://github.com/hadhiabdulla/noor-henna.git
cd noor-henna
```

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## What's inside

| Path | Purpose |
| --- | --- |
| `index.html` | The whole storefront (hero, shop, services, reviews, booking, footer) |
| `css/style.css` | All styling: palette, layout, motion, responsive rules |
| `js/main.js` | All interaction: reveals, parallax, cart, slider, forms |
| `assets/` | Original images and generative SVG artwork |

## Motion details

- Animated loader with a hand-drawn mandala mark
- Word-by-word heading reveals on scroll
- Mouse and scroll parallax in the hero
- Count-up studio stats, auto-rotating reviews, seamless marquee
- Slide-in cart with quantity controls (client-side demo, no payment)
- Custom cursor on desktop, all effects disabled under `prefers-reduced-motion`

## Notes

This is a design concept. Shop, booking and checkout flows are client-side demos and
take no payment and store nothing.
