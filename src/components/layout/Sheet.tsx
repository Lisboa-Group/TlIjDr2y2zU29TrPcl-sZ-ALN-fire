import { useRef, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { useLockScroll } from '@/hooks/useLockScroll'
import { useHotkey } from '@/hooks/useHotkey'
import { useFocusTrap } from '@/hooks/useFocusTrap'
import { ease } from '@/lib/motion'
import { cn } from '@/utils/cn'

/** Painel sobreposto para mobile: gaveta lateral (left) ou painel inferior (bottom). */
export function Sheet({ open, onClose, side, title, children }: { open: boolean; onClose: () => void; side: 'left' | 'bottom'; title: string; children: ReactNode }) {
  const panelRef = useRef<HTMLDivElement>(null)
  useLockScroll(open)
  useFocusTrap(panelRef, open)
  useHotkey('Escape', onClose, { enabled: open })
  const from = side === 'left' ? { x: '-100%' } : { y: '100%' }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={title}>
          <motion.div className="absolute inset-0 bg-canvas/70 backdrop-blur-sm" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.div
            ref={panelRef}
            initial={from}
            animate={{ x: 0, y: 0 }}
            exit={from}
            transition={{ duration: 0.32, ease: ease.out }}
            className={cn(
              'absolute flex flex-col border-line-strong bg-surface-2',
              side === 'left'
                ? 'inset-y-0 left-0 w-[min(20rem,86vw)] border-r [clip-path:polygon(0_0,100%_0,100%_calc(100%-1rem),calc(100%-1rem)_100%,0_100%)]'
                : 'inset-x-0 bottom-0 max-h-[75vh] border-t [clip-path:polygon(0_0,calc(100%-1rem)_0,100%_1rem,100%_100%,0_100%)]',
            )}
          >
            <div className="flex h-14 shrink-0 items-center justify-between border-b border-line px-4">
              <span className="type-label">{title}</span>
              <button onClick={onClose} className="grid size-9 place-items-center rounded-xs text-ink-3 hover:bg-fill hover:text-ink-1" aria-label="Fechar">
                <X className="size-4" />
              </button>
            </div>
            <div className="scroll-thin flex-1 overflow-y-auto p-4">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
