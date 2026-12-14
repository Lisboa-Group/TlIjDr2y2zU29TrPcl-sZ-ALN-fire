import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight } from 'lucide-react'
import type { RuleChange, UpdateEntry } from '@/types/rules'
import type { FlatRule } from '@/utils/rules'
import { ruleHref } from '@/utils/rules'
import { ChangeBadge, RuleCode } from '@/components/ui/Badges'
import { SectionHeading } from './SectionHeading'
import { formatDate } from '@/utils/cn'

export interface ChangeRow extends RuleChange { date: string; rule?: FlatRule }

/** Achata o histórico em linhas (mais recente primeiro) e resolve a regra de cada mudança. */
export function toChangeRows(updates: UpdateEntry[], byId: Map<string, FlatRule>): ChangeRow[] {
  return [...updates]
    .sort((a, b) => b.date.localeCompare(a.date))
    .flatMap((u) => u.changes.map((c) => ({ ...c, date: u.date, rule: byId.get(c.ruleId) })))
}

/** Uma alteração: tipo, código, título, categoria e data — leva direto à regra. */
export function ChangeRowItem({ row, showDate = true, compact = false }: { row: ChangeRow; showDate?: boolean; compact?: boolean }) {
  const content = compact ? (
    <>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-3">
          <ChangeBadge type={row.type} />
          <RuleCode code={row.ruleCode} className="!text-xs" />
          <time dateTime={row.date} className="type-label ml-auto !text-ink-4">{formatDate(row.date)}</time>
        </span>
        <span className="type-heading mt-1.5 block truncate text-[1.0625rem]">{row.ruleTitle}</span>
        <span className="type-label !text-ink-4">{row.rule?.category.title ?? 'Regra removida'}</span>
      </span>
      {row.rule && <ChevronRight className="size-4 shrink-0 text-ink-4 transition-transform group-hover:translate-x-0.5 group-hover:text-ink-1" />}
    </>
  ) : (
    <>
      <ChangeBadge type={row.type} className="w-24 shrink-0" />
      <RuleCode code={row.ruleCode} className="w-20 shrink-0" />
      <span className="min-w-0 flex-1">
        <span className="type-heading block truncate text-[1.0625rem]">{row.ruleTitle}</span>
        <span className="type-label !text-ink-4">
          {row.rule?.category.title ?? 'Regra removida'}
          {row.note && ` · ${row.note}`}
        </span>
      </span>
      {showDate && <time dateTime={row.date} className="type-label hidden shrink-0 sm:block">{formatDate(row.date)}</time>}
      {row.rule && <ChevronRight className="size-4 shrink-0 text-ink-4 transition-transform group-hover:translate-x-0.5 group-hover:text-ink-1" />}
    </>
  )
  const cls = 'cut-card group flex items-center gap-x-4 gap-y-1 px-4 py-3.5'
  return row.rule && row.type !== 'removed' ? (
    <Link to={ruleHref(row.rule)} className={`${cls} cut-card-interactive`}>{content}</Link>
  ) : (
    <div className={cls}>{content}</div>
  )
}

export function RecentUpdates({ rows }: { rows: ChangeRow[] }) {
  return (
    <section aria-labelledby="alteracoes">
      <SectionHeading
        index="02"
        title="Últimas alterações"
        action={
          <Link to="/atualizacoes" className="type-button group flex items-center gap-1.5 text-[0.8125rem] text-ink-3 hover:text-ink-1">
            Histórico <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        }
      />
      <ul id="alteracoes" className="space-y-2">
        {rows.slice(0, 6).map((r, i) => (
          <li key={`${r.ruleId}-${r.type}-${i}`}><ChangeRowItem row={r} compact /></li>
        ))}
      </ul>
    </section>
  )
}
