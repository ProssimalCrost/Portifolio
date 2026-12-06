import { useEffect, useState } from 'react'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import { trackEvent, whatsappUrl } from '../../lib/analytics'
import './FloatingWhatsApp.css'

/** Atalho fixo para o WhatsApp: aparece depois que a pessoa passou do hero. */
export default function FloatingWhatsApp() {
  const [scrolled, setScrolled] = useState(false)
  const [inContact, setInContact] = useState(false)
  const visible = scrolled && !inContact

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // na seção de contato o formulário já está na tela: o botão sai para não cobrir os campos
  useEffect(() => {
    const target = document.getElementById('contato')
    if (!target) return
    const io = new IntersectionObserver(([e]) => setInContact(e.isIntersecting), { threshold: 0.15 })
    io.observe(target)
    return () => io.disconnect()
  }, [])

  return (
    <a
      className={`fab ${visible ? 'is-visible' : ''}`}
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      tabIndex={visible ? 0 : -1}
      onClick={() => trackEvent('whatsapp_click', { location: 'floating' })}
    >
      <WhatsAppIcon />
    </a>
  )
}
