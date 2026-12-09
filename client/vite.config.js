import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';

// Fills __SITE_URL__ in index.html and emits sitemap.xml + robots.txt at build time.
function seoPlugin(siteUrl) {
  const apartments = JSON.parse(fs.readFileSync(new URL('./src/data/apartments.json', import.meta.url), 'utf-8'));
  const paths = ['/', '/apartments', '/contact', ...apartments.map((a) => `/apartments/${a.id}`)];
  const today = new Date().toISOString().slice(0, 10);
  return {
    name: 'legacey-seo',
    transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl),
    generateBundle() {
      const urls = paths
        .map((p) => `  <url><loc>${siteUrl}${p}</loc><lastmod>${today}</lastmod></url>`)
        .join('\n');
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      });
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      });
    },
  };
}

export default defineConfig(({ mode, isSsrBuild }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = (env.VITE_SITE_URL || 'https://anandahomes.co.in').replace(/\/+$/, '');
  return {
    plugins: [react(), ...(isSsrBuild ? [] : [seoPlugin(siteUrl)])],
    build: {
      target: isSsrBuild ? 'esnext' : undefined,
      chunkSizeWarningLimit: 600,
      rollupOptions: {
        output: {
          manualChunks: isSsrBuild
            ? undefined
            : {
                react: ['react', 'react-dom', 'react-router-dom'],
                gsap: ['gsap'],
                swiper: ['swiper'],
              },
        },
      },
    },
    server: { port: 5173 },
  };
});
