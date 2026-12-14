import { useScroll, useSpring, type MotionValue } from 'motion/react'
import type { RefObject } from 'react'

/** Progresso de leitura (0→1) de um elemento ou da página, suavizado. */
export function useReadingProgress(target?: RefObject<HTMLElement>): MotionValue<number> {
  const { scrollYProgress } = useScroll(target ? { target, offset: ['start start', 'end end'] } : undefined)
  return useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.001 })
}
