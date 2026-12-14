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
  { slug: "whitelist-hospitalar", titulo: "WHITELIST HOSPITALAR", icone: "🏥", grupo: "INICIO DE TODO REGRAMENTO DO SERVIDOR" },
  { slug: "regras-basicas", titulo: "REGRAS BÁSICAS", icone: "📚", grupo: "INICIO DE TODO REGRAMENTO DO SERVIDOR" },
  { slug: "power-gaming", titulo: "POWER GAMING", icone: "svg:car", grupo: "INICIO DE TODO REGRAMENTO DO SERVIDOR", pai: "regras-basicas" },
  { slug: "anti-amor-a-vida", titulo: "ANTI-AMOR Á VIDA", icone: "svg:heart", grupo: "INICIO DE TODO REGRAMENTO DO SERVIDOR", pai: "regras-basicas" },
  { slug: "combat-login", titulo: "COMBAT LOGIN", icone: "svg:chevron", grupo: "INICIO DE TODO REGRAMENTO DO SERVIDOR", pai: "regras-basicas" },
  { slug: "vehicle-deathmatch-vdm", titulo: "VEHICLE DEATHMATCH (VDM)", icone: "svg:carcrash", grupo: "INICIO DE TODO REGRAMENTO DO SERVIDOR", pai: "regras-basicas" },
  { slug: "random-deathmatch-rdm", titulo: "RANDOM DEATHMATCH (RDM)", icone: "svg:coffin", grupo: "INICIO DE TODO REGRAMENTO DO SERVIDOR", pai: "regras-basicas" },
  { slug: "trash-rp", titulo: "TRASH RP", icone: "svg:hand", grupo: "INICIO DE TODO REGRAMENTO DO SERVIDOR", pai: "regras-basicas" },
  { slug: "cop-bait", titulo: "COP BAIT", icone: "svg:face", grupo: "INICIO DE TODO REGRAMENTO DO SERVIDOR", pai: "regras-basicas" },
  { slug: "revenge-kill", titulo: "REVENGE KILL", icone: "svg:alert", grupo: "INICIO DE TODO REGRAMENTO DO SERVIDOR", pai: "regras-basicas" },
  { slug: "area-segura", titulo: "ÁREA SEGURA", icone: "🟩", grupo: "INICIO DE TODO REGRAMENTO DO SERVIDOR", descricao: "Safe-zones são locais onde não podem acontecer nenhum tipo de ação." },
  { slug: "sistema-de-punicao", titulo: "SISTEMA DE PUNIÇÃO", icone: "🔴", grupo: "INICIO DE TODO REGRAMENTO DO SERVIDOR" },
  { slug: "sistema-de-punicao-fac", titulo: "SISTEMA DE PUNIÇÃO FAC", icone: "🟡", grupo: "INICIO DE TODO REGRAMENTO DO SERVIDOR" },
  { slug: "regras-de-personagem", titulo: "REGRAS DE PERSONAGEM", icone: "👤", grupo: "INICIO DE TODO REGRAMENTO DO SERVIDOR" },
  { slug: "aplicativos-e-chamados", titulo: "APLICATIVOS E CHAMADOS", icone: "📱", grupo: "INICIO DE TODO REGRAMENTO DO SERVIDOR" },
  { slug: "regras-empregos-legais", titulo: "REGRAS - EMPREGOS LEGAIS", icone: "💼", grupo: "INICIO DE TODO REGRAMENTO DO SERVIDOR" },
  { slug: "hospital-retirada-de-orgao", titulo: "HOSPITAL / RETIRADA DE ÓRGÃO", icone: "🏥", grupo: "INICIO DE TODO REGRAMENTO DO SERVIDOR" },
  { slug: "mecanico", titulo: "MECÂNICO", icone: "🔧", grupo: "INICIO DE TODO REGRAMENTO DO SERVIDOR" },
  { slug: "policiais", titulo: "POLICIAIS", icone: "🚨", grupo: "INICIO DE TODO REGRAMENTO DO SERVIDOR" },
  { slug: "comportamento-em-perseguicao", titulo: "COMPORTAMENTO EM PERSEGUIÇÃO", icone: "🚔", grupo: "INICIO DE TODO REGRAMENTO DO SERVIDOR", pai: "policiais" },
  { slug: "flashbang-e-gas-lacrimogeneo", titulo: "FLASHBANG E GÁS LACRIMOGÊNEO", icone: "🔦", grupo: "INICIO DE TODO REGRAMENTO DO SERVIDOR", pai: "policiais" },
  { slug: "ronda-ostensiva", titulo: "RONDA OSTENSIVA", icone: "👮‍♂️", grupo: "INICIO DE TODO REGRAMENTO DO SERVIDOR", pai: "policiais" },
  { slug: "regras-de-incursao", titulo: "REGRAS DE INCURSÃO", icone: "🏴", grupo: "INICIO DE TODO REGRAMENTO DO SERVIDOR", pai: "policiais" },
  { slug: "faccoes-criminosas", titulo: "FACÇÕES CRIMINOSAS", icone: "💣", grupo: "INICIO DE TODO REGRAMENTO DO SERVIDOR" },
  { slug: "regras-de-favelas", titulo: "Regras de favelas", icone: "☠️", grupo: "INICIO DE TODO REGRAMENTO DO SERVIDOR", pai: "faccoes-criminosas" },
  { slug: "trafico-de-drogas", titulo: "TRÁFICO DE DROGAS", icone: "🍀", grupo: "INICIO DE TODO REGRAMENTO DO SERVIDOR", pai: "faccoes-criminosas" },
  { slug: "guerras-faccao-x-faccao", titulo: "GUERRAS (facção X facção)", icone: "🚨", grupo: "INICIO DE TODO REGRAMENTO DO SERVIDOR", pai: "faccoes-criminosas", descricao: "As regras de guerras são muito importante para entender como funciona e evitar ADV facção." },
  { slug: "protecao-de-residencias", titulo: "PROTEÇÃO DE RESIDÊNCIAS", icone: "🏡", grupo: "INICIO DE TODO REGRAMENTO DO SERVIDOR" },
  { slug: "maquininha-de-cabelo-e-micro-ondas", titulo: "MAQUININHA DE CABELO E MICRO-ONDAS", icone: "💇", grupo: "INICIO DE TODO REGRAMENTO DO SERVIDOR", descricao: "A utilização dos itens Maquininha de Cabelo e Micro-ondas é permitida exclusivamente em situações que envolvam um contexto de RP válido e justificável." },
  { slug: "regras-de-baque", titulo: "REGRAS DE BAQUE", icone: "☠️", grupo: "TOPICO 2", oculto: true },
  { slug: "regras-de-dominacao", titulo: "REGRAS DE DOMINAÇÃO", icone: "🔫", grupo: "TOPICO 2", oculto: true },
  { slug: "regras-de-anoes", titulo: "REGRAS DE ANÕES", icone: "🧒", grupo: "TOPICO 2" },
  { slug: "regras-de-crianca", titulo: "REGRAS DE CRIANÇA", icone: "👶", grupo: "TOPICO 2" },
  { slug: "regras-de-gravidez", titulo: "REGRAS DE GRAVIDEZ", icone: "🤰", grupo: "TOPICO 2" },
  { slug: "regras-air-drop", titulo: "REGRAS AIR DROP", icone: "🪂", grupo: "TOPICO 2" },
  { slug: "regras-do-carro-forte", titulo: "REGRAS DO CARRO-FORTE", icone: "🚗", grupo: "TOPICO 2", descricao: "REGRAMENTOS SOBRE CARRO FORTE" },
  { slug: "regras-heli-crash", titulo: "REGRAS HELI CRASH", icone: "🚁", grupo: "TOPICO 2", oculto: true },
  { slug: "regras-acoes-de-rua", titulo: "REGRAS AÇÕES DE RUA", icone: "📕" },
  { slug: "regras-de-perseguicao", titulo: "REGRAS DE PERSEGUIÇÃO", icone: "🚘" },
  { slug: "r.o-incursao", titulo: "R.O / INCURSÃO", icone: "🚨", descricao: "📌 OBRIGATÓRIO: Todas as R.O. e incursões deverão ser registradas pelo PAINEL DE GUERRA." },
  { slug: "pacificacao", titulo: "PACIFICAÇÃO", icone: "🏳️" },
  { slug: "invasao-fac-vs-fac", titulo: "INVASÃO FAC VS FAC", icone: "🏴" },
  { slug: "regras-granada-e-bomba-relogio", titulo: "REGRAS GRANADA E BOMBA-RELÓGIO", icone: "💣", descricao: "A utilização da Granada e da Bomba-Relógio (C4) é permitida exclusivamente em invasões de favela e ações de rua." },
  { slug: "dominas-in-game", titulo: "DOMINAS IN-GAME", icone: "🟡" },
  { slug: "acoes-fechadas", titulo: "AÇÕES FECHADAS", icone: "🔫" },
  { slug: "perimetro-de-acao-fechada", titulo: "PERÍMETRO DE AÇÃO FECHADA", icone: "⚠️", pai: "acoes-fechadas" },
  { slug: "sequestro", titulo: "SEQUESTRO", icone: "☠️" },
  { slug: "resgate-de-prisioneiros", titulo: "RESGATE DE PRISIONEIROS", icone: "👾" },
  { slug: "juridico-oab", titulo: "JURÍDICO / OAB", icone: "👔", grupo: "TOPICO 4" },
  { slug: "helicoptero", titulo: "HELICÓPTERO", icone: "🚁", grupo: "TOPICO 4" },
  { slug: "donate", titulo: "DONATE", icone: "🛒", grupo: "TOPICO 4" },
]
