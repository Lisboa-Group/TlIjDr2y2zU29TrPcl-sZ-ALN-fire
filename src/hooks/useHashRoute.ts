import { useCallback, useEffect, useState } from 'react'
import { home } from '@/content'

/* Rotas por hash, iguais ao site original: #/slug e #/slug#titulo (funciona no GitHub Pages sem 404). */

export interface Rota { slug: string; ancora: string; /** muda a cada navegação, mesmo para o mesmo endereço */ n: number }

function lerHash(n: number): Rota {
  let h = location.hash.replace(/^#\/?/, '')
  try { h = decodeURIComponent(h) } catch { /* mantém */ }
  const k = h.indexOf('#')
  return { slug: (k >= 0 ? h.slice(0, k) : h) || home.slug, ancora: k >= 0 ? h.slice(k + 1) : '', n }
}

export function useHashRoute() {
  const [rota, setRota] = useState(() => lerHash(0))
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    const f = () => setRota((r) => lerHash(r.n + 1))
    window.addEventListener('hashchange', f)
    return () => window.removeEventListener('hashchange', f)
  }, [])
  /** Vai para um endereço "#/slug"; se já estiver nele, processa de novo (ex.: nova busca na mesma página). */
  const ir = useCallback((href: string) => {
    if (location.hash === href) setRota((r) => lerHash(r.n + 1))
    else location.hash = href
  }, [])
  return { rota, ir }
}
