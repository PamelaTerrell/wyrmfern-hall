# Wyrmfern Hall

**A little wonder. A world of learning.**

Wyrmfern Hall is an original educational fantasy world for children. The Great Hall and four schools are open for exploration. Lantern School offers The Mystery of the Sleeping Garden, a free life science adventure with three family resources. The Lantern Vault is a hidden adventure with three reasoning challenges, hints, explanations, and a Lantern Keeper achievement.

## Local development

Use npm and Node.js 22 (verified with 22.17.1).

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000) and choose **Enter Wyrmfern Hall** to visit the four schools. To enter the Vault, use the star beneath the homepage artwork.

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
| `/` | [Public entrance and responsive hero](src/app/page.tsx) |
| Secret Passage | [Star interaction](src/components/SecretPassage.tsx) |
| `/lantern-vault` | [Hidden adventure](src/app/lantern-vault/page.tsx) and [player](src/app/lantern-vault/vault.tsx) |
| `/great-hall` | [Academy navigation](src/app/great-hall/page.tsx) |
| `/schools/[school]` | [School route](src/app/schools/%5Bschool%5D/page.tsx) and [school catalog](src/content/schools.ts) |
| `/schools/lantern/adventures/the-mystery-of-the-sleeping-garden` | [Free public adventure](https://www.wyrmfernhall.com/schools/lantern/adventures/the-mystery-of-the-sleeping-garden) and its family guide, journal, and experiment. Enter from Lantern School or open the route directly. |
| Site and public-page metadata | [SEO definitions](src/app/seo.ts) |
| `/robots.txt` and `/sitemap.xml` | [Crawler rules](src/app/robots.ts) and [sitemap](src/app/sitemap.ts) |
| `/icon.png` and hero artwork | [App icon](src/app/icon.png) and [public images](public/images) |

## Project guides

- [World Bible](docs/world-bible.md)
- [Educational philosophy](docs/educational-philosophy.md)
- [Product roadmap](docs/product-roadmap.md)
- [Design system](docs/design-system.md)
- [Architecture](docs/architecture.md)
- [Phase III source artwork checksums](docs/phase-iii-artwork.sha256)
