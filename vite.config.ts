import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

/** Troca %SITE_URL% no index.html pela URL pública (necessária para a prévia de link). */
const siteUrl = (url: string): Plugin => ({
  name: 'fire-site-url',
  transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', url.replace(/\/$/, '')),
})

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    // No GitHub Pages o site fica em /<nome-do-repositório>/ (definido pelo workflow em VITE_BASE)
    base: env.VITE_BASE || '/',
    plugins: [react(), tailwindcss(), siteUrl(env.VITE_SITE_URL ?? '')],
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
  }
})
