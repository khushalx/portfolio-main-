# Chrome / black

The reference direction combines deep black, sharp liquid-chrome reflections, tall metallic serif lettering for the name, and bold italic display type for section headings. Artwork appears through the whole page rather than as one isolated hero object.

## Typography

- Name: Bodoni Moda Variable, medium weight, uppercase, tight spacing, with layered metallic bands and small glints.
- Headings: Barlow Condensed, 800 italic, uppercase.
- Navigation: Barlow Condensed, 600.
- Body: Space Grotesk Variable.

All fonts are self-hosted through Fontsource packages. The name remains selectable, accessible HTML text.

## Artwork

Generated with the built-in `image_gen.imagegen` tool and copied into the repository. These are rendered image assets with subtle pointer motion, not interactive 3D models. The bust is an imagined sculpture, not a likeness of the portfolio owner.

### Bust

Output: `public/images/chrome/bust.png` (1133 × 1388, transparent PNG).

Prompt direction: A sculptural androgynous human head, neck, and upper chest cast entirely in polished mirror chrome. Shaved head, no hair or clothing, three-quarter view facing slightly left. Realistic anatomical form, dramatic deep black cavities and narrow white studio reflections. Strict black, silver, and white. A sophisticated physical sculpture rather than a toy or a robot. No stars, no typography. Isolated on a transparent background, with the whole silhouette contained inside the frame.

### Organic lattice

Output: `public/images/chrome/lattice.png` (1536 × 1024 PNG).

Prompt direction: Extreme close-up of an organic open-cell lattice formed from branching polished chrome ribbons. Irregular rounded triangular and polygonal holes, thick sculpted foreground branches with finer strands behind them. Jet black negative space through the holes. Razor-sharp silver highlights and black mirror reflections. Strictly silver, white, and black. Dense structure concentrated in the right two thirds with negative space toward the left. Landscape 3:2 composition, no typography.

### Star

Output: `public/images/chrome/star.png` (1312 × 1199, transparent PNG).

Prompt direction: An isolated open-center five-point star made from thick, smoothly beveled mirror-chrome metal. Asymmetric long sharp swept points, strongest diagonal from lower left to upper right. Early-2000s cyber-fashion accessory, realistic physical depth and a subtle three-quarter angle. Black and silver reflections with narrow white studio light strips. Sharp and elegant rather than puffy. Transparent background with comfortable padding around the complete silhouette. No lettering.

## Placement and motion

The hero bust has loading priority. Lattice and star assets load lazily and are resized by Next Image. Decorative images have empty alternative text and are hidden from assistive technology. Pointer motion is limited and disabled for touch input and reduced-motion preferences. Text and links remain independent of the artwork.
