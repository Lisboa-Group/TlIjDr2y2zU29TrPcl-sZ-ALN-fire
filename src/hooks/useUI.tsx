import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

/** Estado global de interface: pesquisa (Ctrl K) e menu mobile. */
interface UIState {
  searchOpen: boolean
  menuOpen: boolean
  openSearch: () => void
  closeSearch: () => void
  openMenu: () => void
  closeMenu: () => void
}

const Ctx = createContext<UIState | null>(null)

export function UIProvider({ children }: { children: ReactNode }) {
  const [searchOpen, setSearch] = useState(false)
  const [menuOpen, setMenu] = useState(false)
  const openSearch = useCallback(() => { setMenu(false); setSearch(true) }, [])
  const closeSearch = useCallback(() => setSearch(false), [])
  const openMenu = useCallback(() => setMenu(true), [])
  const closeMenu = useCallback(() => setMenu(false), [])
  const value = useMemo(
    () => ({ searchOpen, menuOpen, openSearch, closeSearch, openMenu, closeMenu }),
    [searchOpen, menuOpen, openSearch, closeSearch, openMenu, closeMenu],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useUI() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useUI precisa estar dentro de <UIProvider>')
  return v
}
