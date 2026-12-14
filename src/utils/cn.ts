/** Junta classes condicionais. */
export const cn = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(' ')

export const formatDate = (iso: string) =>
  new Date(iso + (iso.length === 10 ? 'T12:00:00' : '')).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
