import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion, type Variants } from 'motion/react'
import { ease } from '@/lib/motion'
import { cn } from '@/utils/cn'

const MotionLink = motion.create(Link)

/** Pressão curta ao clicar. */
const press: Variants = { rest: { scale: 1 }, hover: { scale: 1 }, press: { scale: 0.97 } }

/** Faixa de luz que atravessa o botão no hover (uma vez, sem loop). */
const sheen: Variants = {
  rest: { x: '-160%', transition: { duration: 0 } },
  hover: { x: '260%', transition: { duration: 0.75, ease: ease.inOut } },
}

interface Props {
  children: ReactNode
  className?: string
  /** Rota interna (react-router) ou endereço externo. */
  to?: string
  href?: string
  'aria-label'?: string
}

/**
 * Ação principal do FIRE: laranja, recorte chanfrado, brilho que atravessa no hover
 * e leve pressão no clique. Mesmo componente para links internos e externos.
 */
export function ActionLink({ children, className, to, href, ...rest }: Props) {
  const cls = cn(
    'chamfer type-button group relative inline-flex items-center justify-center gap-2 overflow-hidden bg-brand-500 text-white transition-colors duration-(--duration-fast) hover:bg-brand-600',
    className,
  )
  const inner = (
    <>
      <motion.span
        aria-hidden
        variants={sheen}
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-[18deg] bg-gradient-to-r from-transparent via-white/40 to-transparent"
      />
      <span className="relative flex items-center gap-2">{children}</span>
    </>
  )
  const motionProps = { variants: press, initial: 'rest', animate: 'rest', whileHover: 'hover', whileTap: 'press', whileFocus: 'hover' } as const

  return to ? (
    <MotionLink to={to} className={cls} {...motionProps} {...rest}>{inner}</MotionLink>
  ) : (
    <motion.a href={href} target="_blank" rel="noreferrer" className={cls} {...motionProps} {...rest}>{inner}</motion.a>
  )
}
