import { useState } from 'react'
import { Check, Link2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { FlatRule } from '@/utils/rules'
import { ruleHref } from '@/utils/rules'
import { RuleCode, SeverityBadge } from '@/components/ui/Badges'
import { ContentBlocks } from './ContentBlocks'
import { formatDate } from '@/utils/cn'

/** Uma regra: código chanfrado (copia o link), gravidade, título, corpo e relacionadas. */
export function RuleArticle({ rule, related }: { rule: FlatRule; related: FlatRule[] }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    const base = import.meta.env.BASE_URL.replace(/\/$/, '')
    const url = `${window.location.origin}${base}${ruleHref(rule)}`
    try { await navigator.clipboard.writeText(url) } catch { /* sem permissão: segue para a âncora */ }
    history.replaceState(null, '', `#${rule.code}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  return (
    <article id={rule.code} className="cut-br group -mx-4 px-4 py-6 md:-mx-5 md:px-5">
      <header className="mb-3 flex flex-wrap items-center gap-2.5">
        <button onClick={copy} className="flex items-center gap-1.5" title="Copiar link da regra" aria-label={`Copiar link da regra ${rule.code}`}>
          <RuleCode code={rule.code} tag />
          <span className="text-ink-4 opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100">
            {copied ? <Check className="size-3.5 text-change-added" /> : <Link2 className="size-3.5" />}
          </span>
        </button>
        <SeverityBadge severity={rule.severity} />
        {copied && <span className="type-label !text-change-added">Link copiado</span>}
        {rule.updatedAt && <span className="type-label ml-auto !text-ink-4">Atualizada em {formatDate(rule.updatedAt)}</span>}
      </header>

      <h3 className="type-heading mb-3 text-[1.625rem] leading-tight md:text-[1.75rem]">{rule.title}</h3>
      <ContentBlocks blocks={rule.body} />

      {related.length > 0 && (
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="type-label">Relacionadas</span>
          {related.map((r) => (
            <Link key={r.id} to={ruleHref(r)} className="chamfer-sm flex items-center gap-2 bg-fill px-2 py-1 transition-colors hover:bg-fill-strong">
              <RuleCode code={r.code} className="!text-xs" />
              <span className="type-body text-xs text-ink-2">{r.title}</span>
            </Link>
          ))}
        </div>
      )}
    </article>
  )
}
