import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { CornerDownLeft, Search, X } from 'lucide-react'
import { useRulebook } from '@/hooks/useRulebook'
import { useUI } from '@/hooks/useUI'
import { useLockScroll } from '@/hooks/useLockScroll'
import { useFocusTrap } from '@/hooks/useFocusTrap'
import { Kbd, RuleCode, SeverityBadge } from '@/components/ui/Badges'
import { Highlight } from '@/components/search/Highlight'
import { search, snippet } from '@/utils/search'
import { ruleHref, ruleText, sortCategories } from '@/utils/rules'
import { cn } from '@/utils/cn'
import { duration, ease } from '@/lib/motion'

/**
 * Pesquisa instantânea (Ctrl K): código, título e conteúdo.
 * Resultados por relevância, termos destacados, filtro por categoria,
 * navegação por setas e Enter abre a regra direto na leitura.
 */
export function SearchDialog() {
  const { searchOpen, closeSearch } = useUI()
  const { book, index } = useRulebook()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string | null>(null)
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  useLockScroll(searchOpen)
  useFocusTrap(panelRef, searchOpen)

  const categories = useMemo(() => (book ? sortCategories(book.categories) : []), [book])

  const hits = useMemo(() => {
    const scoped = category ? index.filter((d) => d.rule.category.id === category) : index
    return search(scoped, query, 30)
  }, [index, query, category])

  useEffect(() => { setActive(0) }, [query, category])
  useEffect(() => {
    if (searchOpen) { setQuery(''); setCategory(null); requestAnimationFrame(() => inputRef.current?.focus()) }
  }, [searchOpen])
  useEffect(() => {
    listRef.current?.querySelector(`[data-i="${active}"]`)?.scrollIntoView({ block: 'nearest' })
  }, [active])

  const go = (i: number) => {
    const hit = hits[i]
    if (!hit) return
    closeSearch()
    navigate(ruleHref(hit.rule))
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, hits.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)) }
    else if (e.key === 'Enter') { e.preventDefault(); go(active) }
    else if (e.key === 'Escape') { e.preventDefault(); closeSearch() }
  }

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center px-3 pt-[8vh] md:pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: duration.fast }}
          onKeyDown={onKeyDown}
        >
          <div className="absolute inset-0 bg-canvas/75 backdrop-blur-sm" onClick={closeSearch} aria-hidden />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Pesquisar regras"
            className="cut-card relative flex max-h-[80vh] w-full max-w-2xl flex-col overflow-hidden [--cut-bg:var(--color-surface-2)] [--cut-border:var(--color-line-strong)]"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: duration.base, ease: ease.out }}
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search className={cn('size-5 shrink-0 transition-colors', query ? 'text-brand-500' : 'text-ink-3')} />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Pesquise por código, título ou conteúdo"
                aria-label="Pesquisar regras"
                className="type-body h-14 flex-1 bg-transparent text-base text-ink-1 outline-none placeholder:text-ink-4"
                aria-controls="search-results"
                aria-activedescendant={hits[active] ? `sr-${hits[active].rule.id}` : undefined}
              />
              <button onClick={closeSearch} className="grid size-8 place-items-center rounded-xs text-ink-3 hover:bg-fill hover:text-ink-1" aria-label="Fechar">
                <X className="size-4" />
              </button>
            </div>

            <div className="scroll-thin flex gap-1.5 overflow-x-auto border-b border-line px-4 py-2.5">
              {[{ id: null, title: 'Todas' }, ...categories.map((c) => ({ id: c.id as string | null, title: c.title }))].map((c) => (
                <button
                  key={c.id ?? 'all'}
                  onClick={() => setCategory(c.id)}
                  className={cn(
                    'chamfer-sm type-label shrink-0 px-2.5 py-1 transition-colors',
                    category === c.id ? 'bg-brand-500 !text-white' : 'bg-fill hover:bg-fill-strong hover:!text-ink-1',
                  )}
                >
                  {c.title}
                </button>
              ))}
            </div>

            <ul id="search-results" ref={listRef} role="listbox" className="scroll-thin flex-1 overflow-y-auto p-2">
              {!query && (
                <li className="type-body px-3 py-10 text-center text-sm text-ink-3">
                  Digite um código (ex.: <span className="type-code text-ink-2">GR-01.01</span>), um título ou uma palavra.
                </li>
              )}
              {query && hits.length === 0 && (
                <li className="type-body px-3 py-10 text-center text-sm text-ink-3">Nenhuma regra encontrada para “{query}”.</li>
              )}
              {hits.map((h, i) => (
                <li key={h.rule.id} id={`sr-${h.rule.id}`} role="option" aria-selected={i === active} data-i={i}>
                  <button
                    onClick={() => go(i)}
                    onMouseMove={() => setActive(i)}
                    className={cn(
                      'cut-br relative flex w-full flex-col gap-1.5 px-3 py-3 text-left transition-colors',
                      i === active ? 'bg-fill-strong' : 'hover:bg-fill',
                    )}
                  >
                    {i === active && <span className="absolute inset-y-2 left-0 w-0.5 bg-brand-500" aria-hidden />}
                    <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <RuleCode code={h.rule.code} className="!text-xs" />
                      <span className="type-label !text-ink-4">{h.rule.category.title} · {h.rule.subcategory.title}</span>
                      <SeverityBadge severity={h.rule.severity} />
                      {i === active && <CornerDownLeft className="ml-auto size-3.5 text-ink-3" />}
                    </span>
                    <span className="type-heading text-lg"><Highlight text={h.rule.title} query={query} /></span>
                    {h.matchedIn.includes('content') && (
                      <span className="type-body line-clamp-2 text-sm text-ink-3">
                        <Highlight text={snippet(ruleText(h.rule), query)} query={query} />
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>

            <div className="hidden items-center gap-4 border-t border-line px-4 py-2.5 md:flex">
              <span className="type-label flex items-center gap-1.5"><Kbd>↑</Kbd><Kbd>↓</Kbd> navegar</span>
              <span className="type-label flex items-center gap-1.5"><Kbd>Enter</Kbd> abrir</span>
              <span className="type-label flex items-center gap-1.5"><Kbd>Esc</Kbd> fechar</span>
              {query && <span className="type-label ml-auto">{hits.length} {hits.length === 1 ? 'resultado' : 'resultados'}</span>}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
