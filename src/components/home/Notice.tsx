import { AlertTriangle } from 'lucide-react'
import { site } from '@/data/site'

/** Aviso institucional em uma linha. */
export function Notice() {
  return (
    <p className="type-body flex items-center gap-2.5 text-sm text-ink-3">
      <AlertTriangle className="size-4 shrink-0 text-severity-attention" />
      {site.notice}
    </p>
  )
}
