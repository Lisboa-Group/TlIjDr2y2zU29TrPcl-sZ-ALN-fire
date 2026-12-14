import { motion } from 'motion/react'
import { ArrowRight, Search } from 'lucide-react'
import { Kbd } from '@/components/ui/Badges'
import { ActionLink } from '@/components/ui/ActionLink'
import { Notice } from '@/components/home/Notice'
import { HeroBackdrop } from '@/components/home/HeroBackdrop'
import { useUI } from '@/hooks/useUI'
import { site } from '@/data/site'
import { fadeUp, lineReveal, stagger, wipe } from '@/lib/motion'

/**
 * Apresentação da Início (banner animado).
 * Entrada em sequência: selo abre em recorte → título sobe de dentro da linha
 * → descrição, ações e aviso. Depois, uma faixa de luz percorre o título a cada 7s.
 * O fundo animado vive em HeroBackdrop.
 */
export function Hero({ firstHref }: { firstHref: string }) {
  const { openSearch } = useUI()

  return (
    <section className="relative isolate overflow-hidden">
      <HeroBackdrop />

      <motion.div variants={stagger(0.09, 0.1)} initial="hidden" animate="show" className="relative mx-auto max-w-(--container-page) px-4 py-10 md:px-6 md:py-14">
        <motion.p variants={wipe} className="type-label mb-4 flex">
          <span className="chamfer-sm bg-brand-500 px-1.5 py-0.5 !text-white">{site.documentLabel}</span>
        </motion.p>

        <h1 className="type-display !text-[clamp(2.75rem,6vw,4.75rem)]">
          <span className="inline-block overflow-hidden pb-[0.06em] align-bottom">
            <motion.span variants={lineReveal} className="relative inline-block">
              {site.title}
              <span aria-hidden className="fx-shine fx-shine-a">{site.title}</span>
            </motion.span>
          </span>{' '}
          <span className="inline-block overflow-hidden pb-[0.06em] align-bottom">
            <motion.span variants={lineReveal} className="relative inline-block text-brand-500">
              {site.name}
              <span aria-hidden className="fx-shine fx-shine-b">{site.name}</span>
            </motion.span>
          </span>
        </h1>

        <motion.p variants={fadeUp} className="type-body mt-3 max-w-xl text-base leading-7 text-ink-2 md:text-lg">
          {site.intro}
        </motion.p>

        <motion.div variants={fadeUp} className="mt-6 flex max-w-2xl flex-col gap-2.5 sm:flex-row">
          <motion.button
            onClick={openSearch}
            whileTap={{ scale: 0.99 }}
            className="cut-card cut-card-interactive group flex h-12 shrink-0 items-center gap-3 px-4 text-left text-ink-3 backdrop-blur-sm [--cut-bg:rgb(10_11_13/0.8)] [--cut-border:var(--color-line-strong)] sm:flex-1"
          >
            <Search className="size-[1.125rem] text-ink-2 transition-colors group-hover:text-brand-500" />
            <span className="type-body flex-1 truncate">Pesquise por código, título ou palavra</span>
            <span className="hidden md:inline"><Kbd>Ctrl K</Kbd></span>
          </motion.button>
          <ActionLink to={firstHref} className="h-12 px-6">
            Ler o regulamento
            <ArrowRight className="size-4 transition-transform duration-(--duration-base) group-hover:translate-x-1" />
          </ActionLink>
        </motion.div>

        <motion.div variants={fadeUp} className="mt-5">
          <Notice />
        </motion.div>
      </motion.div>
    </section>
  )
}
