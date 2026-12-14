import type { Transition, Variants } from 'motion/react'

/**
 * Linguagem de movimento do FIRE — espelha os tokens de tokens.css.
 *
 * Princípios
 *  · Movimento com função: orientar (onde estou), confirmar (deu certo), revelar (o que chegou).
 *  · Curto e firme. Nada quica, nada gira, nada fica em loop.
 *  · Só transform e opacity (barato para a GPU).
 *  · <MotionConfig reducedMotion="user"> desliga deslocamentos para quem pede menos movimento.
 */
export const ease = {
  out: [0.16, 1, 0.3, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
}

export const duration = { fast: 0.14, base: 0.24, slow: 0.52, cinematic: 0.9 }

export const transition = {
  base: { duration: duration.base, ease: ease.out } satisfies Transition,
  slow: { duration: duration.slow, ease: ease.out } satisfies Transition,
  /** Indicadores que deslizam entre itens (nav, sidebar, índice). */
  indicator: { type: 'spring', stiffness: 520, damping: 42, mass: 0.8 } satisfies Transition,
}

/** Entrada padrão de blocos: sobe 12px e aparece. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: transition.slow },
}

/** Container que escalona os filhos. */
export const stagger = (step = 0.06, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: step, delayChildren: delay } },
})

/** Revelação de título por máscara (o texto sobe de dentro da linha). */
export const lineReveal: Variants = {
  hidden: { y: '105%', opacity: 0 },
  show: { y: '0%', opacity: 1, transition: { duration: duration.cinematic, ease: ease.out } },
}

/** Recorte que abre da esquerda para a direita (selos, linhas de acento). */
export const wipe: Variants = {
  hidden: { clipPath: 'inset(0 100% 0 0)' },
  show: { clipPath: 'inset(0 0% 0 0)', transition: { duration: 0.6, ease: ease.out } },
}

/**
 * Transição entre seções do portal: a página nova é revelada da esquerda para a
 * direita, logo atrás da faixa de transição (RouteSweep). Usa clip-path (não é
 * deslocamento), então continua funcionando com movimento reduzido.
 */
export const page: Variants = {
  hidden: { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
  show: {
    opacity: 1,
    clipPath: 'inset(0 0% 0 0)',
    transition: { clipPath: { duration: 0.7, ease: ease.out, delay: 0.12 }, opacity: { duration: 0.2, delay: 0.12 } },
    transitionEnd: { clipPath: 'none' },
  },
  exit: { opacity: 0, transition: { duration: 0.18, ease: ease.inOut } },
}

/** Troca de categoria na leitura: o conteúdo entra deslizando da direita. */
export const slideIn: Variants = {
  hidden: { opacity: 0, x: 32 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: ease.out } },
}
