import { useEffect, useState } from 'react'
import MenuRounded from '@mui/icons-material/MenuRounded'
import CloseRounded from '@mui/icons-material/CloseRounded'
import { navLinks, site } from '../../config/site'
import WhatsAppLink from '../ui/WhatsAppLink'
import './NavBar.css'

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // destaca o link da seção que está no meio da tela
  useEffect(() => {
    const sections = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`nav ${scrolled || open ? 'nav--solid' : ''}`}>
      <div className="nav__bar">
        <a className="nav__brand" href="#inicio" onClick={() => setOpen(false)} aria-label={`${site.brand.name}, início`}>
          <img className="nav__crest" src="/imagens/brasao.png" alt="" width="36" height="36" />
          <span className="nav__brand-text">
            <span className="nav__name">{site.brand.name}</span>
            <span className="nav__descriptor">{site.brand.descriptor}</span>
          </span>
        </a>

        <nav className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Principal">
          {navLinks.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`nav__link ${active === l.id ? 'is-active' : ''}`}
              aria-current={active === l.id ? 'true' : undefined}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <WhatsAppLink location="nav" className="btn btn--primary nav__cta">
            <span className="nav__cta-long">Pedir orçamento</span>
            <span className="nav__cta-short">Orçamento</span>
          </WhatsAppLink>
          <button
            type="button"
            className="nav__toggle"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseRounded /> : <MenuRounded />}
          </button>
        </div>
      </div>
    </header>
  )
}
