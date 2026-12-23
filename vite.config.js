import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  // Relative base so built assets load from the file:// scheme inside the
  // Capacitor native shell (and from any subpath when hosted on the web).
  base: './',
  build: {
    rolldownOptions: {
      output: {
        // Questions, papers, notes and libraries as separate files: they load side
        // by side, stay under the offline cache's 2 MB limit per file, and
        // returning visitors only fetch the ones that changed.
        codeSplitting: {
          groups: [
            { name: 'libraries', test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler|dexie|dexie-react-hooks)[\\/]/ },
            { name: 'notes', test: /src[\\/]data[\\/]notes[\\/]/ },
            { name: 'papers', test: /src[\\/]data[\\/]mock/ },
            { name: 'questions', test: /src[\\/]data[\\/](bank[\\/]|questions|langQuiz)/ },
          ],
        },
      },
    },
  },
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.png', 'apple-touch-icon.png'],
      manifest: {
        name: 'MYP 56',
        short_name: 'MYP 56',
        description:
          'Free MYP 4 and 5 revision: practice questions, notes and mock papers.',
        theme_color: '#f5f2ea',
        background_color: '#f5f2ea',
        display: 'standalone',
        // Relative rather than '/', so installing the PWA still works if the
        // site ends up hosted at a subpath (e.g. a GitHub Pages project page)
        // rather than a domain root.
        start_url: './',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          {
            src: 'icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
    }),
  ],
})
