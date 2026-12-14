import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { useRulebook } from '@/hooks/useRulebook'
import { ChangeRowItem } from '@/components/home/RecentUpdates'
import { formatDate } from '@/utils/cn'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'

/** Histórico completo de alterações, agrupado por atualização. */
export default function UpdatesPage() {
  const { book, rules } = useRulebook()
  useDocumentMeta('Atualizações', 'Histórico de regras adicionadas, modificadas e removidas do regulamento FIRE.')
  const byId = useMemo(() => new Map(rules.map((r) => [r.id, r])), [rules])
  if (!book) return <div className="min-h-[60vh]" />
  const entries = [...book.updates].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <div className="mx-auto max-w-4xl px-4 pb-20 pt-8 md:px-6 md:pt-10">
      <nav aria-label="Trilha" className="type-label mb-8 flex items-center gap-1.5">
        <Link to="/" className="hover:!text-ink-1">Início</Link>
        <ChevronRight className="size-3" />
        <span className="!text-ink-2">Atualizações</span>
      </nav>
      <header className="mb-10 border-b border-line pb-8">
        <p className="type-label mb-3 flex items-center gap-2 !text-brand-500"><span className="h-px w-6 bg-brand-500" aria-hidden />Histórico</p>
        <h1 className="type-title text-[2.75rem] md:text-[3.5rem]">Atualizações</h1>
        <p className="type-body mt-4 text-lg text-ink-2">Regras adicionadas, modificadas e removidas, da mais recente para a mais antiga.</p>
      </header>

      <ol className="space-y-12">
        {entries.map((u) => (
          <li key={u.id} className="grid gap-4 md:grid-cols-[10rem_1fr]">
            <div className="md:pt-1">
              <time dateTime={u.date} className="type-heading text-lg">{formatDate(u.date)}</time>
              {u.version && <p className="type-label mt-1">Versão {u.version}</p>}
            </div>
            <div>
              <h2 className="type-heading mb-3 text-2xl">{u.title}</h2>
              {u.summary && <p className="type-body mb-3 text-ink-2">{u.summary}</p>}
              <ul className="space-y-2">
                {u.changes.map((c, i) => (
                  <li key={`${c.ruleId}-${i}`}><ChangeRowItem row={{ ...c, date: u.date, rule: byId.get(c.ruleId) }} showDate={false} /></li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
