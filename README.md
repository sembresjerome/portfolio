# sembresjero.me

Portfolio de Jérôme Sembres : site 100 % statique en [Astro](https://astro.build), hébergé sur Cloudflare.
Le design reprend à l'identique l'ancienne version Next.js (mêmes classes Tailwind, mêmes textes).

## Développement

```bash
npm install
npm run dev        # http://localhost:8999
npm run build      # génère ./dist
npx wrangler dev   # sert ./dist comme en production (http://localhost:8787)
```

## Structure

- `src/pages/[lng]/` : pages Accueil, Projets, À propos, générées en `/fr` et `/en`
- `src/pages/index.astro` : redirection de `/` selon le cookie `i18next` puis la langue du navigateur (anglais par défaut)
- `src/pages/404.astro` : renvoie les anciennes URL sans langue (ex. `/projects`) vers la bonne version
- `src/i18n/` : traductions (JSON repris de l'ancien site) et métadonnées SEO
- `src/components/` : composants Astro, un par composant React d'origine
- `src/scripts/app.ts` : interactions (popover Contact, menu mobile, popup Compétences, vidéos au survol, toast de langue, rideau de transition)
- `public/` : polices locales, favicon, robots.txt et sitemaps, `_headers` (cache)

## Déploiement Cloudflare

**Workers (recommandé)** — configuré dans `wrangler.jsonc` :

```bash
npx wrangler login
npm run deploy
```

Puis, dans le tableau de bord Cloudflare : Workers & Pages → `sembresjero-me` → Settings → Domains & Routes → ajouter `sembresjero.me` et `www.sembresjero.me`.

**Pages (alternative)** — connecter le repo GitHub dans Workers & Pages → Create → Pages, avec :
- Build command : `npm run build`
- Output directory : `dist`
