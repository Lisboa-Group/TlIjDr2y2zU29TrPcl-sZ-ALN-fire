import { AlertTriangle, Info, ShieldAlert } from 'lucide-react'
import type { CalloutKind, ContentBlock } from '@/types/rules'
import { cn } from '@/utils/cn'

const calloutMap: Record<CalloutKind, { label: string; icon: typeof Info; cls: string }> = {
  note: { label: 'Observação', icon: Info, cls: 'border-severity-info text-severity-info bg-severity-info/6' },
  warning: { label: 'Atenção', icon: AlertTriangle, cls: 'border-severity-attention text-severity-attention bg-severity-attention/6' },
  exception: { label: 'Exceção', icon: ShieldAlert, cls: 'border-brand-500 text-brand-400 bg-brand-500/6' },
}

/** Aviso, exceção ou observação — borda colorida à esquerda, rótulo em Anybody. */
export function Callout({ kind, title, text }: { kind: CalloutKind; title?: string; text: string }) {
  const c = calloutMap[kind]
  const Icon = c.icon
  return (
    <aside className={cn('cut-br my-5 border-l-2 px-4 py-3', c.cls)}>
      <p className="type-label mb-1.5 flex items-center gap-2 !text-[inherit]">
        <Icon className="size-3.5" />
        {title ?? c.label}
      </p>
      <p className="type-body text-[0.9375rem] leading-7 text-ink-2">{text}</p>
    </aside>
  )
}

/** Renderiza o corpo estruturado da regra (sem HTML vindo dos dados). */
export function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="type-body text-base leading-7 text-ink-2">
      {blocks.map((b, i) => {
        if (b.type === 'paragraph') return <p key={i} className="mt-3 first:mt-0">{b.text}</p>
        if (b.type === 'callout') return <Callout key={i} kind={b.kind} title={b.title} text={b.text} />
        const List = b.ordered ? 'ol' : 'ul'
        return (
          <List key={i} className={cn('mt-3 space-y-1.5 pl-5', b.ordered ? 'list-decimal marker:text-ink-3' : 'list-none')}>
            {b.items.map((it, j) => (
              <li key={j} className={cn('relative', !b.ordered && 'before:absolute before:-left-4 before:top-[0.7rem] before:size-1.5 before:rotate-45 before:bg-brand-500')}>
                {it}
              </li>
            ))}
          </List>
        )
      })}
    </div>
  )
}
