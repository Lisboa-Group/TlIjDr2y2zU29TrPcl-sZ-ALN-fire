import { Suspense } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { Header } from '@/components/layout/Header'
import { Sheet } from '@/components/layout/Sheet'
import { RouteSweep } from '@/components/layout/RouteSweep'
import { SearchDialog } from '@/components/search/SearchDialog'
import { DocsSidebar } from '@/components/docs/DocsSidebar'
import { useHotkey } from '@/hooks/useHotkey'
import { useUI } from '@/hooks/useUI'
import { page } from '@/lib/motion'
import { site } from '@/data/site'

/**
 * Casca do portal: cabeçalho, pesquisa global (Ctrl K), gaveta de navegação
 * no mobile e transição entre seções. MotionConfig faz todo o Motion
 * respeitar prefers-reduced-motion.
 */
export function RootLayout() {
  const { pathname } = useLocation()
  const { openSearch, menuOpen, closeMenu } = useUI()
  useHotkey('k', openSearch, { mod: true })
  useHotkey('/', openSearch)

  // Anima só ao trocar de seção (início ↔ regulamento ↔ atualizações);
  // entre categorias a barra lateral permanece estável.
  const section = pathname.split('/')[1] || 'home'

  return (
    <MotionConfig reducedMotion="user">
      <a href="#conteudo" className="type-button fixed left-3 top-3 z-[60] -translate-y-20 bg-brand-500 px-4 py-2.5 text-white focus:translate-y-0">
        Pular para o conteúdo
      </a>
      <Header />
      <AnimatePresence mode="wait">
        <motion.main id="conteudo" tabIndex={-1} key={section} custom={section} variants={page} initial="hidden" animate="show" exit="exit" className="min-h-dvh pt-(--header-height)">
          <Suspense fallback={<div className="min-h-[60vh]" />}>
            <Outlet />
          </Suspense>
        </motion.main>
      </AnimatePresence>

      <footer className="border-t border-line px-4 py-8 md:px-6">
        <div className="mx-auto flex max-w-(--container-page) flex-wrap items-center justify-between gap-3">
          <span className="type-label">{site.footer}</span>
          <span className="type-label !text-ink-4">{site.copyright}</span>
        </div>
      </footer>

      <RouteSweep section={section} />
      <SearchDialog />
      <Sheet open={menuOpen} onClose={closeMenu} side="left" title="Navegação">
        <DocsSidebar onNavigate={closeMenu} />
      </Sheet>
    </MotionConfig>
  )
}
