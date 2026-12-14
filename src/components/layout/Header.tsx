import { Link, NavLink } from 'react-router-dom'
import { motion } from 'motion/react'
import { Menu, Search } from 'lucide-react'
import { Logo } from '@/components/brand/Logo'
import { DiscordButton } from '@/components/brand/DiscordButton'
import { Kbd } from '@/components/ui/Badges'
import { transition } from '@/lib/motion'
import { useUI } from '@/hooks/useUI'
import { cn } from '@/utils/cn'

const nav = [
  { to: '/regras', label: 'Regulamento' },
  { to: '/atualizacoes', label: 'Atualizações' },
]

/** Cabeçalho compacto e fixo: marca, navegação, pesquisa e Discord. */
export function Header() {
  const { openSearch, openMenu } = useUI()

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-(--header-height) border-b border-line bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-(--container-page) items-center gap-3 px-4 md:gap-6 md:px-6">
        <button
          onClick={openMenu}
          className="-ml-1 grid size-9 place-items-center rounded-xs text-ink-2 hover:bg-fill hover:text-ink-1 lg:hidden"
          aria-label="Abrir navegação"
        >
          <Menu className="size-5" />
        </button>

        <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="FIRE — início">
          <Logo className="h-6 md:h-7" />
          <span aria-hidden className="hidden h-5 w-px bg-line-strong sm:block" />
          <span className="type-label hidden sm:block">Regras</span>
        </Link>

        <nav className="ml-4 hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                cn(
                  'type-button relative px-3 py-2 text-[0.8125rem] transition-colors',
                  isActive ? 'text-ink-1' : 'text-ink-3 hover:text-ink-1',
                )
              }
            >
              {({ isActive }) => (
                <>
                  {n.label}
                  {/* Indicador desliza entre os itens ao trocar de seção */}
                  {isActive && <motion.span layoutId="header-nav-indicator" transition={transition.indicator} className="absolute inset-x-3 -bottom-[0.6875rem] h-0.5 bg-brand-500" />}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={openSearch}
            className="cut-card cut-card-interactive flex h-9 items-center gap-2.5 whitespace-nowrap px-2.5 text-ink-3 transition-colors [--cut-bg:var(--color-surface-2)] hover:text-ink-2 md:w-64"
            aria-label="Pesquisar regras (Ctrl+K)"
          >
            <Search className="size-4" />
            <span className="type-body hidden text-sm md:inline">Pesquisar regra ou código</span>
            <span className="ml-auto hidden md:inline"><Kbd>Ctrl K</Kbd></span>
          </button>

          <DiscordButton />
        </div>
      </div>
    </header>
  )
}
