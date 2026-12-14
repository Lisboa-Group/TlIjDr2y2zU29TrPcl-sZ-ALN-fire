import { useEffect, useState } from 'react'
import logo from '@/assets/logo-fire.svg'
import { CONFIG, links } from '@/config/site'

export function Topbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false)
    document.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('scroll', onScroll); document.removeEventListener('keydown', onKey) }
  }, [])

  const fechar = () => setMenu(false)

  return (
    <header className={`topbar${scrolled ? ' scrolled' : ''}${menu ? ' menu-open' : ''}`} id="topbar">
      <div className="topbar-in">
        <a href="#/inicio" className="brand brand-regras" aria-label="Regras FIRE PVP - início">
          <img src={logo} alt="FIRE PVP" width={132} height={32} />
          <span className="brand-tag">Regras</span>
        </a>
        <nav className={`nav${menu ? ' open' : ''}`} id="nav" aria-label="Navegação principal">
          <a href="#/inicio" className="active" onClick={fechar}>Regras</a>
          <a href={links.site()} onClick={fechar}>Site oficial</a>
          <a href={links.site('#modos')} onClick={fechar}>Modos</a>
          <a href={CONFIG.loja} target="_blank" rel="noopener" onClick={fechar}>Loja VIP</a>
          <a href={CONFIG.discord} target="_blank" rel="noopener" onClick={fechar}>Discord</a>
          <a href={links.connect} className="nav-connect-mobile" onClick={fechar}>Conectar</a>
        </nav>
        <a href={links.connect} className="btn btn-fire btn-sm topbar-cta"><span>Conectar</span></a>
        <button
          className="burger"
          aria-label={menu ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menu}
          aria-controls="nav"
          onClick={() => setMenu((m) => !m)}
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  )
}
