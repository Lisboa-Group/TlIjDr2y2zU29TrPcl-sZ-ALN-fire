/**
 * Modelo de conteúdo do regulamento.
 * Independente de apresentação e de origem (arquivo local, API ou CMS).
 */

export type Severity = 'normal' | 'attention' | 'grave'

export type CalloutKind = 'note' | 'warning' | 'exception'

/** Blocos de conteúdo ricos, renderizados por um único componente. */
export type ContentBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'list'; ordered?: boolean; items: string[] }
  | { type: 'callout'; kind: CalloutKind; title?: string; text: string }

export interface Rule {
  /** ID estável e imutável (usado em URL, links e histórico). */
  id: string
  /** Código de referência exibido ao jogador. Ex.: "GR-01.03". */
  code: string
  title: string
  summary?: string
  body: ContentBlock[]
  severity: Severity
  /** Regras de destaque aparecem na Home e ganham marcação visual. */
  featured?: boolean
  tags?: string[]
  /** IDs de regras relacionadas. */
  related?: string[]
  updatedAt?: string // ISO 8601
}

export interface Subcategory {
  id: string
  /** Ex.: "01" — compõe o código das regras filhas. */
  code: string
  title: string
  description?: string
  rules: Rule[]
}

export interface Category {
  id: string
  slug: string
  /** Prefixo curto da categoria. Ex.: "GR". */
  code: string
  /** Ordem de exibição (01, 02…). */
  order: number
  title: string
  description: string
  /** Nome de ícone Lucide (resolvido em src/components/ui/CategoryIcon). */
  icon: string
  subcategories: Subcategory[]
}

export type ChangeType = 'added' | 'modified' | 'removed'

export interface RuleChange {
  ruleId: string
  ruleCode: string
  ruleTitle: string
  type: ChangeType
  note?: string
}

export interface UpdateEntry {
  id: string
  date: string // ISO 8601
  title: string
  summary?: string
  version?: string
  changes: RuleChange[]
}

export interface Rulebook {
  version: string
  updatedAt: string
  categories: Category[]
  updates: UpdateEntry[]
}
