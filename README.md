# Wyrmfern Hall

**A little wonder. A world of learning.**

Wyrmfern Hall is an original educational fantasy world for children. The site currently includes a coming-soon homepage and the Lantern Vault, a hidden adventure with three reasoning challenges, hints, explanations, and a Lantern Keeper achievement.

## Local development

Use npm and Node.js 22 (verified with 22.17.1).

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To enter the Vault, use the star beneath the homepage artwork.

```sh
npm run lint
npm exec -- tsc --noEmit --incremental false
npm run build
npm start
```

The project uses the Next.js App Router, React, TypeScript, Tailwind CSS, and route-local CSS. Read the installed Next.js guides referenced in [AGENTS.md](AGENTS.md) before changing framework code.

## Routes and source

| Route or area | Source |
| --- | --- |
| `/` | [Coming-soon page and responsive hero](src/app/page.tsx) |
| Secret Passage | [Star interaction](src/components/SecretPassage.tsx) |
| `/lantern-vault` | [Hidden adventure](src/app/lantern-vault/page.tsx) and [player](src/app/lantern-vault/vault.tsx) |
| Site and homepage metadata | [SEO definitions](src/app/seo.ts) |
| `/robots.txt` and `/sitemap.xml` | [Crawler rules](src/app/robots.ts) and [sitemap](src/app/sitemap.ts) |
| `/icon.png` and hero artwork | [App icon](src/app/icon.png) and [public images](public/images) |

## Project guides

- [World Bible](docs/world-bible.md)
- [Educational philosophy](docs/educational-philosophy.md)
- [Product roadmap](docs/product-roadmap.md)
- [Design system](docs/design-system.md)
- [Architecture](docs/architecture.md)
