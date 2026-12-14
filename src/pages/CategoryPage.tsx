import { useEffect, useMemo, useState } from 'react'
import { Link, Navigate, useLocation, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { ChevronRight, ListTree } from 'lucide-react'
import { useRulebook } from '@/hooks/useRulebook'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { RuleArticle } from '@/components/docs/RuleArticle'
import { TableOfContents } from '@/components/docs/TableOfContents'
import { ReadingProgress } from '@/components/docs/ReadingProgress'
import { PagerNav } from '@/components/docs/PagerNav'
import { Sheet } from '@/components/layout/Sheet'
import { countRules, getCategoryNeighbors, subAnchor, type FlatRule } from '@/utils/rules'
import { formatDate } from '@/utils/cn'
import { slideIn } from '@/lib/motion'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'

/** Leitura de uma categoria: cabeçalho, subcategorias, regras numeradas, índice e paginação. */
export default function CategoryPage() {
  const { categoria } = useParams()
  const { hash } = useLocation()
  const { book, rules, status } = useRulebook()
  const [tocOpen, setTocOpen] = useState(false)

  const category = book?.categories.find((c) => c.slug === categoria)
  const byId = useMemo(() => new Map(rules.map((r) => [r.id, r])), [rules])
  const catRules = useMemo(() => rules.filter((r) => r.category.slug === categoria), [rules, categoria])

  const spyIds = useMemo(
    () => (category ? category.subcategories.flatMap((s) => [subAnchor(category, s), ...s.rules.map((r) => r.code)]) : []),
    [category],
  )
  const active = useScrollSpy(spyIds)
  useDocumentMeta(category?.title, category?.description)

  // Link direto (#GR-01.01): rola até a regra e a destaca; sem âncora, volta ao topo.
  useEffect(() => {
    if (!category) return
    const id = decodeURIComponent(hash.slice(1))
    if (!id) { window.scrollTo({ top: 0 }); return }
    const el = document.getElementById(id)
    if (!el) return
    requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }))
    if (el.tagName === 'ARTICLE') {
      el.classList.remove('rule-flash'); void el.offsetWidth; el.classList.add('rule-flash')
      const t = setTimeout(() => el.classList.remove('rule-flash'), 1900)
      return () => clearTimeout(t)
    }
  }, [category, hash])

  if (status === 'loading' || !book) return <div className="min-h-[60vh]" />
  if (!category) return <Navigate to="/regras" replace />

  const { prev, next } = getCategoryNeighbors(book, category.slug)
  const lastUpdate = catRules.map((r) => r.updatedAt).filter(Boolean).sort().pop()
  const related = (r: FlatRule) => (r.related ?? []).map((id) => byId.get(id)).filter((x): x is FlatRule => !!x)

  return (
    <>
      <ReadingProgress />
      <div className="flex justify-center gap-10 px-4 md:px-8 xl:gap-12">
        <motion.div key={category.slug} variants={slideIn} initial="hidden" animate="show" className="w-full max-w-(--container-reading) min-w-0 pb-20 pt-8 md:pt-10">
          <nav aria-label="Trilha" className="type-label mb-8 flex items-center gap-1.5">
            <Link to="/" className="hover:!text-ink-1">Início</Link>
            <ChevronRight className="size-3" />
            <Link to="/regras" className="hover:!text-ink-1">Regulamento</Link>
            <ChevronRight className="size-3" />
            <span className="!text-ink-2">{category.title}</span>
          </nav>

          <header className="relative mb-4 border-b border-line pb-8">
            <p className="type-label mb-3 flex items-center gap-2 !text-brand-500">
              <span className="h-px w-6 bg-brand-500" aria-hidden />
              Categoria {String(category.order).padStart(2, '0')} · {category.code}
            </p>
            <h1 className="type-title text-[2.75rem] md:text-[3.5rem]">{category.title}</h1>
            <p className="type-body mt-4 max-w-2xl text-lg leading-8 text-ink-2">{category.description}</p>
            <p className="type-label mt-5 flex flex-wrap gap-x-4 gap-y-1 !text-ink-4">
              <span>{countRules(category)} regras</span>
              <span>{category.subcategories.length} seções</span>
              {lastUpdate && <span>Atualizada em {formatDate(lastUpdate)}</span>}
            </p>
          </header>

          {category.subcategories.map((s) => (
            <section key={s.id} id={subAnchor(category, s)} className="pt-10">
              <h2 className="flex items-baseline gap-3 border-b border-line pb-3">
                <span className="type-code text-lg text-brand-500">{category.code}-{s.code}</span>
                <span className="type-title text-[1.75rem] md:text-[2rem]">{s.title}</span>
              </h2>
              {s.description && <p className="type-body mt-3 text-[0.9375rem] text-ink-3">{s.description}</p>}
              <div className="divide-y divide-line">
                {catRules.filter((r) => r.subcategory.id === s.id).map((r) => (
                  <RuleArticle key={r.id} rule={r} related={related(r)} />
                ))}
              </div>
            </section>
          ))}

          <PagerNav prev={prev} next={next} />
        </motion.div>

        <aside className="scroll-thin sticky top-(--header-height) hidden h-[calc(100dvh-var(--header-height))] w-56 shrink-0 overflow-y-auto py-10 xl:block">
          <TableOfContents category={category} active={active} />
        </aside>
      </div>

      {/* Mobile/tablet: índice flutuante */}
      <button
        onClick={() => setTocOpen(true)}
        className="chamfer type-button fixed bottom-5 right-4 z-30 flex h-11 items-center gap-2 border border-line-strong bg-surface-3 px-4 text-[0.8125rem] text-ink-1 shadow-(--shadow-overlay) xl:hidden"
      >
        <ListTree className="size-4 text-brand-500" /> Índice
      </button>
      <Sheet open={tocOpen} onClose={() => setTocOpen(false)} side="bottom" title={category.title}>
        <TableOfContents category={category} active={active} onNavigate={() => setTocOpen(false)} />
      </Sheet>
    </>
  )
}
