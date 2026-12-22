import { defineConfig } from 'astro/config';

// Site 100 % statique : `npm run build` produit ./dist, servi par Cloudflare (Workers assets ou Pages).
export default defineConfig({
  site: 'https://www.sembresjero.me',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
