# Architecture

## Current application

Next.js App Router owns routing and metadata. Server Components render the coming-soon page, layout, and Vault route wrapper. Client Components power the Secret Passage and Vault. The homepage uses Tailwind utilities and the Vault uses route-local CSS. Next.js Cache Components and Partial Prefetching are enabled.

The Vault at `/lantern-vault` is a story discovery. The star passes a short-lived URL marker, which the Vault clears after entry, and the browser stores an entrance flag in session storage when available. Without storage, the marker grants entry for the current visit. Puzzle progress is in memory and resets on refresh. The story gate provides no security boundary. The Vault remains crawlable so crawlers can read its `noindex, nofollow` directive, and the homepage is the sole sitemap entry.

There is no application analytics integration or persisted learning record. Keep the experience free of unnecessary collection of children's personal information, including birth dates. Hosting settings and network behavior should be checked separately when deployment is reviewed.

## Approved direction

- Keep adventure content in version-controlled TypeScript modules. Start with small, typed records and one module per adventure when the pilot needs them. Useful fields include a stable ID and slug, school and subject references, learning objectives, story, challenges, hints, explanations, and completion copy.
- Use `/schools/[school]` and `/adventures/[adventure]` for future public routes. Independent adventure URLs can remain stable when school recommendations change. Keep `/lantern-vault` at its current route.
- Render catalogs and metadata on the server and keep interactive player code on the client. Prerender known public entries where appropriate. Keep drafts out of the published catalog and derive sitemap entries from public, indexable routes.
- Keep school recommendations flexible and model subjects independently so each school can support several subjects. Begin with the interaction types the pilot needs and share code once a second adventure shows what is reusable.
- Defer authentication, databases, payments, analytics, AI integrations, and external services.

## Verification before release

Run lint, TypeScript, and a production build. Use the production server to verify responsive artwork, passage entry with and without storage, direct Vault navigation, puzzles, explanations, hints, progress, completion, replay, and keyboard focus. Check route metadata, crawler directives, sitemap contents, and browser network activity. Document the hosting workflow once it is confirmed.
