import type { Category } from '@/types/rules'

/**
 * ⚠ CONTEÚDO DE EXEMPLO — apenas para validar estrutura, navegação e leitura.
 * Nomes, descrições e textos marcados com [Exemplo] NÃO são regras do FIRE.
 * Substituir pelo regulamento oficial (um arquivo por categoria).
 */

const p = (text: string) => ({ type: 'paragraph' as const, text })
const lorem =
  'Texto de exemplo para validar a leitura. O conteúdo oficial será importado do regulamento do FIRE, mantendo parágrafos curtos, linguagem direta e exemplos quando necessário.'

export const regrasGerais: Category = {
  id: 'cat-regras-gerais',
  slug: 'regras-gerais',
  code: 'GR',
  order: 1,
  title: 'Regras Gerais',
  description: '[Exemplo] Princípios que valem para todos os jogadores, dentro e fora das partidas.',
  icon: 'Scale',
  subcategories: [
    {
      id: 'sub-gr-conduta',
      code: '01',
      title: 'Conduta',
      description: '[Exemplo] Como os jogadores devem se comportar na comunidade.',
      rules: [
        {
          id: 'gr-conduta-respeito',
          code: 'GR-01.01',
          title: '[Exemplo] Respeito entre jogadores',
          severity: 'grave',
          featured: true,
          tags: ['conduta', 'convivência', 'ofensa'],
          related: ['gr-conduta-provocacao', 'pu-escala-niveis'],
          updatedAt: '2026-12-10',
          body: [
            p(lorem),
            { type: 'list', items: ['Primeiro item de exemplo.', 'Segundo item de exemplo.', 'Terceiro item de exemplo.'] },
            { type: 'callout', kind: 'warning', title: 'Atenção', text: 'Aviso de exemplo: a infração pode resultar em punição imediata.' },
          ],
        },
        {
          id: 'gr-conduta-provocacao',
          code: 'GR-01.02',
          title: '[Exemplo] Provocações',
          severity: 'attention',
          tags: ['provocação', 'chat'],
          updatedAt: '2026-12-08',
          body: [p(lorem), { type: 'callout', kind: 'exception', title: 'Exceção', text: 'Exceção de exemplo: situações previstas em eventos oficiais.' }],
        },
      ],
    },
    {
      id: 'sub-gr-contas',
      code: '02',
      title: 'Contas',
      rules: [
        {
          id: 'gr-contas-compartilhamento',
          code: 'GR-02.01',
          title: '[Exemplo] Compartilhamento de conta',
          severity: 'normal',
          tags: ['conta'],
          body: [p(lorem), { type: 'callout', kind: 'note', title: 'Observação', text: 'Observação de exemplo para validar o componente.' }],
        },
      ],
    },
  ],
}

export const partidas: Category = {
  id: 'cat-partidas',
  slug: 'partidas',
  code: 'PT',
  order: 2,
  title: 'Partidas',
  description: '[Exemplo] Regras aplicadas durante os modos de jogo.',
  icon: 'Crosshair',
  subcategories: [
    {
      id: 'sub-pt-geral',
      code: '01',
      title: 'Geral',
      rules: [
        { id: 'pt-geral-abandono', code: 'PT-01.01', title: '[Exemplo] Abandono de partida', severity: 'attention', body: [p(lorem)] },
        { id: 'pt-geral-time', code: 'PT-01.02', title: '[Exemplo] Combinação entre times', severity: 'grave', body: [p(lorem), p(lorem)] },
      ],
    },
    {
      id: 'sub-pt-exploits',
      code: '02',
      title: 'Bugs e exploits',
      rules: [
        {
          id: 'pt-exploits-uso',
          code: 'PT-02.01',
          title: '[Exemplo] Uso de falhas do jogo',
          severity: 'grave',
          updatedAt: '2026-12-11',
          body: [p(lorem), { type: 'list', ordered: true, items: ['Passo de exemplo.', 'Outro passo de exemplo.'] }],
        },
      ],
    },
  ],
}

export const lobby: Category = {
  id: 'cat-lobby',
  slug: 'lobby-e-salas',
  code: 'LB',
  order: 3,
  title: 'Lobby e Salas',
  description: '[Exemplo] Convivência no lobby, criação de salas e uso do chat.',
  icon: 'Users',
  subcategories: [
    {
      id: 'sub-lb-salas',
      code: '01',
      title: 'Salas',
      rules: [{ id: 'lb-salas-nome', code: 'LB-01.01', title: '[Exemplo] Nome de salas', severity: 'normal', body: [p(lorem)] }],
    },
    {
      id: 'sub-lb-chat',
      code: '02',
      title: 'Chat',
      rules: [{ id: 'lb-chat-spam', code: 'LB-02.01', title: '[Exemplo] Spam e divulgação', severity: 'attention', body: [p(lorem)] }],
    },
  ],
}

export const punicoes: Category = {
  id: 'cat-punicoes',
  slug: 'punicoes',
  code: 'PU',
  order: 4,
  title: 'Punições e Denúncias',
  description: '[Exemplo] Escala de punições e como abrir uma denúncia.',
  icon: 'Gavel',
  subcategories: [
    {
      id: 'sub-pu-escala',
      code: '01',
      title: 'Escala',
      rules: [
        {
          id: 'pu-escala-niveis',
          code: 'PU-01.01',
          title: '[Exemplo] Níveis de punição',
          severity: 'normal',
          body: [p(lorem), { type: 'list', items: ['Advertência — exemplo.', 'Suspensão — exemplo.', 'Banimento — exemplo.'] }],
        },
      ],
    },
    {
      id: 'sub-pu-denuncias',
      code: '02',
      title: 'Denúncias',
      rules: [{ id: 'pu-denuncias-provas', code: 'PU-02.01', title: '[Exemplo] Provas necessárias', severity: 'attention', body: [p(lorem)] }],
    },
  ],
}
