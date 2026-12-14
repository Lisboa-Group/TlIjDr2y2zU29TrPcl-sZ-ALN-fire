import { useLayoutEffect, useRef, type MouseEvent } from 'react'
import icone from '@/assets/icone-fire.svg'
import type { Pagina } from '@/types/regras'
import { caminho, emBlocos, filhos, home, htmlDe, leitura } from '@/content'
import { inline } from '@/lib/markdown'
import { svgString } from '@/lib/icons'
import { destacar } from '@/utils/busca'
import { useToast } from '@/hooks/useToast'
import { Icon, PageIcon } from '@/components/ui/Icon'

export interface Titulo { id: string; texto: string; nivel: 2 | 3 }

interface Props {
  p: Pagina
  ancora: string
  /** muda a cada navegação (refaz o pulo para a âncora) */
  n: number
  /** termos vindos da busca: destacados uma vez e depois descartados */
  termos: { current: { slug: string; termos: string[] } | null }
  /** muda quando a página precisa ser montada de novo (nova busca) */
  versao: number
  onTitulos: (t: Titulo[]) => void
}

/** O site usa scroll-behavior: smooth; ao trocar de página o pulo deve ser imediato. */
function semAnimacao(fn: () => void) {
  const r = document.documentElement
  const antes = r.style.scrollBehavior
  r.style.scrollBehavior = 'auto'
  fn()
  r.style.scrollBehavior = antes
}

