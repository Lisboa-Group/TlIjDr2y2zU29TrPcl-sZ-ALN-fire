/** Metadados de uma página de regras (ver src/content/paginas.ts). */
export interface PaginaMeta {
  slug: string
  titulo: string
  icone?: string
  grupo?: string
  pai?: string
  descricao?: string
  oculto?: boolean
  inicio?: boolean
}

/** Página pronta para uso: metadados + markdown + posição na ordem de leitura. */
export interface Pagina extends Required<Pick<PaginaMeta, 'slug' | 'titulo'>> {
  idx: number
  icone: string
  grupo: string
  pai: string
  descricao: string
  oculto: boolean
  inicio: boolean
  md: string
}
