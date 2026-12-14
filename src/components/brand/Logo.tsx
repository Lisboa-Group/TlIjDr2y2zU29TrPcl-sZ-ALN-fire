import logoUrl from '@/assets/brand/fire-logo.png'
import { cn } from '@/utils/cn'

/**
 * Logo oficial do FIRE (versão branca com detalhes laranja),
 * extraído de LisboaGroup-Cidade-PvP/resources/[SCRIPTS]/royale/web-side/logo.png.
 */
export function Logo({ className }: { className?: string }) {
  return <img src={logoUrl} alt="FIRE" width={640} height={150} className={cn('h-7 w-auto select-none', className)} draggable={false} />
}
