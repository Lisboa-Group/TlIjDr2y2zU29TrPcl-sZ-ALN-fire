import { ICONS } from '@/lib/icons'
import type { Pagina } from '@/types/regras'

/** Ícone de linha (os mesmos traços do site original). */
export function Icon({ name, className = 'ic' }: { name: string; className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS[name] ?? '' }} />
}

/** Ícone de uma página: emoji, ou "svg:nome" para os ícones de linha. */
export function PageIcon({ p, className }: { p: Pick<Pagina, 'icone'>; className?: string }) {
  if (!p.icone) return null
  if (p.icone.startsWith('svg:')) return <Icon name={p.icone.slice(4)} className={className || 'p-ic p-svg'} />
  return <span className={className || 'p-ic'} aria-hidden="true">{p.icone}</span>
}
