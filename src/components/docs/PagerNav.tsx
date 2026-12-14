import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { Category } from '@/types/rules'
import { categoryHref } from '@/utils/rules'
import { cn } from '@/utils/cn'

/** Navegação para a categoria anterior e a próxima. */
export function PagerNav({ prev, next }: { prev?: Category; next?: Category }) {
  const item = (c: Category | undefined, dir: 'prev' | 'next') =>
    c ? (
      <Link
        to={categoryHref(c.slug)}
        className={cn(
          'cut-card cut-card-interactive group flex flex-col gap-1.5 px-5 py-4',
          dir === 'next' && 'items-end text-right',
        )}
      >
        <span className="type-label flex items-center gap-1.5 group-hover:!text-brand-400">
          {dir === 'prev' && <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />}
          {dir === 'prev' ? 'Anterior' : 'Próxima'}
          {dir === 'next' && <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />}
        </span>
        <span className="type-heading text-xl">
          <span className="type-code mr-2 text-base text-ink-4">{String(c.order).padStart(2, '0')}</span>
          {c.title}
        </span>
      </Link>
    ) : (
      <span className="hidden sm:block" />
    )

  return (
    <nav aria-label="Navegação entre categorias" className="mt-14 grid gap-3 border-t border-line pt-8 sm:grid-cols-2">
      {item(prev, 'prev')}
      {item(next, 'next')}
    </nav>
  )
}
