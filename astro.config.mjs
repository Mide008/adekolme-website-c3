import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://adekolme.com',
  compressHTML: true,
  devToolbar: { enabled: false },
  build: { assets: 'x', inlineStylesheets: 'never' },
  vite: { build: { sourcemap: false, assetsInlineLimit: 0 } }
});
