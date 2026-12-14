import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { DocsSidebar } from '@/components/docs/DocsSidebar'

/** Layout de documentação: barra lateral fixa à esquerda + conteúdo. */
export function DocsLayout() {
  return (
    <div className="mx-auto flex max-w-(--container-page)">
      <aside className="scroll-thin sticky top-(--header-height) hidden h-[calc(100dvh-var(--header-height))] w-72 shrink-0 overflow-y-auto border-r border-line px-4 py-6 lg:block">
        <DocsSidebar />
      </aside>
      <div className="min-w-0 flex-1">
        {/* Suspense local: a barra lateral não pisca enquanto a leitura carrega */}
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          <Outlet />
        </Suspense>
      </div>
    </div>
  )
}
