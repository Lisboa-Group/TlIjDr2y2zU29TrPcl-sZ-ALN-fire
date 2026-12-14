import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { ease } from '@/lib/motion'

/**
 * Faixa de transição entre seções (Início ↔ Regulamento ↔ Atualizações):
 * uma lâmina escura inclinada com borda laranja incandescente atravessa a tela,
 * enquanto a página nova é revelada atrás dela.
 * Anima `left` (não transform) para aparecer também com movimento reduzido —
 * é curta (0,8s) e só acontece quando o usuário troca de seção.
 */
export function RouteSweep({ section }: { section: string }) {
  const [run, setRun] = useState(0)
  const prev = useRef(section)

  useEffect(() => {
    if (prev.current !== section) {
      prev.current = section
      setRun((n) => n + 1)
    }
  }, [section])

  if (run === 0) return null

  return (
    <motion.div
      key={run}
      aria-hidden
      initial={{ left: '-75vw' }}
      animate={{ left: '120vw' }}
      transition={{ duration: 0.85, ease: ease.inOut }}
      className="pointer-events-none fixed inset-y-0 z-[45] w-[70vw] -skew-x-[14deg]"
    >
      {/* Corpo da lâmina: cobre a troca de conteúdo */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,var(--color-canvas)_22%,var(--color-canvas)_100%)]" />
      {/* Textura sutil */}
      <div className="grain absolute inset-0 opacity-60" />
      {/* Borda incandescente na frente */}
      <div className="absolute inset-y-0 -right-1 w-1.5 bg-gradient-to-b from-brand-400 via-brand-50 to-brand-500" />
      <div className="absolute inset-y-0 -right-10 w-14 bg-[radial-gradient(closest-side,rgb(255_81_0/0.55),transparent)] blur-md" />
      {/* Segunda linha fina, como as divisas do lobby */}
      <div className="absolute inset-y-0 right-6 w-px bg-brand-500/60" />
    </motion.div>
  )
}
