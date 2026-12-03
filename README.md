# Khushal Dangar — Portfolio

A black-and-silver portfolio focused on software, AI, and open source. Built with Next.js, TypeScript, Motion, Three.js, and React Three Fiber. Typography is self-hosted Instrument Sans and Space Grotesk.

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

The hero uses a procedural chrome torus knot with a locally generated reflection environment. It has no external model, HDR, or image dependency. WebGL is lazy loaded, continuous rendering pauses offscreen or in hidden tabs, and DPR is capped at 1.5. Reduced-motion preferences use a static frame and disable smooth scrolling and transitions. CSS metallic rings remain as a fallback for unsupported or lost graphics contexts.

Project covers are original editorial artwork, rather than product screenshots. The Astroboat moon uses NASA’s Scientific Visualization Studio imagery from [Moon Phase and Libration, 2026](https://svs.gsfc.nasa.gov/5587/), stored in `public/images/moon-nasa.jpg`. Credit: NASA’s Scientific Visualization Studio; lunar terrain data from LRO.

Mobile navigation supports Escape, a focus loop, background inertness, and scroll locking. Contact links work without a backend; the copy-email button reports clipboard failures and keeps the mailto link available.

## Deployment

The existing Vercel project is connected to `khushalx/portfolio-main-`. Its public portfolio is https://khushaldangar.vercel.app. Build with `npm run build` using Vercel’s default Next.js settings.

Canonical metadata, Open Graph URLs, robots, and the sitemap default to the public portfolio domain. Set `NEXT_PUBLIC_SITE_URL` before building if deploying on another domain. The app has no database or secret API keys.

## Verification

Production build and TypeScript checks, browser checks at desktop and mobile widths, project routes, mobile navigation, contact actions, and metadata are used to verify this redesign. No Lighthouse score is claimed. Procedural rendering may vary across GPUs; measure performance on real mobile devices when needed.
