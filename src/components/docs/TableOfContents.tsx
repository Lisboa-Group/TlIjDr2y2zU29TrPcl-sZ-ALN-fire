import type { Category } from '@/types/rules'
import { subAnchor } from '@/utils/rules'
import { cn } from '@/utils/cn'

/** Índice "Nesta categoria": subcategorias e códigos das regras, com a seção visível marcada. */
export function TableOfContents({ category, active, onNavigate }: { category: Category; active?: string; onNavigate?: () => void }) {
  return (
    <nav aria-label="Nesta categoria">
      <p className="type-label mb-3">Nesta categoria</p>
      <ol className="space-y-3 border-l border-line">
        {category.subcategories.map((s) => {
          const sid = subAnchor(category, s)
          return (
            <li key={s.id}>
              <a
                href={`#${sid}`}
                aria-current={active === sid ? 'location' : undefined}
                onClick={onNavigate}
                className={cn(
                  'type-heading -ml-px block border-l py-0.5 pl-3.5 text-[0.9375rem] transition-colors',
                  active === sid ? 'border-brand-500 !text-ink-1' : 'border-transparent !text-ink-2 hover:!text-ink-1',
                )}
              >
                <span className="type-code mr-1.5 text-xs text-ink-4">{s.code}</span>
                {s.title}
              </a>
              <ol className="mt-1 space-y-0.5">
                {s.rules.map((r) => (
                  <li key={r.id}>
                    <a
                      href={`#${r.code}`}
                      aria-current={active === r.code ? 'location' : undefined}
                      onClick={onNavigate}
                      className={cn(
                        '-ml-px flex items-baseline gap-2 border-l py-1 pl-3.5 pr-1 text-[0.8125rem] transition-colors',
                        active === r.code ? 'border-brand-500 text-ink-1' : 'border-transparent text-ink-3 hover:text-ink-1',
                      )}
                    >
                      <span className={cn('type-code shrink-0 text-xs', active === r.code ? 'text-brand-400' : 'text-ink-4')}>{r.code.split('-')[1]}</span>
                      <span className="type-body line-clamp-1">{r.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
