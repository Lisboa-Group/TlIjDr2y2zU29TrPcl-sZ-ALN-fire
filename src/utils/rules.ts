import type { Category, ContentBlock, Rule, Rulebook, Subcategory } from '@/types/rules'

export interface FlatRule extends Rule {
  category: Pick<Category, 'id' | 'slug' | 'code' | 'title' | 'order'>
  subcategory: Pick<Subcategory, 'id' | 'code' | 'title'>
  /** Posição global — base para anterior/próxima. */
  index: number
}

export const sortCategories = (cats: Category[]) => [...cats].sort((a, b) => a.order - b.order)

/** Achata o regulamento em ordem de leitura. */
export function flattenRules(book: Rulebook): FlatRule[] {
  const out: FlatRule[] = []
  for (const c of sortCategories(book.categories)) {
    for (const s of c.subcategories) {
      for (const r of s.rules) {
        out.push({
          ...r,
          category: { id: c.id, slug: c.slug, code: c.code, title: c.title, order: c.order },
          subcategory: { id: s.id, code: s.code, title: s.title },
          index: out.length,
        })
      }
    }
  }
  return out
}

export const countRules = (c: Category) => c.subcategories.reduce((n, s) => n + s.rules.length, 0)

/** Âncora de subcategoria: "GR-01". Âncora de regra: o próprio código "GR-01.01". */
export const subAnchor = (c: Pick<Category, 'code'>, s: Pick<Subcategory, 'code'>) => `${c.code}-${s.code}`

export const categoryHref = (slug: string) => `/regras/${slug}`
export const ruleHref = (r: Pick<FlatRule, 'code' | 'category'>) => `/regras/${r.category.slug}#${r.code}`

/** Categoria anterior e próxima na ordem do regulamento. */
export function getCategoryNeighbors(book: Rulebook, slug: string) {
  const cats = sortCategories(book.categories)
  const i = cats.findIndex((c) => c.slug === slug)
  return { prev: i > 0 ? cats[i - 1] : undefined, next: i >= 0 ? cats[i + 1] : undefined }
}

export const blockText = (b: ContentBlock) =>
  b.type === 'list' ? b.items.join(' ') : b.type === 'callout' ? `${b.title ?? ''} ${b.text}` : b.text

export const ruleText = (r: Rule) => [r.summary ?? '', ...r.body.map(blockText)].join(' ').replace(/\s+/g, ' ').trim()
