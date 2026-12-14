import type { ReactNode } from 'react'

/** Cabeçalho de seção da Home: número, título e ação à direita. */
export function SectionHeading({ index, title, action }: { index: string; title: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4 border-b border-line pb-3">
      <h2 className="flex items-baseline gap-3">
        <span className="type-code text-base text-brand-500">{index}</span>
        <span className="type-title text-[1.75rem] md:text-[2rem]">{title}</span>
      </h2>
      {action}
    </div>
  )
}
