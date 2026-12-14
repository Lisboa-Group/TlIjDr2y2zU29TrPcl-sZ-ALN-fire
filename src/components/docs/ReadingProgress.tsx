import { motion } from 'motion/react'
import { useReadingProgress } from '@/hooks/useReadingProgress'

/** Barra de progresso de leitura, fixa logo abaixo do cabeçalho. */
export function ReadingProgress() {
  const progress = useReadingProgress()
  return (
    <motion.div
      aria-hidden
      style={{ scaleX: progress }}
      className="fixed inset-x-0 top-(--header-height) z-40 h-0.5 origin-left bg-gradient-to-r from-brand-500 to-brand-400"
    />
  )
}
