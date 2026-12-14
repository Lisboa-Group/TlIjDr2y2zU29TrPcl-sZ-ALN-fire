import { useMemo } from 'react'
import { Hero } from '@/components/home/Hero'
import { CategoryIndex } from '@/components/home/CategoryIndex'
import { RecentUpdates, toChangeRows } from '@/components/home/RecentUpdates'
import { useRulebook } from '@/hooks/useRulebook'
import { categoryHref, sortCategories } from '@/utils/rules'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'

/** Início: identificação do documento, categorias e últimas alterações. */
export default function HomePage() {
  const { book, rules } = useRulebook()
  useDocumentMeta()
  const rows = useMemo(() => (book ? toChangeRows(book.updates, new Map(rules.map((r) => [r.id, r]))) : []), [book, rules])
  if (!book) return <div className="min-h-[60vh]" />

  const categories = sortCategories(book.categories)
  const firstHref = categories[0] ? categoryHref(categories[0].slug) : '/regras'

  return (
    <>
      <Hero firstHref={firstHref} />
      <div className="mx-auto grid max-w-(--container-page) gap-12 px-4 py-8 md:px-6 md:py-10 xl:grid-cols-[minmax(0,1fr)_30rem] xl:gap-10">
        <CategoryIndex categories={categories} firstHref={firstHref} />
        <RecentUpdates rows={rows} />
      </div>
    </>
  )
}