function selectTab(box: Element | null, k: string) {
  if (!box) return
  box.querySelectorAll<HTMLElement>('[data-tab]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === k)))
  box.querySelectorAll<HTMLElement>('[data-panel]').forEach((pn) => { pn.hidden = pn.dataset.panel !== k })
}

const blocosInicio = emBlocos(leitura.filter((p) => !p.pai && !p.inicio))

export function PageView({ p, ancora, n, termos, versao, onTitulos }: Props) {
  const md = useRef<HTMLDivElement>(null)
  const anterior = useRef<string | null>(null)
  const showToast = useToast()

  // ajustes no HTML das regras: tabelas de caixa de seleção, âncoras nos títulos, "Nesta página"
  useLayoutEffect(() => {
    const root = md.current
    if (!root) return
    root.querySelectorAll('table').forEach((t) => {
      if (t.hasAttribute('data-header-hidden')) t.classList.add('no-head')
      ;[...t.querySelectorAll<HTMLElement>('thead th')].forEach((th, k) => {
        if (th.dataset.type !== 'checkbox') return
        t.querySelectorAll('tbody tr').forEach((tr) => {
          const td = tr.children[k] as HTMLElement | undefined
          const v = td?.textContent?.trim().toLowerCase()
          if (!td || (v !== 'true' && v !== 'false')) return
          td.className = 'td-ck'
          td.innerHTML = `<span class="ck${v === 'true' ? ' on' : ''}" role="img" aria-label="${v === 'true' ? 'Sim' : 'Não'}"></span>`
        })
      })
    })
    root.querySelectorAll<HTMLElement>('.md-h[id]').forEach((h) => {
      const a = document.createElement('a')
      a.className = 'h-anchor'
      a.href = `#/${p.slug}#${h.id}`
      a.setAttribute('aria-label', 'Link para esta seção')
      a.innerHTML = svgString('link')
      h.appendChild(a)
    })
    const hs = [...root.querySelectorAll<HTMLElement>(':scope > h2.md-h, :scope > h3.md-h')]
    onTitulos(hs.length < 2 ? [] : hs.map((h) => ({ id: h.id, texto: h.textContent!.trim(), nivel: h.tagName === 'H2' ? 2 : 3 })))
    document.title = p.inicio ? 'Regras | FIRE PVP' : `${p.titulo} | Regras FIRE PVP`
  }, [p, versao, onTitulos])

  // rolagem: destaque da busca > âncora > topo da página
  useLayoutEffect(() => {
    const mudou = anterior.current !== p.slug
    anterior.current = p.slug
    if (termos.current?.slug === p.slug && md.current) {
      const first = destacar(md.current, termos.current.termos)
      termos.current = null
      if (first) {
        const panel = first.closest<HTMLElement>('.md-tab[hidden]')
        if (panel) selectTab(panel.closest('[data-tabs]'), panel.dataset.panel!)
        const det = first.closest('details')
        if (det) det.open = true
        requestAnimationFrame(() => first.scrollIntoView({ block: 'center' }))
        return
      }
    }
    if (ancora) {
      const el = document.getElementById(ancora)
      if (el) {
        if (mudou) semAnimacao(() => el.scrollIntoView())
        else el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    if (mudou) semAnimacao(() => window.scrollTo(0, 0))
  }, [p, ancora, n, versao, termos])

  const onClick = async (e: MouseEvent) => {
    const alvo = e.target as HTMLElement
    const tb = alvo.closest<HTMLElement>('[data-tab]')
    if (tb) { selectTab(tb.closest('[data-tabs]'), tb.dataset.tab!); return }
    const cp = alvo.closest<HTMLElement>('[data-copy-link]')
    if (cp) {
      const url = location.href
      let ok = false
      try { await navigator.clipboard.writeText(url); ok = true } catch { ok = false }
      showToast(ok ? 'Link copiado!' : url)
      const sp = cp.querySelector('span')
      if (ok && sp) { sp.textContent = 'Copiado!'; setTimeout(() => (sp.textContent = 'Copiar link'), 1800) }
    }
  }

  const { grupo, pais } = caminho(p)
  const i = leitura.indexOf(p)
  const prev = i > 0 ? leitura[i - 1] : null
  const next = i >= 0 && i < leitura.length - 1 ? leitura[i + 1] : i < 0 ? home : null

  return (
    <article className="docs-page" id="pagina" aria-live="polite" onClick={onClick}>
      {p.inicio && (
        <div className="home-cover" aria-hidden="true"><img src={icone} alt="" /></div>
      )}
      <header className="page-head-doc">
        {(grupo || pais.length > 0) && (
          <p className="crumb">
            {[
              ...(grupo ? [<span key="g">{grupo}</span>] : []),
              ...pais.map((q) => <a key={q.slug} href={`#/${q.slug}`}>{q.titulo}</a>),
            ].flatMap((el, k) => (k ? [<Icon key={`s${k}`} name="chev" className="ic crumb-sep" />, el] : [el]))}
          </p>
        )}
        <h1 className="page-title"><PageIcon p={p} className="title-ic" /><span>{p.titulo}</span></h1>
        {p.descricao && <p className="page-desc" dangerouslySetInnerHTML={{ __html: inline(p.descricao) }} />}
        <div className="page-actions">
          <button type="button" className="page-btn" data-copy-link><Icon name="link" /><span>Copiar link</span></button>
        </div>
      </header>

      <div className="md" ref={md} key={`${p.slug}-${versao}`} dangerouslySetInnerHTML={{ __html: htmlDe(p) }} />

      {p.inicio && (
        <div className="home-sections">
          {blocosInicio.map((b, k) => (
            <section key={k} className="contents">
              <h2 className="home-group">{b.grupo || 'Outras regras'}</h2>
              <div className="home-grid">
                {b.itens.map((q) => {
                  const nk = filhos(q.slug).length
                  return (
                    <a key={q.slug} className="home-card" href={`#/${q.slug}`}>
                      <PageIcon p={q} className="home-ic" />
                      <span className="home-t">{q.titulo}</span>
                      {nk > 0 && <small>{nk} subpágina{nk > 1 ? 's' : ''}</small>}
                    </a>
                  )
                })}
              </div>
            </section>
          ))}
        </div>
      )}

      <nav className="pager" aria-label="Navegação entre páginas">
        {prev ? (
          <a className="pager-card pager-prev" href={`#/${prev.slug}`}>
            <small><Icon name="left" />Anterior</small>
            <span><PageIcon p={prev} />{prev.titulo}</span>
          </a>
        ) : <span />}
        {next ? (
          <a className="pager-card pager-next" href={`#/${next.slug}`}>
            <small>Próximo<Icon name="right" /></small>
            <span><PageIcon p={next} />{next.titulo}</span>
          </a>
        ) : <span />}
      </nav>
    </article>
  )
}
