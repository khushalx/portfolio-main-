# Khushal Dangar — Portfolio

A black-and-silver portfolio focused on software, AI, and open source. Built with Next.js, TypeScript, and Motion. Self-hosted Bodoni Moda gives the name its sculptural serif silhouette; bold italic Barlow Condensed carries the headings, with Space Grotesk for body copy.

## Develop

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Node.js 20.9 or newer is required. The dev server accepts local network connections; use `npx next dev --hostname 127.0.0.1` to limit access to this computer.

```sh
npm run typecheck
npm run build
npm start
```

The home page and seven project pages are prerendered. Use `package-lock.json` for reproducible installs.

## Content

- `src/data/profile.ts`: biography, interests, and identity.
- `src/data/contributions.ts`: selected merged upstream contributions with direct pull-request links. Verify status on GitHub before adding a contribution.
- `src/data/projects.ts`: curated projects, repository/live links, verified technologies, and project writing. `featured` selects the main grid.
- `src/data/experience.ts`: roles shown in the expandable experience section.
- `src/data/education.ts`: university, program, and dates.
- `src/data/editorial.ts`: hero, section, and contact copy.
- `src/data/socials.ts`: contact email and social destinations. Header/footer links are also defined in their components.

Project routes and next-project navigation are generated from project data. Only include technologies and claims supported by the actual project. No counters, invented endorsements, or placeholder links are used.

## Visual system

Chrome artwork runs throughout the site: a reflective sculpture in the hero, an organic metallic lattice in open source and about, and asymmetric stars in work and contact. These original rendered images are served locally through Next Image. They require no WebGL runtime. A small pointer-driven movement respects reduced-motion preferences. The sculpture is decorative artwork, not a portrait of Khushal. See [ART-DIRECTION.md](ART-DIRECTION.md) for assets, generation prompts, and typography details.

Project covers are original editorial artwork, rather than product screenshots. The Astroboat moon uses NASA’s Scientific Visualization Studio imagery from [Moon Phase and Libration, 2026](https://svs.gsfc.nasa.gov/5587/), stored in `public/images/moon-nasa.jpg`. Credit: NASA’s Scientific Visualization Studio; lunar terrain data from LRO.

Mobile navigation supports Escape, a focus loop, background inertness, and scroll locking. Contact links work without a backend; the copy-email button reports clipboard failures and keeps the mailto link available.

## Deployment

The existing Vercel project is connected to `khushalx/portfolio-main-`. Its public portfolio is https://khushaldangar.vercel.app. Build with `npm run build` using Vercel’s default Next.js settings.

Canonical metadata, Open Graph URLs, robots, and the sitemap default to the public portfolio domain. Set `NEXT_PUBLIC_SITE_URL` before building if deploying on another domain. The app has no database or secret API keys.

## Verification

Production build and TypeScript checks, browser checks at desktop and mobile widths, project routes, mobile navigation, contact actions, and metadata are used to verify this redesign. No Lighthouse score is claimed.
