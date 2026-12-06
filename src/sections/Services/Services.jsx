import { Container } from '@mui/material'
import ArrowOutwardRounded from '@mui/icons-material/ArrowOutwardRounded'
import { spotlight } from '../../components/ui/spotlight'
import { services } from '../../config/site'
import './Services.css'

const Services = () => {
  // avisa o formulário de contato qual serviço foi escolhido
  const choose = (id) => window.dispatchEvent(new CustomEvent('select-service', { detail: id }))

  return (
    <section id="servicos" className="section services">
      <div className="section__bg services__bg" aria-hidden="true" />

      <div className="layer">
        <Container>
          <header className="section-head">
            <h2 className="section-head__title">O que você pode contratar</h2>
            <p className="section-head__text">
              Do site que precisa carregar rápido ao sistema que organiza a operação inteira. Cada projeto começa
              com uma conversa e termina com uma entrega publicada e funcionando.
            </p>
          </header>

          <ul className="services__list">
            {services.map((s) => (
              <li key={s.id} className="service" onPointerMove={spotlight}>
                <h3 className="service__title">{s.title}</h3>
                <div className="service__body">
                  <p className="service__text">{s.text}</p>
                  <ul className="service__tags" aria-label="Tecnologias">
                    {s.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
                <a className="service__action" href="#contato" onClick={() => choose(s.id)}>
                  Pedir orçamento
                  <ArrowOutwardRounded fontSize="small" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  )
}

export default Services
