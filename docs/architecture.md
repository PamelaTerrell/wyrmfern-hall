# Architecture

## Current application

Next.js App Router owns routing and metadata. Server Components render the homepage, layout, and Vault route wrapper. Client Components power the Secret Passage and Vault. The homepage uses Tailwind utilities and the Vault uses route-local CSS. Next.js Cache Components and Partial Prefetching are enabled.

The Vault at `/lantern-vault` is a story discovery. The star passes a short-lived URL marker, which the Vault clears after entry, and the browser stores an entrance flag in session storage when available. Without storage, the marker grants entry for the current visit. Puzzle progress is in memory and resets on refresh. The story gate provides no security boundary. The Vault remains crawlable so crawlers can read its `noindex, nofollow` directive. The sitemap lists the homepage, Great Hall, estate map, four school pages, Sleeping Garden adventure, and three family resources.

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

## Phase III adventure

The public route is `/schools/lantern/adventures/the-mystery-of-the-sleeping-garden`. This first school-specific adventure has three nested resource pages at `family-guide`, `journal`, and `experiment`. All four routes use self-referencing canonical URLs, page-specific metadata, and `index, follow`, and all four appear in the sitemap. The adventure and resources are free. Independent adventure URLs remain an option for adventures shared by multiple schools.

The [adventure catalog](../src/content/adventures/index.ts) resolves the stable IDs in the school catalog. The [typed record](../src/content/adventures/sleeping-garden.ts) supplies the introduction, chapter narratives, science diagrams, vocabulary, evidence, investigations, achievement, and resource links. To add another adventure, define a record with unique chapter and investigation IDs and three choices per investigation. Supply evidence-specific feedback, two hints from general to specific, and an explanation. Connect the record to a school and an approved route. The adventure player can render the same content shape, while subject-specific resource pages can use the shared print layout.

Server pages provide route metadata, artwork links, and family resources. After hydration, the client player restores the current position and completed investigation IDs from `sessionStorage` under `wyrmfern:adventure:<adventure-id>`. Version 1 stores `version`, `position` (letter, chapter ID, or completion), and `solved` (unique investigation IDs). A record must use known IDs, include all discoveries required to reach its position, and contain no discoveries beyond the first unfinished chapter. All investigations must be solved before the achievement appears. Invalid or outdated records start over. Unavailable storage leaves the player usable in memory. Replay clears the saved record. Answer selections, hints, journal responses, and certificate names stay out of storage. The player has no answer submission endpoint or telemetry.

The completion certificate overlays an optional local name on the approved artwork. It uses the original PNG for printing and an AVIF at screen sizes. The blank print button suppresses the overlay. Named print styles isolate the certificate on one landscape sheet, and the family guide, journal, and experiment print without navigation or controls. Certificate names clear on refresh and replay.

The seven new original PNGs are listed in [the checksum manifest](phase-iii-artwork.sha256). From the repo root, run `shasum -a 256 -c docs/phase-iii-artwork.sha256`. The adventure uses the same four scene widths and original PNG fallback as the academy pages. The full-width certificate AVIF uses quality 85 to preserve lettering.

## Phase IV-B estate map

The Great Hall links to the public map at `/estate-map`. The map uses a self-referencing canonical, the estate illustration for social sharing, and `index, follow`. The Lantern Vault remains excluded from the sitemap.

Add future landmarks to the [typed estate catalog](../src/content/estate.ts) with a stable ID, name, description, and coordinates given as percentages from the top-left corner of the uncropped illustration. Check placement at desktop and tablet widths. A future destination has no link. To open it, set its status to `available` and provide the existing route and entrance label. The catalog supplies both the map overlay and directory, so a new landmark needs no separate interface. Keep the Lantern Vault out of the catalog.

The route renders the shared `AcademyArtwork` with an original PNG fallback. The client explorer holds only the current selection in memory. Its marker layer aligns with the image box at the original 3:2 aspect ratio. The directory remains available at every width and with failed imagery. The [estate artwork manifest](phase-iv-b-artwork.sha256) records the source PNG. The AVIF widths are 480, 800, 1200, and 1536 pixels.

## Phase IV-C guardians and traditions

The [guardian catalog](../src/content/guardians.ts) defines stable guardian IDs and section slugs, school association, portrait, authored content, and links to existing destinations. Refer to guardians by ID when future adventure content needs a character reference. The Great Hall and school introductions read the same records as the guardian profiles. The traditions page reuses Aurevandor’s founding history and reads the approved traditions and Promise from a [separate content module](../src/content/traditions.ts).

Both pages are server-rendered at `/guardians` and `/traditions`, with native links to guardian headings and no new client state, collection, or persistence. They use self-referencing production canonicals and `index, follow`, and appear in the thirteen-page public sitemap. Portrait delivery uses 480, 800 and 1086 pixel AVIFs. The council scene uses 480, 800, 1200 and 1671 pixels. Shared artwork preserves the aspect ratio and original PNG fallback. Below-the-fold portraits load lazily. Run `shasum -a 256 -c docs/official-artwork.sha256` to verify all 24 approved originals.

## Phase IV-D · Missing Seeds

Adventure 002 is authored in `src/content/adventures/missing-seeds.ts`. The Fernling shelf and Fernwyn’s profile link to the same route. The shared player displays one investigation per step for early readers. The first four chapters contain seven steps, and completion displays Chapter V and the certificate. The Sleeping Garden retains its chapter-based navigation and existing saved positions.

Each adventure uses its own version 1 session record under `wyrmfern:adventure:<adventure-id>`. Missing Seeds uses the investigation ID as the saved position, plus the existing letter and completion positions. The validator checks the order in which discoveries unlock. The Fernling shelf reads that same validated record to show a continuation link. Counting interactions, choices, hints and the optional certificate name stay in memory. Replay clears only the current adventure record.

