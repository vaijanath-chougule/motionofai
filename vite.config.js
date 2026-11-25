import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

// Reuse the hosting rules for prerendered pages in the local production preview.
function prerenderedPreviewRoutes() {
  return {
    name: 'wenilo-prerendered-preview-routes',
    configurePreviewServer(server) {
      const rulesPath = resolve(server.config.root, server.config.build.outDir, '_redirects');
      const rewrites = new Map();
      for (const line of readFileSync(rulesPath, 'utf8').split(/\r?\n/)) {
        const [from, to, status] = line.trim().split(/\s+/);
        if (status === '200' && from.startsWith('/') && !from.includes('*') && to.startsWith('/')) {
          rewrites.set(from, to);
        }
      }
      server.middlewares.use((request, _response, next) => {
        const url = new URL(request.url, 'http://localhost');
        const target = rewrites.get(url.pathname);
        if (target) request.url = target + url.search;
        next();
      });
    },
  };
}


// Manual chunking keeps the heavy 3D + animation libs out of the initial bundle
// so the hero paints fast (Lighthouse) while Three.js loads on demand.
export default defineConfig({
  plugins: [react(), prerenderedPreviewRoutes()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    modulePreload: { polyfill: true },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('three') || id.includes('@react-three')) return 'three-vendor';
            if (id.includes('gsap')) return 'gsap-vendor';
            if (id.includes('lenis')) return 'lenis-vendor';
            if (id.includes('react-router')) return 'router-vendor';
            if (id.includes('react') || id.includes('scheduler')) return 'react-vendor';
          }
        },
      },
    },
  },
  server: {
    host: true,
  },
  // Build-time prerender — scripts/prerender.mjs reads the built
  // dist-ssr/entry-server.js and emits per-route dist/<path>/index.html
  // files. `noExternal` forces Vite to bundle the listed packages
  // (their CJS or subpath exports break Node's ESM resolver in an SSR
  // load) so the SSR module loads cleanly.
  ssr: {
    noExternal: [
      'gsap',
      'framer-motion',
      'lenis',
      'react-calendly',
      'react-icons',
      'lucide-react',
    ],
  },
});
