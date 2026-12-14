/** Escapa texto para HTML. */
export const escAll = (s: string) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Remove acentos e deixa minúsculo — "Punição" encontra "punicao". */
export const norm = (s: string) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

/** Gera um id de âncora a partir de um texto. */
export const slugify = (s: string) =>
  norm(s).replace(/<[^>]*>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'secao'
