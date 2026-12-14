import { blockText, type FlatRule } from './rules'

/** Remove acentos e normaliza caixa — "punição" encontra "PUNICAO". */
export const normalize = (s: string) =>
  s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim()

export interface SearchDoc {
  rule: FlatRule
  code: string
  title: string
  content: string
}

export const buildIndex = (rules: FlatRule[]): SearchDoc[] =>
  rules.map((rule) => ({
    rule,
    code: normalize(rule.code),
    title: normalize(rule.title),
    content: normalize([rule.summary ?? '', ...rule.body.map(blockText), ...(rule.tags ?? [])].join(' ')),
  }))

export interface SearchHit {
  rule: FlatRule
  score: number
  matchedIn: Array<'code' | 'title' | 'content'>
}

/**
 * Busca com pontuação por campo: código > título > conteúdo.
 * Sem dependências; suficiente para algumas centenas de regras.
 * Se o volume crescer, trocar por MiniSearch/FlexSearch mantendo a assinatura.
 */
export function search(index: SearchDoc[], rawQuery: string, limit = 20): SearchHit[] {
  const q = normalize(rawQuery)
  if (!q) return []
  const terms = q.split(/\s+/).filter(Boolean)

  const hits: SearchHit[] = []
  for (const doc of index) {
    let score = 0
    const matchedIn = new Set<SearchHit['matchedIn'][number]>()

    if (doc.code === q) { score += 1000; matchedIn.add('code') }
    else if (doc.code.startsWith(q)) { score += 400; matchedIn.add('code') }

    let allTermsFound = true
    for (const t of terms) {
      let found = false
      if (doc.title.includes(t)) { score += doc.title.startsWith(t) ? 60 : 40; matchedIn.add('title'); found = true }
      if (doc.content.includes(t)) { score += 10; matchedIn.add('content'); found = true }
      if (!found && !matchedIn.has('code')) allTermsFound = false
    }
    if (!allTermsFound || score === 0) continue
    if (doc.rule.severity === 'grave') score += 2
    hits.push({ rule: doc.rule, score, matchedIn: [...matchedIn] })
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, limit)
}

/** Divide um texto em partes para destacar termos (<mark>) sem dangerouslySetInnerHTML. */
export function highlight(text: string, rawQuery: string): Array<{ text: string; match: boolean }> {
  const terms = normalize(rawQuery).split(/\s+/).filter((t) => t.length > 1)
  if (!terms.length) return [{ text, match: false }]
  const norm = normalize(text)
  const marks = new Array(text.length).fill(false)
  for (const t of terms) {
    let i = norm.indexOf(t)
    while (i !== -1) { for (let k = i; k < i + t.length; k++) marks[k] = true; i = norm.indexOf(t, i + t.length) }
  }
  const parts: Array<{ text: string; match: boolean }> = []
  for (let i = 0; i < text.length; i++) {
    const last = parts[parts.length - 1]
    if (last && last.match === marks[i]) last.text += text[i]
    else parts.push({ text: text[i], match: marks[i] })
  }
  return parts
}

/** Trecho do texto ao redor do primeiro termo encontrado (para resultados). */
export function snippet(text: string, rawQuery: string, radius = 70): string {
  const terms = normalize(rawQuery).split(/\s+/).filter((t) => t.length > 1)
  const norm = normalize(text)
  let at = -1
  for (const t of terms) { const i = norm.indexOf(t); if (i !== -1 && (at === -1 || i < at)) at = i }
  if (at === -1) return text.length > radius * 2 ? text.slice(0, radius * 2).trimEnd() + '…' : text
  const start = Math.max(0, at - radius)
  const end = Math.min(text.length, at + radius)
  return (start > 0 ? '…' : '') + text.slice(start, end).trim() + (end < text.length ? '…' : '')
}
