import { useEffect, useMemo, useRef, useState } from 'react'
import { bySlug, caminho, pages } from '@/content'
import { procurar } from '@/utils/busca'
import { useNoScroll } from '@/hooks/useNoScroll'
import { Icon, PageIcon } from '@/components/ui/Icon'

interface Props {
  aberto: boolean
  onFechar: () => void
  /** abre a página escolhida, destacando os termos buscados */
  onEscolher: (slug: string, consulta: string) => void
}

const rotulo = (slug: string) => {
  const p = bySlug.get(slug)!
  const { grupo, pais } = caminho(p)
  return [grupo, ...pais.map((q) => q.titulo)].filter(Boolean).join(' › ')
}

/** Busca em todas as páginas (Ctrl K ou "/"). */
export function SearchDialog({ aberto, onFechar, onEscolher }: Props) {
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const lista = useRef<HTMLDivElement>(null)
  useNoScroll(aberto)

  const resultados = useMemo(() => (aberto && q.trim() ? procurar(q.trim()) : []), [aberto, q])
  useEffect(() => setSel(0), [q])

  useEffect(() => {
    if (!aberto) return
    input.current?.focus()
    input.current?.select()
  }, [aberto])

  useEffect(() => {
    lista.current?.querySelector('.busca-item.sel')?.scrollIntoView({ block: 'nearest' })
  }, [sel])

  if (!aberto) return null

  const escolher = (k: number) => {
    const r = resultados[k]
    if (r) onEscolher(r.p.slug, q)
  }

  const onKey = (e: React.KeyboardEvent) => {
    if (!resultados.length) return
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => (s + 1) % resultados.length) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => (s - 1 + resultados.length) % resultados.length) }
    else if (e.key === 'Enter') { e.preventDefault(); escolher(sel) }
  }

  return (
    <div className="busca">
      <div className="busca-scrim" onClick={onFechar} />
      <div className="busca-box" role="dialog" aria-modal="true" aria-label="Buscar nas regras">
        <div className="busca-input">
          <Icon name="search" />
          <input
            ref={input}
            type="search"
            placeholder="Buscar nas regras…"
            autoComplete="off"
            spellCheck={false}
            aria-controls="buscaRes"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={onKey}
          />
          <kbd onClick={onFechar}>Esc</kbd>
        </div>
        <div className="busca-res" id="buscaRes" role="listbox" ref={lista}>
          {!q.trim() ? (
            <p className="busca-dica">
              Digite para buscar em todas as {pages.length} páginas de regras.<br />
              <span>Ex.: <b>RDM</b>, <b>safe</b>, <b>sequestro</b>, <b>advertência</b></span>
            </p>
          ) : !resultados.length ? (
            <p className="busca-dica">Nada encontrado para “{q.trim()}”.</p>
          ) : (
            resultados.map((r, k) => {
              const cam = rotulo(r.p.slug)
              return (
                <a
                  key={r.p.slug}
                  className={`busca-item${k === sel ? ' sel' : ''}`}
                  role="option"
                  aria-selected={k === sel}
                  href={`#/${r.p.slug}`}
                  onClick={(e) => { e.preventDefault(); escolher(k) }}
                >
                  <span className="bi-top"><PageIcon p={r.p} /><b>{r.p.titulo}</b>{cam && <small>{cam}</small>}</span>
                  <span className="bi-txt" dangerouslySetInnerHTML={{ __html: r.trecho }} />
                </a>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}
