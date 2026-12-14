/**
 * FIRE PVP — configuração (mesmos campos do CONFIG de js/main.js do site original).
 * Troque os valores pelos dados reais do servidor; botões, links e IP do site saem daqui.
 */
export const CONFIG = {
  /** Site principal do FIRE PVP (links "Site oficial", "Modos"…). */
  site: 'https://firepvp.com',
  /** Endereço usado no "connect" do F8 (ex.: 'cfx.re/join/abc123' ou '123.45.67.89:30120'). */
  ip: 'jogar.firepvp.com',
  /** Convite do Discord (o mesmo do server.cfg do FIRE PVP). */
  discord: 'https://discord.gg/firepvp',
  /** Loja VIP (Tebex etc.). */
  loja: '#',
  email: 'contato@firepvp.com',
} as const

export const links = {
  connect: `fivem://connect/${CONFIG.ip}`,
  /** "#modos" vira https://firepvp.com/#modos */
  site: (ancora = '') => `${CONFIG.site.replace(/\/+$/, '')}/${ancora}`,
  email: `mailto:${CONFIG.email}`,
}
