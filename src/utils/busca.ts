import type { Pagina } from '@/types/regras'
import { pages, htmlDe } from '@/content'
import { escAll, norm } from './texto'

/* Busca em todas as páginas (mesmas regras de pontuação do site original). */

interface Indice { texto: string; textoN: string; tituloN: string }
let indice: Map<string, Indice> | null = null

function indexar() {
  if (indice) return indice
  indice = new Map()
  const tmp = document.createElement('div')
  for (const p of pages) {
    tmp.innerHTML = htmlDe(p)
    // separa células, itens e parágrafos e tira o "true/false" das colunas de caixa de seleção
    tmp.querySelectorAll('br').forEach((b) => b.replaceWith(' '))
    tmp.querySelectorAll('td').forEach((td) => {
      if (/^(true|false)$/i.test(td.textContent!.trim())) td.textContent = ''
    })
    tmp.querySelectorAll('p, li, td, th, tr, h2, h3, h4, h5, h6, blockquote, summary, div, button').forEach((el) => el.append(' '))
    const texto = (p.descricao + ' ' + tmp.textContent).replace(/\s+/g, ' ').trim()
    indice.set(p.slug, { texto, textoN: norm(texto), tituloN: norm(p.titulo) })
  }
  return indice
}

export const termos = (q: string) => norm(q).split(/\s+/).filter((t) => t.length > 0)

export interface Resultado { p: Pagina; trecho: string }

export function procurar(q: string): Resultado[] {
  const ts = termos(q)
  if (!ts.length) return []
  const idx = indexar()
  const out: { p: Pagina; score: number; first: number }[] = []
  for (const p of pages) {
    const ix = idx.get(p.slug)!
    let score = 0, first = -1, ok = true
    for (const t of ts) {
      const noTitulo = ix.tituloN.includes(t)
      const pos = ix.textoN.indexOf(t)
      if (!noTitulo && pos < 0) { ok = false; break }
      score += (noTitulo ? 20 : 0) + (pos >= 0 ? 1 : 0)
      if (pos >= 0 && (first < 0 || pos < first)) first = pos
    }
    if (ok) out.push({ p, score, first })
  }
  return out
    .sort((a, b) => b.score - a.score || a.p.idx - b.p.idx)
    .slice(0, 40)
    .map((r) => ({ p: r.p, trecho: trecho(idx.get(r.p.slug)!, r.first, ts) }))
}

function trecho(ix: Indice, first: number, ts: string[]) {
  const { texto, textoN } = ix
  if (first < 0) return escAll(texto.slice(0, 140)) + (texto.length > 140 ? '…' : '')
  const ini = Math.max(0, first - 50), fim = Math.min(texto.length, first + 130)
  const orig = texto.slice(ini, fim), n = textoN.slice(ini, fim)
  const ranges: [number, number][] = []
  ts.forEach((t) => { let k = n.indexOf(t); while (k >= 0) { ranges.push([k, k + t.length]); k = n.indexOf(t, k + t.length) } })
  ranges.sort((a, b) => a[0] - b[0])
  let html = '', pos = 0
  ranges.forEach(([s, e]) => { if (s < pos) return; html += escAll(orig.slice(pos, s)) + '<mark>' + escAll(orig.slice(s, e)) + '</mark>'; pos = e })
  html += escAll(orig.slice(pos))
  return (ini > 0 ? '…' : '') + html + (fim < texto.length ? '…' : '')
}

/** Destaca os termos buscados dentro do texto da página e devolve o primeiro destaque. */
export function destacar(root: HTMLElement, terms: string[]): HTMLElement | null {
  if (!terms.length) return null
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  const nodes: Text[] = []
  while (walker.nextNode()) nodes.push(walker.currentNode as Text)
  let first: HTMLElement | null = null, total = 0
  for (const node of nodes) {
    if (total > 300) break
    const txt = node.nodeValue ?? '', n = norm(txt)
    const ranges: [number, number][] = []
    terms.forEach((t) => { let k = n.indexOf(t); while (k >= 0) { ranges.push([k, k + t.length]); k = n.indexOf(t, k + t.length) } })
    if (!ranges.length) continue
    ranges.sort((a, b) => a[0] - b[0])
    const frag = document.createDocumentFragment()
    let pos = 0
    ranges.forEach(([s, e]) => {
      if (s < pos) return
      frag.appendChild(document.createTextNode(txt.slice(pos, s)))
      const mk = document.createElement('mark')
      mk.className = 'hit'
      mk.textContent = txt.slice(s, e)
      frag.appendChild(mk)
      if (!first) first = mk
      pos = e; total++
    })
    frag.appendChild(document.createTextNode(txt.slice(pos)))
    node.parentNode!.replaceChild(frag, node)
  }
  return first
}
