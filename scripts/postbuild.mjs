// Après le build : en préproduction (SITE_ENV=staging), interdit l'indexation sur tout le site.
// En production, rien n'est ajouté : impossible d'y envoyer le noindex par erreur.
import { appendFileSync } from 'node:fs';

if (process.env.SITE_ENV === 'staging') {
  appendFileSync(
    new URL('../dist/_headers', import.meta.url),
    '\n/*\n  X-Robots-Tag: noindex, nofollow, noarchive\n',
  );
  console.log('[postbuild] staging : en-tête X-Robots-Tag noindex ajouté');
}
