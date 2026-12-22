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

## Déploiement Cloudflare (Workers, assets statiques)

| Environnement | Commande | Worker | Domaine | Indexation |
| --- | --- | --- | --- | --- |
| Préprod v2 | `npm run deploy:staging` | `sembresjero-me-v2` | `v2.sembresjero.me` (protégé par Cloudflare Access) | bloquée (`X-Robots-Tag` + meta `noindex`) |
| Production | `npm run deploy` | `sembresjero-me` | `sembresjero.me` / `www` (lors de la bascule) | autorisée |

Le `noindex` n'est ajouté que par `SITE_ENV=staging` (voir `scripts/postbuild.mjs` et `src/layouts/Base.astro`) :
un build de production ne peut pas l'embarquer.

Branches : `v2` = nouvelle version en cours (préprod), `master` = site actuel (Next.js) jusqu'à la bascule.
Ne pas fusionner `v2` dans `master` avant la bascule.
