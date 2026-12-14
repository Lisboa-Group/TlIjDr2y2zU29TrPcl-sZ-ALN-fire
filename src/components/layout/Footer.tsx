import logo from '@/assets/logo-fire.svg'
import { CONFIG, links } from '@/config/site'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img src={logo} alt="FIRE PVP" width={150} height={36} />
          <p>Servidor brasileiro 100% PvP no FiveM. Redzone, X1 ranqueado, arenas e torneios. O combate não tem limites.</p>
        </div>
        <div>
          <h4>Navegação</h4>
          <a href={links.site()}>Site oficial</a>
          <a href={links.site('#modos')}>Modos de jogo</a>
          <a href={links.site('#como-jogar')}>Como jogar</a>
          <a href={links.site('#sobre')}>Sobre nós</a>
          <a href="#/inicio">Regras</a>
        </div>
        <div>
          <h4>Links</h4>
          <a href={CONFIG.discord} target="_blank" rel="noopener">Discord</a>
          <a href={CONFIG.loja} target="_blank" rel="noopener">Loja VIP</a>
          <a href={CONFIG.discord} target="_blank" rel="noopener">Seja staff</a>
          <a href={links.email}>{CONFIG.email}</a>
        </div>
      </div>
      <div className="container footer-legal">
        <p>© {new Date().getFullYear()} <b>FIRE PVP</b>. Todos os direitos reservados.</p>
        <p className="disclaimer">
          Not affiliated with, maintained, authorized, endorsed or sponsored by Rockstar Games, Inc. or Take-Two Interactive Software, Inc.
          Grand Theft Auto V e Grand Theft Auto Online são marcas registradas da Take-Two Interactive Software, Inc. Este é um projeto de
          comunidade sem associação com as marcas citadas.
        </p>
      </div>
    </footer>
  )
}