The activity types cover exact counting, comparison, illustrated choice, repeated patterns and sequencing. Deterministic figures are shared by the player and printable activity book. The certificate reuses the shared print controls with the Fernling name-line geometry and an accessible transcript. The activity book, experiment and family guide use the shared resource layout. All four routes use self-referencing production canonicals and `index, follow`, and appear in the public sitemap.

The [official artwork manifest](official-artwork.sha256) records all 32 original PNGs. Eight Fernling originals use their native aspect ratios and the established AVIF widths of 480, 800, 1200 and native width. The illustrated letter and certificate retain their lettering. The certificate prints the original PNG.

## Phase IV-E · The Riddle of the Ancient Clock

Adventure 003 uses the shared catalog, player, hints, feedback, certificate and printable resource wrappers. The Wyrmkeeper school shelf and Thornevale’s profile use the catalog’s common route. Four investigation chapters contain eight steps, and completion is Chapter V. The adventure, paper journal, experiment and family guide have unique metadata with self-referencing production canonicals and `index, follow`. All four routes appear in the twenty-one-page public sitemap.

The pure [clockwork math module](../src/content/adventures/clockwork-math.ts) supplies analog clock angles, time conversion, signed gear displacement and elapsed-time pendulum motion. Readable SVG diagrams are shared with the journal. The ideal gear pair uses a 12-tooth driver, compatible simplified profiles, pitch radii proportional to teeth and center spacing equal to the sum of pitch radii. Driven displacement is −driver displacement × driver teeth ÷ driven teeth. The displayed ratio uses driven teeth ÷ driver teeth. The model omits backlash, friction, loads and deformation.

The pendulum lab displays calculated periods before any animation. It uses T = 2π√(L/g) with g = 9.81 m/s² and θ(t) = θ₀ cos(√(g/L)t) from an 8° release, with length in meters. A user-controlled frame loop tracks elapsed time, pauses in a hidden tab, and is cleaned up when leaving the chapter. Static numerical results and quarter-second snapshots are available with reduced motion. The physical experiment has its own ungated virtual lab. Run `node --experimental-strip-types --test tests/clockwork-math.test.mjs` using the project’s Node 22 environment.

The version 1 session record follows the established schema. Only the adventure position and completed IDs accompany the version. Laboratory settings, measurements, answers, hints, journal responses and optional certificate names stay out of storage and network requests. Replay clears the Wyrmkeeper key alone. Achievement requires all eight discoveries.

The [artwork manifest](official-artwork.sha256) records all 40 original PNGs. The eight clockwork scenes use the shared artwork component with AVIF widths of 480, 800, 1200 and the native width. Their original PNGs remain the fallbacks, and the certificate uses its PNG for printing. Verify with `shasum -a 256 -c docs/official-artwork.sha256`.

## Phase IV-F · The Mystery of the Wandering Stars

Adventure 004 uses the shared catalog, school and guardian links, player, certificate, and print layout. Five chapters contain ten investigation steps. Celestara’s closing words follow the last investigation within Chapter V. Each of the four Astral routes has unique metadata, a self-referencing production canonical, and `index, follow`. All four routes appear in the twenty-five-page public sitemap.

The [orbital math module](../src/content/adventures/orbital-math.ts) defines Earth and Mars reference periods and circular, coplanar motion. Both laboratories display positions computed from θ = θ₀ + 2πt/P, with time and period in days. They exaggerate rendered body diameters and use one scale for orbital distance. Starting positions are illustrative. Time-based playback is user initiated, pauses when hidden and resets on unmount. Static inspection is available independently of playback.

The retrograde model puts Earth between the Sun and Mars on day zero. The Earth-to-Mars sightline comes from the difference of their position vectors. Longitude uses atan2(y,x). The angular rate uses the derivative (x·vᵧ − y·vₓ)/(x² + y²), converted to degrees per day. A rate within ±0.02° per day is labeled nearly stationary. Continuous longitude is unwrapped around adjacent samples for the chart. With the documented parameters the stationary transitions fall at approximately −36.36 and +36.36 days. The one-dimensional coplanar chart cannot show an actual two-dimensional sky loop.

The version 1 session record remains limited to the position, completed investigation IDs and version under a separate Astral key. Lab parameters, answers, hints, observations, journal responses and certificate names remain outside storage and network requests. The optional night project uses paper and includes an indoor alternative. No location access is required.

The [official artwork manifest](official-artwork.sha256) includes all 48 approved originals. Astral artwork uses 480, 800, 1200 and native-width AVIFs with original PNG fallbacks. The certificate prints the original PNG. Run `node --experimental-strip-types --test tests/*.test.mjs` and `shasum -a 256 -c docs/official-artwork.sha256`.

Local verification covers the analytic rate against wrap-safe differences, direction changes at both stationary points, a synodic period of about 779.88 days, and frame-rate-independent elapsed time. Automated Chrome checks compare rendered positions, the sightline and chart marker with the numeric model. The checks exercise keyboard and touch controls, reduced motion, progress in all four adventures, and blocked storage and imagery. Captured network requests verify local delivery. Print verification uses browser PDFs in Letter and A4. Physical devices, printers, spoken screen readers, family timing and independent educational review remain open.

## Verification before release

Run lint, TypeScript, and a production build. Use the production server to verify responsive artwork, passage entry with and without storage, direct Vault navigation, puzzles, explanations, hints, progress, completion, replay, and keyboard focus. Check route metadata, crawler directives, sitemap contents, and browser network activity. Document the hosting workflow once it is confirmed.
