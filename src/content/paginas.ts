import type { PaginaMeta } from '@/types/regras'

/*
 * Ordem e metadados das páginas de regras.
 * O texto de cada página fica em src/content/paginas/<slug>.md (markdown do GitBook).
 *
 * - slug      = endereço da página (#/slug)
 * - titulo    = título no menu e no topo da página
 * - icone     = emoji, ou "svg:nome" para os ícones de linha (src/components/ui/Icon.tsx)
 * - grupo     = seção do menu onde a página aparece
 * - pai       = slug da página "mãe" (vira subpágina no menu)
 * - descricao = subtítulo logo abaixo do título
 * - oculto    = existe (link direto e busca), mas não aparece no menu
 * - inicio    = página inicial
 * A ordem desta lista é a ordem do menu e dos botões Anterior/Próximo.
 */
export const paginas: PaginaMeta[] = [
  { slug: "inicio", titulo: "FIRE PVP", icone: "🔥", descricao: "Leia antes de jogar. Ao conectar no FIRE PVP você concorda com todas as regras deste site, e não conhecer a regra não livra ninguém de punição.", inicio: true },
  { slug: "termos-gerais", titulo: "01. TERMOS GERAIS", icone: "🔥", grupo: "REGRAS GERAIS" },
  { slug: "contas-e-identidade", titulo: "02. CONTAS E IDENTIDADE", icone: "👤", grupo: "REGRAS GERAIS" },
  { slug: "conduta-e-respeito", titulo: "03. CONDUTA E RESPEITO", icone: "🤝", grupo: "REGRAS GERAIS" },
  { slug: "chat-e-comunicacao", titulo: "04. CHAT E COMUNICAÇÃO", icone: "🎙️", grupo: "REGRAS GERAIS" },
  { slug: "divulgacao", titulo: "05. DIVULGAÇÃO", icone: "📢", grupo: "REGRAS GERAIS" },
  { slug: "fair-play", titulo: "06. FAIR PLAY", icone: "🛡️", grupo: "FAIR PLAY E SEGURANÇA" },
  { slug: "cheats-e-programas-proibidos", titulo: "07. CHEATS E PROGRAMAS PROIBIDOS", icone: "🚫", grupo: "FAIR PLAY E SEGURANÇA" },
  { slug: "modificacoes-e-arquivos-do-jogo", titulo: "08. MODIFICAÇÕES E ARQUIVOS DO JOGO", icone: "🗂️", grupo: "FAIR PLAY E SEGURANÇA" },
  { slug: "bugs-e-exploits", titulo: "09. BUGS E EXPLOITS", icone: "🐛", grupo: "FAIR PLAY E SEGURANÇA" },
  { slug: "regras-gerais-de-partidas", titulo: "10. REGRAS GERAIS DE PARTIDAS", icone: "🎮", grupo: "PARTIDAS E COMPETITIVO" },
  { slug: "regras-cs-5x5", titulo: "11. REGRAS — CS 5x5", icone: "🔫", grupo: "PARTIDAS E COMPETITIVO" },
  { slug: "regras-battle-royale", titulo: "12. REGRAS — BATTLE ROYALE", icone: "🪂", grupo: "PARTIDAS E COMPETITIVO" },
  { slug: "teaming-e-aliancas", titulo: "13. TEAMING E ALIANÇAS", icone: "🤝", grupo: "PARTIDAS E COMPETITIVO" },
  { slug: "wintrade-e-manipulacao", titulo: "14. WINTRADE E MANIPULAÇÃO", icone: "📊", grupo: "PARTIDAS E COMPETITIVO" },
  { slug: "clas-e-times", titulo: "15. CLÃS / TIMES", icone: "👥", grupo: "PARTIDAS E COMPETITIVO" },
  { slug: "competitivo-e-ranking", titulo: "16. COMPETITIVO E RANKING", icone: "🏆", grupo: "PARTIDAS E COMPETITIVO" },
  { slug: "eventos-e-campeonatos", titulo: "17. EVENTOS E CAMPEONATOS", icone: "🏅", grupo: "PARTIDAS E COMPETITIVO" },
  { slug: "spawn-kill", titulo: "18. SPAWN KILL", icone: "🔄", grupo: "PARTIDAS E COMPETITIVO" },
  { slug: "abandono-e-afk", titulo: "19. ABANDONO E AFK", icone: "💤", grupo: "PARTIDAS E COMPETITIVO" },
  { slug: "denuncias", titulo: "20. DENÚNCIAS", icone: "🚨", grupo: "DENÚNCIAS E TELAGEM" },
  { slug: "sistema-de-provas", titulo: "21. SISTEMA DE PROVAS", icone: "🎥", grupo: "DENÚNCIAS E TELAGEM" },
  { slug: "anticheat", titulo: "22. ANTICHEAT", icone: "🤖", grupo: "DENÚNCIAS E TELAGEM" },
  { slug: "pc-check-telagem", titulo: "23. PC CHECK / TELAGEM", icone: "🖥️", grupo: "DENÚNCIAS E TELAGEM" },
  { slug: "regras-durante-a-telagem", titulo: "24. REGRAS DURANTE A TELAGEM", icone: "⚠️", grupo: "DENÚNCIAS E TELAGEM" },
  { slug: "recusa-ou-obstrucao-de-telagem", titulo: "25. RECUSA OU OBSTRUÇÃO DE TELAGEM", icone: "🚫", grupo: "DENÚNCIAS E TELAGEM" },
  { slug: "recursos-e-revisoes", titulo: "26. RECURSOS E REVISÕES", icone: "🔍", grupo: "STAFF, LOJA E CONTAS" },
  { slug: "staff-e-atendimento", titulo: "27. STAFF E ATENDIMENTO", icone: "🧑‍💼", grupo: "STAFF, LOJA E CONTAS" },
  { slug: "loja-vips-e-premiacoes", titulo: "28. LOJA, VIPS E PREMIAÇÕES", icone: "💰", grupo: "STAFF, LOJA E CONTAS" },
  { slug: "contas-banidas-e-evasao", titulo: "29. CONTAS BANIDAS E EVASÃO", icone: "🔒", grupo: "STAFF, LOJA E CONTAS" },
  { slug: "seguranca-e-privacidade", titulo: "30. SEGURANÇA E PRIVACIDADE", icone: "🔐", grupo: "STAFF, LOJA E CONTAS" },
  { slug: "sistema-de-punicoes", titulo: "31. SISTEMA DE PUNIÇÕES", icone: "⚖️", grupo: "PUNIÇÕES" },
  { slug: "tabela-de-punicoes", titulo: "32. TABELA DE PUNIÇÕES", icone: "📊", grupo: "PUNIÇÕES" },
  { slug: "reincidencia", titulo: "33. REINCIDÊNCIA", icone: "🔁", grupo: "PUNIÇÕES" },
  { slug: "casos-nao-previstos", titulo: "34. CASOS NÃO PREVISTOS", icone: "🧠", grupo: "PUNIÇÕES" },
  { slug: "termos-finais", titulo: "35. TERMOS FINAIS", icone: "🔥", grupo: "PUNIÇÕES" },
]
