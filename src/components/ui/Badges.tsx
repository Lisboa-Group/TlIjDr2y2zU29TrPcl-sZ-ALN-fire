import type { ChangeType, Severity } from '@/types/rules'
import { cn } from '@/utils/cn'

const severityMap: Record<Exclude<Severity, 'normal'>, { label: string; cls: string }> = {
  grave: { label: 'Grave', cls: 'text-severity-grave bg-severity-grave/12' },
  attention: { label: 'Atenção', cls: 'text-severity-attention bg-severity-attention/12' },
}

/** Selo de gravidade — recorte chanfrado como os selos do lobby. */
export function SeverityBadge({ severity, className }: { severity: Severity; className?: string }) {
  if (severity === 'normal') return null
  const s = severityMap[severity]
  return <span className={cn('chamfer-sm type-label px-1.5 py-0.5', s.cls, className)}>{s.label}</span>
}

const changeMap: Record<ChangeType, { label: string; cls: string }> = {
  added: { label: 'Adicionada', cls: 'text-change-added' },
  modified: { label: 'Modificada', cls: 'text-change-modified' },
  removed: { label: 'Removida', cls: 'text-change-removed' },
}

export function ChangeBadge({ type, className }: { type: ChangeType; className?: string }) {
  const c = changeMap[type]
  return (
    <span className={cn('type-label inline-flex items-center gap-1.5', c.cls, className)}>
      <span className="size-1.5 rotate-45 bg-current" aria-hidden />
      {c.label}
    </span>
  )
}

/** Código de referência da regra. `tag` = etiqueta chanfrada usada no artigo. */
export function RuleCode({ code, tag, className }: { code: string; tag?: boolean; className?: string }) {
  return (
    <code
      className={cn(
        'type-code text-sm',
        tag ? 'chamfer-sm bg-brand-500/12 px-2 py-1 text-brand-400' : 'text-ink-3',
        className,
      )}
    >
      {code}
    </code>
  )
}

export function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="chamfer-sm type-code bg-fill-strong px-1.5 py-0.5 text-2xs text-ink-3">
      {children}
    </kbd>
  )
}
