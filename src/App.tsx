import { lazy } from 'react'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import { RulebookProvider, useRulebook } from '@/hooks/useRulebook'
import { UIProvider } from '@/hooks/useUI'
import { RootLayout } from '@/layouts/RootLayout'
import { DocsLayout } from '@/layouts/DocsLayout'
import HomePage from '@/pages/HomePage'
import PendingPage from '@/pages/PendingPage'
import { categoryHref, sortCategories } from '@/utils/rules'

// Leitura e histórico carregam sob demanda: a Início fica mais leve.
const CategoryPage = lazy(() => import('@/pages/CategoryPage'))
const UpdatesPage = lazy(() => import('@/pages/UpdatesPage'))

/** /regras abre a primeira categoria do regulamento. */
function RulesIndex() {
  const { book } = useRulebook()
  if (!book) return null
  const first = sortCategories(book.categories)[0]
  return first ? <Navigate to={categoryHref(first.slug)} replace /> : <PendingPage title="Regulamento vazio" step="Sem categorias" />
}

/**
 * Rotas:
 *  /                          Início (apresentação, categorias, alterações)
 *  /regras                    → primeira categoria
 *  /regras/:categoria         Leitura (sidebar + conteúdo + índice)
 *  /regras/:categoria#CODIGO  Link direto para uma regra
 *  /atualizacoes              Histórico de alterações
 */
const router = createBrowserRouter([
  {
    element: (
      <UIProvider>
        <RootLayout />
      </UIProvider>
    ),
    children: [
      { index: true, element: <HomePage /> },
      {
        path: 'regras',
        element: <DocsLayout />,
        children: [
          { index: true, element: <RulesIndex /> },
          { path: ':categoria', element: <CategoryPage /> },
        ],
      },
      { path: 'atualizacoes', element: <UpdatesPage /> },
      { path: '*', element: <PendingPage title="Página não encontrada" step="404" /> },
    ],
  },
], {
  // Mesmo prefixo do build (ex.: /fire-rules-website no GitHub Pages)
  basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/',
})

export default function App() {
  return (
    <RulebookProvider>
      <RouterProvider router={router} />
    </RulebookProvider>
  )
}
