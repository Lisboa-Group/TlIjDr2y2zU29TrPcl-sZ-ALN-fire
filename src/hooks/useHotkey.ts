import { useEffect, useRef } from 'react'

/** Atalho de teclado: useHotkey('k', open, { mod: true }) → Ctrl+K / ⌘K. */
export function useHotkey(
  key: string,
  handler: (e: KeyboardEvent) => void,
  opts: { mod?: boolean; enabled?: boolean } = {},
) {
  const ref = useRef(handler)
  ref.current = handler
  const { mod = false, enabled = true } = opts

  useEffect(() => {
    if (!enabled) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== key.toLowerCase()) return
      if (mod && !(e.ctrlKey || e.metaKey)) return
      // Atalhos sem modificador não disparam enquanto o usuário digita
      const t = e.target as HTMLElement | null
      if (!mod && key.length === 1 && t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return
      e.preventDefault()
      ref.current(e)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [key, mod, enabled])
}
