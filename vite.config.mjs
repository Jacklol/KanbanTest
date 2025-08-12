import path from 'node:path';

import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';
import { defineConfig, transformWithEsbuild } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import svgr from 'vite-plugin-svgr';

import UnusedFiles from 'vite-plugin-unused-files';

const aliases = {
  '@': path.resolve(__dirname, 'src/'),
  '@actions': path.resolve(__dirname, 'src/actions'),
  '@api': path.resolve(__dirname, 'src/api'),
  '@utils': path.resolve(__dirname, 'src/new-architecture/utils'),
  '@colors': path.resolve(__dirname, 'src/new-architecture/theme/colors'),
  '@assets': path.resolve(__dirname, 'src/assets'),
  '@components': path.resolve(__dirname, 'src/components'),
  '@constants': path.resolve(__dirname, 'src/constants'),
  '@data': path.resolve(__dirname, 'src/data'),
  '@helpers': path.resolve(__dirname, 'src/helpers'),
  '@hooks': path.resolve(__dirname, 'src/hooks'),
  '@pages': path.resolve(__dirname, 'src/pages'),
  '@reducers': path.resolve(__dirname, 'src/reducers'),
  '@selectors': path.resolve(__dirname, 'src/selectors'),
  '@store': path.resolve(__dirname, 'src/store'),
  '@styles': path.resolve(__dirname, 'src/styles'),
  '@types': path.resolve(__dirname, 'src/types'),
};

export default defineConfig({
  root: './',
  base: './',
  publicDir: 'public',
  build: {
    rollupOptions: {
      output: {
        entryFileNames: '[name].[hash].js',
        chunkFileNames: '[name].[hash].js',
        assetFileNames: '[name].[hash].[ext]',
      },
    },
  },
  server: {
    port: 3003,
    host: true,
  },
  plugins: [
    // visualizer({
    //   open: true,
    //   filename: 'dist/stats.html',
    //   gzipSize: true,
    //   brotliSize: true,
    // }),
    // UnusedFiles({
    //   include: ['src/**/*'],
    //   exclude: ['**/*.test.*', '**/*.spec.*', 'src/**/icons/**', '**/index.{js,jsx,ts,tsx}'],
    //   alias: aliases,
    //   dryRun: true,
    //   failOnUnused: false,
    // }),

    {
      name: 'treat-js-files-as-jsx',
      async transform(code, id) {
        if (!/src\/.*\.js$/.test(id)) return null;
        return transformWithEsbuild(code, id, {
          loader: 'jsx',
          jsx: 'automatic',
        });
      },
    },
    react({
      babel: {
        compact: true,
      },
    }),
    svgr(),
    VitePWA({
      registerType: 'autoUpdate',
      strategies: 'injectManifest',
      srcDir: 'src/service-worker',
      filename: 'sw.js',
      devOptions: {
        enabled: true,
        type: 'module',
      },
      manifest: {
        name: 'dev.booking.fishing',
        short_name: 'dev.booking.fishing',
        icons: [
          { src: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
        ],
        screenshots: [
          {
            src: '/mobile.png',
            sizes: '756x1626',
            type: 'image/png',
            form_factor: 'narrow',
          },
          {
            src: '/desktop.png',
            sizes: '3420x1962',
            type: 'image/png',
            form_factor: 'wide',
          },
        ],
        theme_color: '#ffffff',
        background_color: '#ffffff',
        display: 'standalone',
      },
      injectManifest: {
        maximumFileSizeToCacheInBytes: 20 * 1024 * 1024,
      },
      // workbox: {
      //   cleanupOutdatedCaches: true,
      //   clientsClaim: true,
      //   skipWaiting: true,
      //   globPatterns: ['**/*.{js,css,html,png,svg,ico,woff2}'],
      // },
    }),
  ],
  build: {
    target: 'es2020',
    minify: 'esbuild',
    cssCodeSplit: true,
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react')) return 'vendor_react';
            return 'vendor';
          }
        },
      },
    },
  },
  optimizeDeps: {
    force: true,
    esbuildOptions: {
      loader: {
        '.js': 'jsx',
      },
    },
  },

  resolve: {
    alias: aliases,
  },
});
