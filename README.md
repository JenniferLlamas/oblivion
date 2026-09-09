# Oblivion

Astro landing page for the Tijuana band Oblivion.

## Development

```sh
npm install
npm run dev
npm run build
npm run preview
```

## Architecture

The source tree describes the band's content instead of grouping unrelated components by UI shape:

```text
src/
  features/
    band/       # Band history and introduction
    contact/    # Social profiles and contact footer
    members/    # Band members and member cards
    gallery/    # Photos, slides, and Swiper initialization
    music/      # Home Sessions and video embeds
    shows/      # Upcoming shows and past event posters
  shared/
    layouts/    # HTML document and site shell
    navigation/ # Site navigation and mobile menu behavior
    styles/     # Tailwind entry point and shared link styling
  pages/
    index.astro # Composes the landing page's features in display order
```

Each feature owns its components in `components/` (descriptive PascalCase names such as `BandHistory.astro` and `ShowListItem.astro`), content in `mock/data.ts`, type definitions in `interfaces/index.ts`, and browser behavior when needed. Interfaces are grouped in exported feature namespaces (`Contact`, `Gallery`, `Members`, `Music`, and `Shows`) and consumed through type-only imports, for example `Members.BandMember`. Import features using `@features/*` and shared site infrastructure using `@shared/*`. Keep feature-specific components with their feature; promote something to shared only when it has a site-wide purpose. Avoid creating generic `Cards` or `Items` directories.

To update members, gallery photos, social profiles, videos, or shows, edit the corresponding feature's `mock/data.ts`. Public asset paths and navigation anchors remain stable. Upcoming shows are curated content, not automatically filtered by today's date; move completed shows into the archive explicitly. A show URL of `#` hides the details link until a real destination is available.

Gallery JavaScript and styles use the installed Swiper package. Video sizing uses responsive CSS. The site shell owns navigation and contact details; the route owns the order of landing-page sections.

## Visual design

The design adapts [Gravity](https://www.gravity.inc/)'s black-and-white palette, oversized condensed typography, photographic lettering, large navigation links, and white contact footer to Oblivion. Anton and DM Sans are loaded through Google Fonts, with local system-font fallbacks. The hero uses an existing gallery photograph; all member photos, gallery records, posters, and video URLs remain in their feature data files.

Shared design tokens live in `src/shared/styles/global.css`; feature-specific layout stays in each feature's `components/` files. The page retains its section order and anchors. The full-screen menu supports keyboard navigation, Escape, and focus management, and links remain available without JavaScript. The gallery supports touch, arrows, keyboard navigation, and pause/play controls, with automatic motion disabled when reduced motion is requested. Video embeds load lazily. Event dates with placeholder text display “Por anunciar” without changing the curated data.
