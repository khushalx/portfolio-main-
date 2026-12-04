# Black, stars, and silver

The current direction is a quiet black canvas, a sparse continuous starfield, confident geometric typography, and a few restrained silver accents. References inform the palette and materials rather than dictate a collection of objects.

## Typography

- Name and headings: self-hosted Syne Variable, upright, weight 700.
- Body and navigation: self-hosted Manrope Variable.
- The surname has one soft silver gradient. Other headings use solid white and grey, with no striped chrome, strokes, or glints over the letters.

The name remains selectable HTML. Fonts are supplied through Fontsource packages. Typography is shared by the home page, project covers, and project detail pages.

## Background

`src/components/starfield.tsx` renders 170 faint stars and a handful of four-point glints in a deterministic SVG. It is decorative, hidden from assistive technology, and fixed behind the page. There is no WebGL, continuous animation, or pointer tracking. The hero includes one faint circular rim at the edge of the composition.

## Silver accents

`public/images/chrome/star.png` (1312 × 1199, transparent PNG) appears only as a small hero accent and a smaller contact accent. The previous bust and lattice have been removed.

The retained star was generated with the built-in `image_gen.imagegen` tool. Prompt direction: An isolated open-center five-point star made from thick, smoothly beveled mirror-chrome metal. Asymmetric long sharp swept points, strongest diagonal from lower left to upper right. Early-2000s cyber-fashion accessory, realistic physical depth and a subtle three-quarter angle. Black and silver reflections with narrow white studio light strips. Sharp and elegant rather than puffy. Transparent background with comfortable padding around the complete silhouette. No lettering.

Next Image serves the star at responsive sizes. It has empty alternative text, is hidden from assistive technology, and never receives pointer input. Artwork stays clear of text and controls on desktop and mobile.
