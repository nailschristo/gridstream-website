import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
// Build pipeline (see package.json "build"):
//   vite build                       -> dist/        client bundle, route chunks
//   vite build --ssr ... dist/server -> dist/server/  render entry (temporary)
//   node scripts/prerender.mjs       -> static HTML per route + sitemap + _redirects
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
  ssr: {
    // Bundle this CJS package into the server build so Node can import it.
    noExternal: ['react-helmet-async'],
  },
})
