import type { UpdateEntry } from '@/types/rules'

/** ⚠ CONTEÚDO DE EXEMPLO */
export const updates: UpdateEntry[] = [
  {
    id: 'upd-exemplo-3',
    date: '2026-12-11',
    title: '[Exemplo] Ajustes em partidas',
    changes: [{ ruleId: 'pt-exploits-uso', ruleCode: 'PT-02.01', ruleTitle: '[Exemplo] Uso de falhas do jogo', type: 'added' }],
  },
  {
    id: 'upd-exemplo-2',
    date: '2026-12-10',
    title: '[Exemplo] Revisão de conduta',
    changes: [
      { ruleId: 'gr-conduta-respeito', ruleCode: 'GR-01.01', ruleTitle: '[Exemplo] Respeito entre jogadores', type: 'modified', note: 'Texto revisado.' },
      { ruleId: 'gr-conduta-provocacao', ruleCode: 'GR-01.02', ruleTitle: '[Exemplo] Provocações', type: 'added' },
    ],
  },
  {
    id: 'upd-exemplo-1',
    date: '2026-12-01',
    title: '[Exemplo] Lançamento do portal',
    version: '1.0',
    changes: [{ ruleId: 'pu-escala-niveis', ruleCode: 'PU-01.01', ruleTitle: '[Exemplo] Níveis de punição', type: 'added' }],
  },
]
