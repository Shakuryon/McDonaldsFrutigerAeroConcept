# McDonald's · Blue Universe (Design Concept)

A ShakurWebsites deep-ocean Y2K concept piece: McDonald's online ordering as it exists in the Blue Universe, all crystal, chrome and water.

**Design art only.** Fan-made, not affiliated with or endorsed by McDonald's Corporation. No real orders, payments, sign-ins or data collection. Notes written to "the other you" are never saved or sent anywhere.

## Features
- Preloader: crystal orb fills with ocean as the load %, boot status lines, "Dive in" sound gate, wave splash transition
- Everlasting deep ocean: generated PNG textures (caustics, surface-from-below, 3 rolling wave layers, sea-floor ripples, sparkles), god rays, bubble canvas, water-ripple clicks
- Big chrome hero type, Blue Universe exclusive menu with tabs, deep-summer deals, McBlue Rewards meter, ocean-floor locations
- Fake-but-real bag and checkout, note to your alternate self, love jumpscare, scooter delivery tracker
- Crystal clock: your local time, but the year stays a mystery (20XX)
- Live WebAudio ambience + bubble/chime sounds with an always-visible sound toggle
- Respects `prefers-reduced-motion`; flexbox only

## Files
```
public/
  index.html
  styles.css
  media.css
  index.js
  assets/img/      <- generated water textures
  assets/audio/greeting.mp3   <- add Shak's virtualized greeting here
```

Website created by [ShakurWebsites](https://www.shakuryon.com)


## Alternate direction: Aquatic Commercial Futurism

Branch: `aquatic-commercial-futurism`

This visual-direction pass keeps the original page structure and ordering interactions, but makes the McDonald's identity more immediate and shifts the atmosphere from a mostly abstract deep-ocean interface toward an optimistic aquatic future:

- McDonald's is named directly in the entry screen, hero, menu framing, and location copy.
- The first flagship location is now the **Coral Reef Branch**.
- A custom SVG panorama introduces a glass-and-water McDonald's pavilion, bright sky, rolling green hills, and reflective water.
- Custom SVG arches and wordmark assets give the brand a setting-specific treatment.
- A separate `aquatic-direction.css` stylesheet layers the new visual treatment over the existing styles, so the original direction remains easy to compare and the existing layout/JS structure stays intact.

The product illustrations and remaining location imagery are still placeholders. The SVG panorama is concept artwork, not a final photographic restaurant image. This remains a fan-made design concept and is not affiliated with McDonald's Corporation.
