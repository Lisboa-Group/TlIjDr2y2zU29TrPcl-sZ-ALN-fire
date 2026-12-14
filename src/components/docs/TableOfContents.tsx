import { useEffect, useState } from 'react'
import type { Titulo } from './PageView'

/** "Nesta página": títulos da página atual, marcando o último que já passou do topo da tela. */
export function TableOfContents({ slug, titulos }: { slug: string; titulos: Titulo[] }) {
  const [ativo, setAtivo] = useState(0)

  useEffect(() => {
    if (!titulos.length) return
    let tick = false
    const spy = () => {
      tick = false
      const topbar = document.getElementById('topbar')
      const linha = (topbar?.offsetHeight || 72) + 40
      let k = 0
      titulos.forEach((t, i) => {
        const el = document.getElementById(t.id)
        if (el && el.getBoundingClientRect().top <= linha) k = i
      })
      setAtivo(k)
    }
    const onScroll = () => { if (!tick) { tick = true; requestAnimationFrame(spy) } }
    spy()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [titulos])

  return (
    <aside className={`docs-toc${titulos.length ? '' : ' empty'}`} aria-label="Nesta página">
      {titulos.length > 0 && (
        <>
          <p className="toc-title">Nesta página</p>
          <ul>
            {titulos.map((t, i) => (
              <li key={t.id} className={`toc-h${t.nivel}`}>
                <a href={`#/${slug}#${t.id}`} className={i === ativo ? 'active' : undefined}>{t.texto}</a>
              </li>
            ))}
          </ul>
        </>
      )}
    </aside>
  )
}
