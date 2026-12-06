import { navLinks, site } from '../../config/site'
import './Footer.css'

const Footer = () => (
  <footer className="footer">
    <div className="layer footer__inner">
      <div className="footer__brand">
        <img src="/imagens/brasao.png" alt="" width="44" height="44" loading="lazy" />
        <div>
          <strong>{site.brand.name}</strong>
          <span>{site.brand.descriptor}</span>
        </div>
      </div>

      <nav className="footer__nav" aria-label="Rodapé">
        {navLinks.map((l) => (
          <a key={l.id} href={`#${l.id}`}>
            {l.label}
          </a>
        ))}
      </nav>

      <p className="footer__legal">
        © {new Date().getFullYear()} {site.brand.name}. {site.contact.city}, atendimento remoto para todo o Brasil.
      </p>
    </div>
  </footer>
)

export default Footer
