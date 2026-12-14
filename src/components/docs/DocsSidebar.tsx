import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react'
import icone from '@/assets/icone-fire.svg'
import type { Pagina } from '@/types/regras'
import { bySlug, emBlocos, filhos, leitura } from '@/content'
import { GRUPO_ICONES } from '@/lib/icons'
import { Icon, PageIcon } from '@/components/ui/Icon'

interface Props {
  ativo: string
  aberto: boolean
  onBuscar: () => void
  onNavegar: () => void
}

const blocos = emBlocos(leitura.filter((p) => !p.pai))

/** Índice lateral em árvore: seções recolhíveis, páginas mãe com subpáginas. */
export function DocsSidebar({ ativo, aberto, onBuscar, onNavegar }: Props) {
  const [abertos, setAbertos] = useState<Set<string>>(() => new Set())
  const [fechados, setFechados] = useState<Set<string>>(() => new Set())
  const local = useRef<HTMLElement | null>(null)

  // abre a seção e as páginas mãe da página atual
  useLayoutEffect(() => {
    const p = bySlug.get(ativo)
    if (!p) return
    // a própria página (se tiver subpáginas) e todas as páginas mãe acima dela
    const pais: string[] = filhos(p.slug).length ? [p.slug] : []
    let cur: Pagina | undefined = p
    while (cur?.pai) { pais.push(cur.pai); cur = bySlug.get(cur.pai) }
    if (pais.length) setAbertos((s) => (pais.every((x) => s.has(x)) ? s : new Set([...s, ...pais])))
    if (cur?.grupo) setFechados((s) => { if (!s.has(cur!.grupo)) return s; const n = new Set(s); n.delete(cur!.grupo); return n })
  }, [ativo])

  // mantém o item ativo visível dentro do menu
  useEffect(() => {
    const side = local.current
    const a = side?.querySelector<HTMLElement>('.tree-link.active')
    if (!side || !a) return
    const top = a.getBoundingClientRect().top - side.getBoundingClientRect().top + side.scrollTop
    const h = side.clientHeight
    if (top < side.scrollTop + 60 || top > side.scrollTop + h - 60) side.scrollTop = top - h / 3
  }, [ativo, abertos])

  const toggle = (set: typeof setAbertos, k: string) =>
    set((s) => { const n = new Set(s); if (n.has(k)) n.delete(k); else n.add(k); return n })

  const item = (p: Pagina) => {
    const kids = filhos(p.slug)
    const on = p.slug === ativo
    const link = (
      <a className={`tree-link${on ? ' active' : ''}`} href={`#/${p.slug}`} aria-current={on ? 'page' : undefined} onClick={onNavegar}>
        <PageIcon p={p} />
        <span className="tree-txt">{p.titulo}</span>
      </a>
    )
    if (!kids.length) return <li key={p.slug}>{link}</li>
    const open = abertos.has(p.slug)
    return (
      <li key={p.slug} className={`tree-parent${open ? ' open' : ''}`}>
        <div className="tree-row">
          {link}
          <button type="button" className="tree-toggle" aria-expanded={open} aria-label={`Mostrar subpáginas de ${p.titulo}`} onClick={() => toggle(setAbertos, p.slug)}>
            <Icon name="chev" />
          </button>
        </div>
        <ul className="tree-kids">{kids.map(item)}</ul>
      </li>
    )
  }

  return (
    <aside className={`docs-side${aberto ? ' open' : ''}`} id="docsSide" ref={local} aria-label="Índice das regras">
      <a href="#/inicio" className="docs-brand" onClick={onNavegar}>
        <img src={icone} alt="" width={40} height={22} />
        <span>Regras <b>FIRE PVP</b></span>
      </a>
      <button className="docs-search" type="button" onClick={onBuscar}>
        <Icon name="search" />
        <span>Buscar…</span>
        <kbd>Ctrl K</kbd>
      </button>
      <nav className="tree" aria-label="Páginas das regras">
        {blocos.map((b, i) => {
          const lista = <ul className="tree-list">{b.itens.map(item)}</ul>
          if (!b.grupo) return <Fragment key={i}>{lista}</Fragment>
          const open = !fechados.has(b.grupo)
          return (
            <div key={i} className={`tree-group${open ? '' : ' closed'}`}>
              <button type="button" className="tree-group-head" aria-expanded={open} onClick={() => toggle(setFechados, b.grupo)}>
                {GRUPO_ICONES[b.grupo] && <Icon name={GRUPO_ICONES[b.grupo]} className="ic tree-gic" />}
                <span>{b.grupo}</span>
                <Icon name="chev" className="ic tree-chev" />
              </button>
              {lista}
            </div>
          )
        })}
      </nav>
    </aside>
  )
}
