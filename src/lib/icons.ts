/** Ícones de linha (traço) usados no menu, avisos e botões — copiados do site original. */
export const ICONS: Record<string, string> = {
  car: '<path d="M5 11l1.6-4.2A2 2 0 0 1 8.5 5.5h7a2 2 0 0 1 1.9 1.3L19 11"/><path d="M3 17v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4z"/><path d="M6 17v2M18 17v2"/><circle cx="7.5" cy="14" r=".6"/><circle cx="16.5" cy="14" r=".6"/>',
  carcrash: '<path d="M5 13l1.6-4.2A2 2 0 0 1 8.5 7.5h7a2 2 0 0 1 1.9 1.3L19 13"/><path d="M3 19v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4z"/><path d="M12 2v2.5M7.5 3l1 1.8M16.5 3l-1 1.8"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
  chevron: '<circle cx="12" cy="12" r="9.5"/><path d="m10.5 8 4 4-4 4"/>',
  coffin: '<path d="M9 2h6l3.5 6.5L15 22H9L5.5 8.5z"/><path d="M12 7.5v6M9.8 9.8h4.4"/>',
  hand: '<path d="M18 11V6a2 2 0 0 0-4 0v5"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.4l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15"/>',
  face: '<circle cx="12" cy="12" r="9.5"/><path d="m7.5 9 2.5 1.3M16.5 9 14 10.3M8.5 16.5c1.8-1.6 5.2-1.6 7 0"/>',
  alert: '<circle cx="12" cy="12" r="9.5"/><path d="M12 7.5v5.5M12 16.5h.01"/>',
  globe: '<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c2.6 2.6 3.9 5.8 3.9 9.5s-1.3 6.9-3.9 9.5c-2.6-2.6-3.9-5.8-3.9-9.5S9.4 5.1 12 2.5z"/>',
  chev: '<path d="m9 6 6 6-6 6"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  left: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  right: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  info: '<circle cx="12" cy="12" r="9.5"/><path d="M12 11v5.5M12 7.5h.01"/>',
  warning: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4.5M12 17h.01"/>',
  danger: '<path d="M7.9 2h8.2L22 7.9v8.2L16.1 22H7.9L2 16.1V7.9z"/><path d="M12 7.5v5.5M12 16.5h.01"/>',
  success: '<circle cx="12" cy="12" r="9.5"/><path d="m7.5 12.5 3 3 6-6.5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h10"/>',
}

/** SVG em texto (usado dentro do HTML gerado pelo markdown). */
export const svgString = (name: string, cls = 'ic') =>
  `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg>`

/** Ícone de cada seção do menu (as que não estão aqui ficam sem ícone). */
export const GRUPO_ICONES: Record<string, string> = { 'INICIO DE TODO REGRAMENTO DO SERVIDOR': 'globe' }

/** Códigos de emoji aceitos no texto (ex.: :clipboard:). */
export const SHORTCODES: Record<string, string> = {
  clipboard: '📋', no_entry_sign: '🚫', no_entry: '⛔', warning: '⚠️', x: '❌', white_check_mark: '✅',
  heavy_check_mark: '✔️', pushpin: '📌', rotating_light: '🚨', fire: '🔥', red_circle: '🔴', yellow_circle: '🟡',
  green_circle: '🟢', bulb: '💡', loudspeaker: '📢', mega: '📣', exclamation: '❗', question: '❓', skull: '💀',
  gun: '🔫', bomb: '💣', police_car: '🚓', ambulance: '🚑', helicopter: '🚁', clock: '🕒', hourglass: '⌛',
  trophy: '🏆', crown: '👑', star: '⭐', point_right: '👉', arrow_right: '➡️', lock: '🔒', moneybag: '💰',
}
