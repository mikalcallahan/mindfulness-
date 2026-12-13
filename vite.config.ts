/// <reference types="vitest" />

import { defineConfig } from 'vite';
import analog from '@analogjs/platform';
import { pages, siteOrigin } from './src/app/site';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  build: {
    target: ['es2020'],
  },
  resolve: {
    mainFields: ['module'],
  },
  plugins: [
    analog({
      content: {
        highlighter: 'prism',
        prismOptions: {
          additionalLangs: ['md']
        }
      },
      prerender: {
        routes: Object.keys(pages),
        sitemap: { host: siteOrigin },
      },
      nitro: {
        routeRules: {
          '/about': { redirect: { to: '/', statusCode: 301 } },
          '/assets/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
        },
        compressPublicAssets: true,
      },
    }),
  ],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['src/test-setup.ts'],
    include: ['**/*.spec.ts'],
    reporters: ['default'],
  },
}));
