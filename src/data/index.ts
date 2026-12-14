import type { Rulebook } from '@/types/rules'
import { lobby, partidas, punicoes, regrasGerais } from './categories/exemplo'
import { updates } from './updates'

/**
 * Regulamento local. Hoje é um arquivo estático; amanhã pode vir de
 * uma API/CMS sem tocar em nenhum componente (ver src/services).
 */
export const localRulebook: Rulebook = {
  version: '1.0',
  updatedAt: '2026-12-11',
  categories: [regrasGerais, partidas, lobby, punicoes],
  updates,
}
