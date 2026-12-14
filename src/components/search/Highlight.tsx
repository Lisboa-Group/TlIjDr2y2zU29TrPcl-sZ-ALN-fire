import { highlight } from '@/utils/search'

/** Destaca os termos pesquisados sem injetar HTML. */
export function Highlight({ text, query }: { text: string; query: string }) {
  return (
    <>
      {highlight(text, query).map((part, i) =>
        part.match ? (
          <mark key={i} className="rounded-[1px] bg-brand-500/25 text-ink-1 shadow-[0_1px_0_0_var(--color-brand-500)]">
            {part.text}
          </mark>
        ) : (
          <span key={i}>{part.text}</span>
        ),
      )}
    </>
  )
}
