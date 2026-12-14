import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Rulebook } from '@/types/rules'
import { rulesRepository } from '@/services/rulesRepository'
import { flattenRules, type FlatRule } from '@/utils/rules'
import { buildIndex, type SearchDoc } from '@/utils/search'

interface RulebookState {
  book: Rulebook | null
  rules: FlatRule[]
  index: SearchDoc[]
  status: 'loading' | 'ready' | 'error'
}

const Ctx = createContext<RulebookState | null>(null)

export function RulebookProvider({ children }: { children: ReactNode }) {
  const [book, setBook] = useState<Rulebook | null>(null)
  const [status, setStatus] = useState<RulebookState['status']>('loading')

  useEffect(() => {
    let alive = true
    rulesRepository
      .getRulebook()
      .then((b) => alive && (setBook(b), setStatus('ready')))
      .catch(() => alive && setStatus('error'))
    return () => { alive = false }
  }, [])

  const value = useMemo<RulebookState>(() => {
    const rules = book ? flattenRules(book) : []
    return { book, rules, index: buildIndex(rules), status }
  }, [book, status])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useRulebook() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useRulebook precisa estar dentro de <RulebookProvider>')
  return v
}
