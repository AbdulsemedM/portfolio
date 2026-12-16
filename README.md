# Abdulsemed Mussema, portfolio

An app opened into its layers: the screen, the logic and the data. Built with Next.js 14, TypeScript and three.js.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build & Deploy

```bash
npm run build
npm start
```

Deploy to [Vercel](https://vercel.com) by connecting this repository.

### Environment variables (all optional)

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public URL used for canonical, Open Graph, sitemap and robots. Defaults to `https://abdulsemedm.vercel.app`. Set this when moving to a custom domain. |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 measurement ID (`G-XXXXXXX`). Analytics loads only when set. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Google Search Console verification token. |

## Project structure

- `app/` pages and styles. `layers.css` is the site, `reading.css` the article
- `components/layers/` the sections of the home page, top to bottom
- `lib/stage/` the 3D scenes: `run.ts` for the opening and the apps, `close.ts` for the ending, `models.ts` for the parts
- `data/` content: `projects.ts` (names, companies, links), `products.ts` and `showcase.ts` (wording), `experience.ts`, `resume.ts`
- `public/images/screens` straight-on app screens, `public/images/products` one 1200 x 750 picture per product

The 3D is an extra. All text is server-rendered, and without WebGL or JavaScript still pictures take its place.

## Changing things

- Add a product: an entry in `data/projects.ts`, its wording in `data/products.ts`, and a picture named after its id
- Contact details: `lib/constants.ts`
- After changing the résumé: `npm run build && npm run resume:pdf`, and check it is still one page
