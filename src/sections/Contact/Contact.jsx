import { useEffect, useState } from 'react'
import { Container } from '@mui/material'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import MailOutlineRounded from '@mui/icons-material/MailOutlineRounded'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import GitHubIcon from '@mui/icons-material/GitHub'
import PlaceOutlined from '@mui/icons-material/PlaceOutlined'
import { services, site } from '../../config/site'
import { getAttribution, trackEvent, whatsappUrl } from '../../lib/analytics'
import WhatsAppLink from '../../components/ui/WhatsAppLink'
import './Contact.css'

const Contact = () => {
  const [name, setName] = useState('')
  const [service, setService] = useState('')
  const [details, setDetails] = useState('')

  // o clique em "Pedir orçamento" de um serviço pré-seleciona o tipo de projeto
  useEffect(() => {
    const onSelect = (e) => setService(e.detail)
    window.addEventListener('select-service', onSelect)
    return () => window.removeEventListener('select-service', onSelect)
  }, [])

  const onSubmit = (e) => {
    e.preventDefault()
    const chosen = services.find((s) => s.id === service)
    const origin = getAttribution()
    const text = [
      `Olá! Meu nome é ${name.trim()}.`,
      `Tenho interesse em: ${chosen ? chosen.title.toLowerCase() : 'conversar sobre um projeto'}.`,
      '',
      details.trim(),
      origin ? `\n(origem: ${origin})` : '',
    ]
      .join('\n')
      .trim()

    trackEvent('generate_lead', { method: 'whatsapp_form', service: chosen?.id ?? 'outro' })
    window.open(whatsappUrl(text), '_blank', 'noopener,noreferrer')
  }

  const channels = [
    { Icon: WhatsAppIcon, label: 'WhatsApp', value: site.contact.phoneLabel, href: whatsappUrl() , event: 'whatsapp_click' },
    { Icon: MailOutlineRounded, label: 'E-mail', value: site.contact.email, href: `mailto:${site.contact.email}`, event: 'email_click' },
    { Icon: LinkedInIcon, label: 'LinkedIn', value: 'Theylon Siqueira', href: site.social.linkedin, event: 'linkedin_click' },
    { Icon: GitHubIcon, label: 'GitHub', value: 'ProssimalCrost', href: site.social.github, event: 'github_click' },
  ]

  return (
    <section id="contato" className="section contact">
      <div className="section__bg contact__bg" aria-hidden="true" />

      <div className="layer">
        <Container>
          <div className="contact__grid">
            <div className="contact__intro">
              <h2 className="contact__title">Vamos tirar o seu projeto do papel?</h2>
              <p className="contact__lead">
                Descreva o que você precisa em poucas linhas. A resposta chega pelo WhatsApp, com os próximos passos
                para o seu caso.
              </p>

              <ul className="contact__channels">
                {channels.map(({ Icon, label, value, href, event }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith('mailto:') ? undefined : '_blank'}
                      rel="noopener noreferrer"
                      onClick={() => trackEvent(event, { location: 'contact' })}
                    >
                      <span className="contact__icon">
                        <Icon fontSize="small" aria-hidden="true" />
                      </span>
                      <span>
                        <small>{label}</small>
                        {value}
                      </span>
                    </a>
                  </li>
                ))}
                <li className="contact__place">
                  <span className="contact__icon">
                    <PlaceOutlined fontSize="small" aria-hidden="true" />
                  </span>
                  <span>
                    <small>Localização</small>
                    {site.contact.city}, atendimento remoto para todo o Brasil
                  </span>
                </li>
              </ul>
            </div>

            <form className="panel contact__form" onSubmit={onSubmit}>
              <h3 className="contact__form-title">Conte sobre o projeto</h3>

              <label className="field">
                <span className="field__label">Seu nome</span>
                <input
                  className="field__control"
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>

              <label className="field">
                <span className="field__label">O que você precisa?</span>
                <select
                  className="field__control"
                  name="service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                >
                  <option value="">Ainda não sei, quero conversar</option>
                  {services.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span className="field__label">Descreva o projeto</span>
                <textarea
                  className="field__control"
                  name="details"
                  rows={4}
                  required
                  minLength={10}
                  placeholder="Qual problema você quer resolver? Existe prazo?"
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                />
              </label>

              <button type="submit" className="btn btn--primary btn--block">
                <WhatsAppIcon fontSize="small" aria-hidden="true" />
                Enviar pelo WhatsApp
              </button>
              <p className="contact__note">
                O WhatsApp abre com a mensagem pronta. Nada é guardado neste site. Prefere falar agora?{' '}
                <WhatsAppLink location="form_note" className="contact__link" icon={false}>
                  Chamar direto
                </WhatsAppLink>
              </p>
            </form>
          </div>
        </Container>
      </div>
    </section>
  )
}

export default Contact
