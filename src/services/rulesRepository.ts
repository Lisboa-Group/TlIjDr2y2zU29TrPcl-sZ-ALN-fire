import type { Rulebook } from '@/types/rules'
import { localRulebook } from '@/data'

/**
 * Contrato de acesso ao conteúdo. Os componentes dependem apenas
 * desta interface — trocar a origem (arquivo → API → CMS) é trocar
 * a implementação exportada em `rulesRepository`.
 */
export interface RulesRepository {
  getRulebook(): Promise<Rulebook>
}

export const localRepository: RulesRepository = {
  async getRulebook() {
    return localRulebook
  },
}

/** Exemplo de implementação futura (desativada). */
export const createHttpRepository = (baseUrl: string): RulesRepository => ({
  async getRulebook() {
    const res = await fetch(`${baseUrl}/rulebook`)
    if (!res.ok) throw new Error(`Falha ao carregar regulamento (${res.status})`)
    return (await res.json()) as Rulebook
  },
})

const apiUrl = import.meta.env.VITE_RULES_API_URL as string | undefined

export const rulesRepository: RulesRepository = apiUrl
  ? createHttpRepository(apiUrl)
  : localRepository
