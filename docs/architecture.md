# Architecture

## Current application

Next.js App Router owns routing and metadata. Server Components render the homepage, layout, and Vault route wrapper. Client Components power the Secret Passage and Vault. The homepage uses Tailwind utilities and the Vault uses route-local CSS. Next.js Cache Components and Partial Prefetching are enabled.

The Vault at `/lantern-vault` is a story discovery. The star passes a short-lived URL marker, which the Vault clears after entry, and the browser stores an entrance flag in session storage when available. Without storage, the marker grants entry for the current visit. Puzzle progress is in memory and resets on refresh. The story gate provides no security boundary. The Vault remains crawlable so crawlers can read its `noindex, nofollow` directive. The sitemap lists the homepage, Great Hall, and four school pages.

There is no application analytics integration or persisted learning record. Keep the experience free of unnecessary collection of children's personal information, including birth dates. Hosting settings and network behavior should be checked separately when deployment is reviewed.

## Phase II academy navigation

The homepage entrance links to the Great Hall at `/great-hall`, which links to `/schools/fernling`, `/schools/lantern`, `/schools/wyrmkeeper`, and `/schools/astral`. The school route uses `generateStaticParams` to prerender the catalog slugs. A [school-only proxy](../src/proxy.ts) checks unknown slugs against the same catalog and returns an HTTP 404 before Cache Components can stream a page shell. The routes render on the server and share an academy masthead, responsive artwork component, and design styles. Native links power navigation and desktop doorways. The six public pages have individual canonical URLs, share images, and `index, follow` directives through the shared [metadata builder](../src/app/seo.ts).

The ordered [school catalog](../src/content/schools.ts) provides stable IDs, route slugs, identity, suggested ages, editorial copy, artwork, accent colors, subject labels, and future adventure references. Keep the presentation independent of those records. Add an approved school record to extend navigation and static generation together. Current subject labels describe planned opportunities. When detailed adventures are approved, represent them in separate typed records linked by stable IDs. Add subject identifiers or fields for difficulty, objectives, and homeschool resources as their content is developed.

### Image delivery

The ten approved PNGs under `public/images/` are source artwork and browser fallbacks. [AcademyArtwork](../src/components/academy/artwork.tsx) selects responsive AVIF files from `public/images/academy/` via native `picture` and `sizes`. The component reserves source dimensions and prioritizes the main scene. Crest widths are 160 and 384 pixels. Scene widths are 480, 800, 1200, and the original width. Each school page loads its own scene and crest plus the shared institutional crest.

Generate delivery files from a copy in memory with the existing Sharp dependency bundled with Next.js. Resize by width alone and encode AVIF at quality 76, effort 5, and 4:4:4 chroma. Use the filename pattern `<source-stem>-<width>.avif` in the academy directory. Spot-check lettering and color and confirm the original PNG checksums before and after generation. The AVIF samples preserved more colored edge detail at smaller file sizes than the WebP trial encodes. The original PNG serves browsers that do not select AVIF.

## Approved direction

- Keep adventure content in version-controlled TypeScript modules. Start with small, typed records and one module per adventure when the pilot needs them. Useful fields include a stable ID and slug, school and subject references, learning objectives, story, challenges, hints, explanations, and completion copy.
- Use `/adventures/[adventure]` for future adventures. Independent adventure URLs can remain stable when school recommendations change. Keep `/lantern-vault` at its current route.
- Render catalogs and metadata on the server and keep interactive player code on the client. Prerender known public entries where appropriate. Keep drafts out of the published catalog and derive sitemap entries from public, indexable routes.
- Keep school recommendations flexible and model subjects independently so each school can support several subjects. Begin with the interaction types the pilot needs and share code once a second adventure shows what is reusable.
- Defer authentication, databases, payments, analytics, AI integrations, and external services.

## Verification before release

Run lint, TypeScript, and a production build. Use the production server to verify responsive artwork, passage entry with and without storage, direct Vault navigation, puzzles, explanations, hints, progress, completion, replay, and keyboard focus. Check route metadata, crawler directives, sitemap contents, and browser network activity. Document the hosting workflow once it is confirmed.
