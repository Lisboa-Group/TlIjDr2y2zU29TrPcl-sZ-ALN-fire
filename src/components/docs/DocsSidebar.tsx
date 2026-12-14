import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronRight, History, Search } from 'lucide-react'
import { useRulebook } from '@/hooks/useRulebook'
import { useUI } from '@/hooks/useUI'
import { DiscordIcon } from '@/components/brand/DiscordIcon'
import { Kbd } from '@/components/ui/Badges'
import { site } from '@/data/site'
import { categoryHref, countRules, sortCategories, subAnchor } from '@/utils/rules'
import { cn } from '@/utils/cn'

/**
 * Navegação lateral do regulamento: pesquisa no topo, categorias numeradas,
 * categoria ativa expandida com as subcategorias. Usada no desktop e na gaveta mobile.
 */
export function DocsSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { book } = useRulebook()
  const { openSearch } = useUI()
  const { pathname, hash } = useLocation()
  if (!book) return null

  return (
    <div className="flex h-full flex-col">
      <button
        onClick={openSearch}
        className="cut-card cut-card-interactive mb-6 flex h-10 w-full items-center gap-2.5 px-3 text-ink-3 transition-colors [--cut-bg:var(--color-surface-2)] hover:text-ink-2"
      >
        <Search className="size-4" />
        <span className="type-body text-sm">Buscar regra…</span>
        <span className="ml-auto"><Kbd>Ctrl K</Kbd></span>
      </button>

      <p className="type-label mb-2 px-3">Regulamento</p>
      <nav aria-label="Categorias" className="flex-1">
        <ol className="space-y-0.5">
          {sortCategories(book.categories).map((c) => {
            const href = categoryHref(c.slug)
            const open = pathname === href
            return (
              <li key={c.id}>
                <NavLink
                  to={href}
                  onClick={onNavigate}
                  className={cn(
                    'cut-br group relative flex items-center gap-3 px-3 py-2.5 transition-colors',
                    open ? 'bg-fill-strong text-ink-1' : 'text-ink-2 hover:bg-fill hover:text-ink-1',
                  )}
                >
                  {open && <span className="absolute inset-y-1.5 left-0 w-0.5 bg-brand-500" aria-hidden />}
                  <span className={cn('type-code w-5 text-sm', open ? 'text-brand-500' : 'text-ink-4')}>
                    {String(c.order).padStart(2, '0')}
                  </span>
                  <span className="type-heading flex-1 text-[1.0625rem] !text-[inherit]">{c.title}</span>
                  <span className="type-code text-2xs text-ink-4">{countRules(c)}</span>
                  <ChevronRight className={cn('size-3.5 text-ink-4 transition-transform', open && 'rotate-90 text-ink-3')} />
                </NavLink>

                {open && (
                  <ul className="mb-2 ml-[1.375rem] mt-1 border-l border-line">
                    {c.subcategories.map((s) => {
                      const id = subAnchor(c, s)
                      const current = hash === `#${id}` || (hash.startsWith(`#${id}.`))
                      return (
                        <li key={s.id}>
                          <Link
                            to={`${href}#${id}`}
                            onClick={onNavigate}
                            className={cn(
                              'type-body -ml-px flex items-center gap-2.5 border-l py-1.5 pl-4 pr-2 text-sm transition-colors',
                              current ? 'border-brand-500 text-ink-1' : 'border-transparent text-ink-3 hover:border-line-strong hover:text-ink-1',
                            )}
                          >
                            <span className="type-code text-xs text-ink-4">{s.code}</span>
                            {s.title}
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                )}
              </li>
            )
          })}
        </ol>
      </nav>

      <div className="mt-8 space-y-0.5 border-t border-line pt-4">
        <Link to="/atualizacoes" onClick={onNavigate} className="cut-br type-button flex items-center gap-3 px-3 py-2 text-[0.8125rem] text-ink-3 hover:bg-fill hover:text-ink-1">
          <History className="size-4" /> Atualizações
        </Link>
        <a href={site.discordUrl} target="_blank" rel="noreferrer" className="cut-br type-button flex items-center gap-3 px-3 py-2 text-[0.8125rem] text-ink-3 hover:bg-fill hover:text-ink-1">
          <DiscordIcon className="size-4" /> Discord
        </a>
      </div>
    </div>
  )
}
