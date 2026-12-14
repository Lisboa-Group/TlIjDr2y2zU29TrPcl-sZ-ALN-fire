import fireUrl from '@/assets/brand/booster-fire.webp'
import heatUrl from '@/assets/brand/booster-heat.webp'
import { site } from '@/data/site'

/*
 * Botão do Discord no mesmo formato do botão BOOSTER do lobby
 * (LisboaGroup-Cidade-PvP/resources/[SCRIPTS]/lobby, componente do header):
 * mesma forma recortada, mesmas texturas (header-fire / header-heat),
 * mesmo contorno e as mesmas animações (play-breath, play-light--heat,
 * play-light--edge, play-side). Coordenadas copiadas do SVG original.
 */
const VIEW = '1686 12 106 40'
const PLATE_VIEW = '1678 4 122 56'
const SHAPE =
  'M1692.01 52H1742.08L1760.13 50.9286L1772.15 52H1786.59H1792V47.3571L1783.25 37L1792 32.6327V12H1785.74L1783.25 15.2092L1775.68 12H1745.09L1733.67 14.1429L1727.35 12H1686V44.8571L1692.01 52Z'
const EDGE =
  'M1742.07 51.5L1760.1 50.4297L1760.13 50.4277L1760.17 50.4307L1772.18 51.5H1791.5V47.54L1782.87 37.3223L1782.46 36.8369L1783.03 36.5527L1791.5 32.3242V12.5H1785.99L1783.65 15.5156L1783.41 15.8193L1783.06 15.6699L1775.58 12.5H1745.14L1733.76 14.6348L1733.63 14.6582L1733.5 14.6162L1727.27 12.5H1686.5V44.6748L1692.25 51.5H1742.07Z'

/** Camada de calor recortada na forma do botão (usada no pulso e na faixa de luz). */
function Heat({ className }: { className?: string }) {
  return (
    <svg viewBox={PLATE_VIEW} className={className} aria-hidden>
      <image href={heatUrl} x="1686" y="12" width="106" height="40" preserveAspectRatio="none" clipPath="url(#discord-btn-shape)" />
    </svg>
  )
}

/** Borda luminosa (laranja desfocado + linha clara). */
function Edge({ className }: { className?: string }) {
  return (
    <svg viewBox={PLATE_VIEW} className={className} fill="none" strokeLinejoin="round" aria-hidden>
      <path d={EDGE} stroke="#FF6A1A" strokeWidth="5" className="blur-[0.125rem]" />
      <path d={EDGE} stroke="#FFF6EC" strokeWidth="1.5" />
    </svg>
  )
}

export function DiscordButton() {
  return (
    <a
      href={site.discordUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Discord do FIRE (abre em nova aba)"
      className="relative block h-10 w-[6.625rem] shrink-0 transition-[filter,transform] duration-150 hover:brightness-110 active:scale-95"
    >
      <svg viewBox={VIEW} width="106" height="40" className="h-full w-full overflow-visible" aria-hidden>
        <clipPath id="discord-btn-shape">
          <path d={SHAPE} />
        </clipPath>
        <image href={fireUrl} x="1686" y="12" width="106" height="40" preserveAspectRatio="none" clipPath="url(#discord-btn-shape)" />
        <path d={EDGE} fill="none" stroke="#FFB24D" strokeOpacity="0.8" />
      </svg>

      <span aria-hidden className="play-plate booster-plate">
        <Heat className="play-breath" />
        <span className="play-light play-light--heat"><Heat /></span>
        <span className="play-light play-light--edge"><Edge /></span>
        <Edge className="play-side play-side--left" />
        <Edge className="play-side play-side--right" />
      </span>

      {/* Texto: mesma fonte do BOOSTER (Anybody 800, largura 65) */}
      <span className="pointer-events-none absolute inset-0 flex items-center justify-center pb-px font-display text-[1.125rem] font-extrabold uppercase leading-none tracking-[0.01em] text-ink-1 [font-stretch:65%]">
        Discord
      </span>
    </a>
  )
}
