import { useEffect } from 'react'

/** Trava a rolagem da página enquanto um painel (busca, índice) está aberto. */
export function useNoScroll(ativo: boolean) {
  useEffect(() => {
    if (!ativo) return
    document.body.classList.add('no-scroll')
    return () => document.body.classList.remove('no-scroll')
  }, [ativo])
}
