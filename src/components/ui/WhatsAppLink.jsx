import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import { trackEvent, whatsappUrl } from '../../lib/analytics'

/** Botão/link que abre o WhatsApp com mensagem pronta e registra o clique para os anúncios. */
export default function WhatsAppLink({ location, className = 'btn btn--primary', children, message, icon = true }) {
  return (
    <a
      className={className}
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent('whatsapp_click', { location })}
    >
      {icon && <WhatsAppIcon fontSize="small" aria-hidden="true" />}
      {children}
    </a>
  )
}
