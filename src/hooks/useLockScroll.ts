import { useEffect } from 'react'

/** Trava a rolagem da página enquanto um painel sobreposto está aberto. */
export function useLockScroll(locked: boolean) {
  useEffect(() => {
    if (!locked) return
    const prev = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => { document.documentElement.style.overflow = prev }
  }, [locked])
}
