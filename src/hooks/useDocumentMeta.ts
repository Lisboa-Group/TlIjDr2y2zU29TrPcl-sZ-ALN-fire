import { useEffect } from 'react'

const BASE_TITLE = 'Regulamento FIRE'
const BASE_DESC = 'Regulamento oficial do FIRE PVP. Consulte as regras por categoria, código ou palavra.'

/** Título da aba e descrição por página. */
export function useDocumentMeta(title?: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${BASE_TITLE}` : `${BASE_TITLE} — Regras oficiais`
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (meta) meta.content = description ?? BASE_DESC
  }, [title, description])
}
