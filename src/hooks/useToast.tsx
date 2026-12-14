import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react'

const Ctx = createContext<(msg: string) => void>(() => {})

/** Aviso rápido no rodapé da tela ("Link copiado!"). */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState('')
  const [show, setShow] = useState(false)
  const t = useRef<number>()
  const showToast = useCallback((m: string) => {
    setMsg(m)
    setShow(true)
    clearTimeout(t.current)
    t.current = window.setTimeout(() => setShow(false), 2200)
  }, [])
  return (
    <Ctx.Provider value={showToast}>
      {children}
      <div className={`toast${show ? ' show' : ''}`} role="status" aria-live="polite">{msg}</div>
    </Ctx.Provider>
  )
}

export const useToast = () => useContext(Ctx)
