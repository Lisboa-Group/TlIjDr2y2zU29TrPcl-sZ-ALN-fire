import { useEffect, useMemo, useRef, type CSSProperties } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import soldiersUrl from '@/assets/brand/hero-soldados.webp'
import { ease } from '@/lib/motion'

/** Gerador pseudoaleatório com semente: as brasas ficam iguais a cada carregamento. */
function seeded(seed: number) {
  let s = seed
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646
}

interface Ember { left: string; size: string; duration: string; delay: string; drift: string; rise: string }

function makeEmbers(count: number): Ember[] {
  const rnd = seeded(51) // 0xFF5100 → 51
  return Array.from({ length: count }, () => {
    // Mais brasas à direita, sobre a arte; menos sobre o texto.
    const x = Math.pow(rnd(), 0.6) * 100
    return {
      left: `${x.toFixed(2)}%`,
      size: `${(2.5 + rnd() * 5.5).toFixed(1)}px`,
      duration: `${(5 + rnd() * 6).toFixed(2)}s`,
      delay: `${(-rnd() * 12).toFixed(2)}s`, // negativo: a cena já começa "acesa"
      drift: `${((rnd() - 0.5) * 120).toFixed(0)}px`,
      rise: `-${(260 + rnd() * 300).toFixed(0)}px`,
    }
  })
}

/**
 * Fundo animado do banner da Início.
 * Arte oficial do lobby (lobby/web-side/clan-banner.png, ampliada 2x por super-resolução
 * EDSR para não pixelar em telas grandes) tratada em tom escuro,
 * com entrada em zoom, aproximação lenta contínua e parallax pelo ponteiro.
 * Por cima: brilho laranja na base, brasas subindo e linhas de acento.
 * Pausa sozinho fora da tela; com movimento reduzido fica quase estático.
 */
export function HeroBackdrop() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const embers = useMemo(() => makeEmbers(56), [])

  // Parallax pelo ponteiro (como o lobby: --px/--py), suavizado por mola
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 60, damping: 20 })
  const sy = useSpring(py, { stiffness: 60, damping: 20 })
  const artX = useTransform(sx, (v) => v * -14)
  const artY = useTransform(sy, (v) => v * -8)
  const emX = useTransform(sx, (v) => v * -28)
  const emY = useTransform(sy, (v) => v * -14)

  useEffect(() => {
    const el = ref.current?.parentElement
    if (!el || reduce || !window.matchMedia('(pointer: fine)').matches) return
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      px.set(((e.clientX - r.left) / r.width - 0.5) * 2)
      py.set(((e.clientY - r.top) / r.height - 0.5) * 2)
    }
    const onLeave = () => { px.set(0); py.set(0) }
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => { el.removeEventListener('pointermove', onMove); el.removeEventListener('pointerleave', onLeave) }
  }, [px, py, reduce])

  // Pausa os loops do banner inteiro (fundo + luz do título) fora da tela
  useEffect(() => {
    const el = ref.current?.parentElement
    if (!el) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) el.removeAttribute('data-fx-paused')
      else el.setAttribute('data-fx-paused', '')
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Arte: entra com zoom, depois aproxima devagar e segue o ponteiro */}
      <motion.div style={{ x: artX, y: artY }} className="absolute -inset-y-4 -right-4 left-[18%] md:left-auto md:w-[min(68%,80rem)]">
        <motion.div
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.8, ease: ease.out }}
          className="size-full"
        >
          <img
            src={soldiersUrl}
            alt=""
            width={2104}
            height={1070}
            className="fx-kenburns size-full object-cover object-[60%_32%] brightness-[0.72] contrast-[1.04] grayscale-[0.5]"
          />
        </motion.div>
      </motion.div>

      {/* Grão sutil (mesma textura do resto do portal) */}
      <div className="grain absolute inset-0" />

      {/* Tratamento: tom FIRE e leitura do texto à esquerda */}
      <div className="absolute inset-0 bg-brand-950/25 mix-blend-multiply" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--color-canvas)_30%,rgb(0_3_5/0.85)_46%,rgb(0_3_5/0.2)_75%,rgb(0_3_5/0.45))]" />
      <div className="absolute inset-0 bg-gradient-to-t from-canvas via-transparent to-canvas/40" />

      {/* Brilho laranja vindo da base, respirando */}
      <div className="fx-breathe absolute -bottom-1/3 right-[-5%] h-[120%] w-[70%] bg-[radial-gradient(closest-side,rgb(255_81_0/0.32),transparent)] mix-blend-screen" />

      {/* Brasas */}
      <motion.div style={{ x: emX, y: emY }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.3 }} className="absolute inset-0">
        {embers.map((e, i) => (
          <span
            key={i}
            className="fx-ember"
            style={{ left: e.left, '--size': e.size, '--duration': e.duration, '--delay': e.delay, '--drift': e.drift, '--rise': e.rise } as CSSProperties}
          />
        ))}
      </motion.div>

      {/* Linha laranja do topo: desenha na entrada e um brilho corre por ela */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.1, ease: ease.out }}
        className="absolute inset-x-0 top-0 h-px origin-left overflow-hidden bg-gradient-to-r from-brand-500 via-brand-400/50 to-transparent"
      >
        <div className="fx-line-sheen h-full w-1/4 bg-gradient-to-r from-transparent via-brand-50 to-transparent" />
      </motion.div>
      {/* Linha da base, no mesmo idioma */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.3, ease: ease.out, delay: 0.25 }}
        className="absolute inset-x-0 bottom-0 h-px origin-right bg-gradient-to-l from-brand-500/60 via-line-strong to-transparent"
      />
    </div>
  )
}
