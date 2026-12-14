import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { Category } from '@/types/rules'
import { SectionHeading } from './SectionHeading'
import { categoryHref, countRules, subAnchor } from '@/utils/rules'
import { fadeUp, stagger } from '@/lib/motion'

/**
 * Central de categorias: cada bloco leva à categoria, e as subcategorias
 * levam direto à seção. Sem decoração sem função.
 */
export function CategoryIndex({ categories, firstHref }: { categories: Category[]; firstHref: string }) {
  return (
    <section aria-labelledby="categorias">
      <SectionHeading
        index="01"
        title="Categorias"
        action={
          <Link to={firstHref} className="type-button group flex items-center gap-1.5 text-[0.8125rem] text-ink-3 hover:text-ink-1">
            <span className="hidden sm:inline">Regulamento completo</span><span className="sm:hidden">Ver tudo</span> <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        }
      />
      <motion.ol
        id="categorias"
        variants={stagger(0.05)}
        initial="hidden"
        animate="show"
        className="grid gap-3 sm:grid-cols-2"
      >
        {categories.map((c) => {
          const href = categoryHref(c.slug)
          return (
            <motion.li key={c.id} variants={fadeUp} className="cut-card cut-card-interactive group flex flex-col p-4 sm:p-5">
              {/* Barra de acento */}
              <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-brand-500 to-brand-400 transition-transform duration-(--duration-base) ease-(--ease-out-fire) group-hover:scale-x-100" />

              <div className="mb-3 flex items-center gap-3">
                <span className="type-stat text-[2rem] text-ink-4 transition-colors group-hover:text-brand-500">{String(c.order).padStart(2, '0')}</span>
                <span className="type-label">{c.code} · {countRules(c)} regras</span>
                <ArrowUpRight className="ml-auto size-5 text-ink-4 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink-1" />
              </div>

              {/* Link principal cobre o bloco inteiro */}
              <Link to={href} className="type-heading text-2xl after:absolute after:inset-0">
                {c.title}
              </Link>
              <p className="type-body mt-1.5 line-clamp-2 text-sm leading-6 text-ink-3">{c.description}</p>

              <ul className="relative z-10 mt-4 hidden flex-wrap gap-1.5 sm:flex">
                {c.subcategories.map((s) => (
                  <li key={s.id}>
                    <Link to={`${href}#${subAnchor(c, s)}`} className="chamfer-sm type-body flex items-center gap-1.5 bg-fill px-2 py-1 text-xs text-ink-2 transition-colors hover:bg-fill-strong hover:text-ink-1">
                      <span className="type-code text-2xs text-ink-4">{s.code}</span>
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.li>
          )
        })}
      </motion.ol>
    </section>
  )
}
