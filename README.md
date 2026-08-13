# Bannerama

[Live demo](https://bannerama-beta.netlify.app/)

*"rama"* is a noun suffix meaning "sight, view, spectacular display or instance of," 1824, abstracted from panorama (q.v.), ultimately from Greek *horama* "sight, spectacle, that which is seen."
https://www.etymonline.com/search?q=-rama

Bannerama is a web app for elegantly displaying display banners for client and internal team approval before packaging and shipping.

This is version 3.0 of Bannerama, evolved from a private repo on Notorious111's account. Version 2.0 lived as [HZ ad review](https://github.com/hzdg/ad-review). This release is a complete rewrite, still built on Astro.

The project is actively evolving—new campaigns and review features continue to land as needs shift.

## Demo

- **Home:** [https://bannerama-beta.netlify.app/](https://bannerama-beta.netlify.app/)
- **VW Accessories Rebate (2Q 2025):** [https://bannerama-beta.netlify.app/vw/accrebate2q2025/](https://bannerama-beta.netlify.app/vw/accrebate2q2025/)
- **BAF Industrial B2B (version 1):** [https://bannerama-beta.netlify.app/baf/baf-industrial_b2b_version1/](https://bannerama-beta.netlify.app/baf/baf-industrial_b2b_version1/)

## Project Structure

```text
/
├── public/
│   ├── ads/                    # Banner creatives by campaign
│   │   ├── ** folders of campaigns
│   ├── favicon.ico
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   └── notorious111.svg
│   ├── components/
│   │   ├── AdNavigation/
│   │   ├── Alts/
│   │   ├── DummyBrowser/
│   │   ├── Header/
│   │   ├── Suite/
│   │   └── Footer.astro
│   ├── layouts/
│   │   ├── Layout.astro
│   │   └── SuiteLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── 404.astro
│   │   ├── baf/                # BAF campaign review pages
│   │   ├── kmc/                # KMC campaign review pages
│   │   └── vw/                 # VW campaign review pages
│   └── utils/
│       ├── generateAdList/
│       └── generateAltList/
├── astro.config.mjs
├── netlify.toml
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

Banner creatives live in `public/ads/` and are loaded by the suite/review pages under `src/pages/`. Shared UI lives in `src/components/`.

## Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `bun install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |
