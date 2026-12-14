/*
 * Camada de dados das regras: junta os metadados (paginas.ts) com o texto (paginas/*.md).
 * Para trocar por uma API/CMS no futuro, basta devolver o mesmo formato (Pagina[]).
 */
import type { Pagina } from '@/types/regras'
import { paginas } from './paginas'
import { renderMarkdown } from '@/lib/markdown'

const textos = import.meta.glob<string>('./paginas/*.md', { query: '?raw', import: 'default', eager: true })

export const pages: Pagina[] = paginas.map((p, idx) => ({
  idx,
  slug: p.slug,
  titulo: p.titulo || p.slug,
  icone: p.icone ?? '',
  grupo: p.grupo ?? '',
  pai: p.pai ?? '',
  descricao: p.descricao ?? '',
  oculto: !!p.oculto,
  inicio: !!p.inicio,
  md: textos[`./paginas/${p.slug}.md`] ?? '',
}))

export const bySlug = new Map(pages.map((p) => [p.slug, p]))
export const home = pages.find((p) => p.inicio) ?? pages[0]
/** Páginas visíveis, na ordem de leitura (menu e Anterior/Próximo). */
export const leitura = pages.filter((p) => !p.oculto)
export const filhos = (slug: string) => leitura.filter((k) => k.pai === slug)

const cache = new Map<string, string>()
/** HTML de uma página (gerado uma vez e guardado). */
export const htmlDe = (p: Pagina) => {
  let h = cache.get(p.slug)
  if (h == null) cache.set(p.slug, (h = renderMarkdown(p.md)))
  return h
}

/** Agrupa páginas consecutivas da mesma seção (como no menu do GitBook). */
export function emBlocos(lista: Pagina[]) {
  const blocos: { grupo: string; itens: Pagina[] }[] = []
  for (const p of lista) {
    const last = blocos[blocos.length - 1]
    if (last && last.grupo === p.grupo) last.itens.push(p)
    else blocos.push({ grupo: p.grupo, itens: [p] })
  }
  return blocos
}

/** Caminho "Seção › Página mãe" de uma página. */
export function caminho(p: Pagina) {
  const parts: Pagina[] = []
  let cur = p
  while (cur.pai && bySlug.get(cur.pai)) {
    cur = bySlug.get(cur.pai)!
    parts.unshift(cur)
  }
  return { grupo: cur.grupo, pais: parts }
}
