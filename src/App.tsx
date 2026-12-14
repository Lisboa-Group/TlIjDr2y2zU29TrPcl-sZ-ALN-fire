import { useCallback, useEffect, useRef, useState } from 'react'
import { bySlug, home } from '@/content'
import { useHashRoute } from '@/hooks/useHashRoute'
import { useNoScroll } from '@/hooks/useNoScroll'
import { termos as termosDe } from '@/utils/busca'
import { Topbar } from '@/components/layout/Topbar'
import { Footer } from '@/components/layout/Footer'
import { DocsSidebar } from '@/components/docs/DocsSidebar'
import { PageView, type Titulo } from '@/components/docs/PageView'
import { TableOfContents } from '@/components/docs/TableOfContents'
import { SearchDialog } from '@/components/search/SearchDialog'
import { Icon } from '@/components/ui/Icon'

export default function App() {
  const { rota, ir } = useHashRoute()
  const p = bySlug.get(rota.slug) ?? home

  const [busca, setBusca] = useState(false)
  const [indice, setIndice] = useState(false)
  const [titulos, setTitulos] = useState<Titulo[]>([])
  const [versao, setVersao] = useState(0)
  const termos = useRef<{ slug: string; termos: string[] } | null>(null)
  useNoScroll(indice)

  // fecha o índice do celular ao trocar de página
  useEffect(() => setIndice(false), [p])

  // Ctrl K / "/" abrem a busca; Esc fecha busca ou índice
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase()
      if ((e.ctrlKey || e.metaKey) && k === 'k') { e.preventDefault(); setBusca((b) => !b); return }
      const tag = (document.activeElement?.tagName ?? '').toLowerCase()
      if (k === '/' && !busca && !/input|textarea|select/.test(tag)) { e.preventDefault(); setBusca(true); return }
      if (k === 'escape') { if (busca) setBusca(false); else setIndice(false) }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [busca])

  const escolher = useCallback((slug: string, consulta: string) => {
    termos.current = { slug, termos: termosDe(consulta) }
    setVersao((v) => v + 1)
    setBusca(false)
    ir(`#/${slug}`)
  }, [ir])

  return (
    <>
      <a href="#conteudo" className="skip-link" onClick={(e) => { e.preventDefault(); document.getElementById('conteudo')?.focus() }}>
        Pular para o conteúdo
      </a>
      <div className="backdrop" aria-hidden="true" />
      <Topbar />

      <div className="docs" id="docs">
        <DocsSidebar ativo={p.slug} aberto={indice} onBuscar={() => setBusca(true)} onNavegar={() => setIndice(false)} />
        {indice && <div className="docs-scrim" onClick={() => setIndice(false)} />}

        <main className="docs-main" id="conteudo" tabIndex={-1}>
          <div className="docs-mobilebar">
            <button type="button" className="mb-btn" aria-controls="docsSide" aria-expanded={indice} onClick={() => setIndice((v) => !v)}>
              <Icon name="menu" />
              <span>Índice</span>
            </button>
            <span className="mb-title">{p.titulo}</span>
            <button type="button" className="mb-btn mb-icon" aria-label="Buscar nas regras" onClick={() => setBusca(true)}>
              <Icon name="search" />
            </button>
          </div>
          <PageView p={p} ancora={rota.ancora} n={rota.n} termos={termos} versao={versao} onTitulos={setTitulos} />
        </main>

        <TableOfContents slug={p.slug} titulos={titulos} />
      </div>

      <Footer />
      <SearchDialog aberto={busca} onFechar={() => setBusca(false)} onEscolher={escolher} />
    </>
  )
}
