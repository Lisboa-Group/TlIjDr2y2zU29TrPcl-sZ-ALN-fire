/** Página reservada — implementada nas próximas etapas. */
import { useDocumentMeta } from '@/hooks/useDocumentMeta'

export default function PendingPage({ title, step }: { title: string; step: string }) {
  useDocumentMeta(title)
  return (
    <section className="mx-auto grid min-h-[70vh] max-w-(--container-page) place-content-center gap-4 px-5 text-center">
      <p className="type-label">{step}</p>
      <h1 className="type-title text-5xl">{title}</h1>
    </section>
  )
}
