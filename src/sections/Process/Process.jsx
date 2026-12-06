import { useRef } from 'react'
import { Container } from '@mui/material'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { steps } from '../../config/site'
import './Process.css'

const Process = () => {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  // a linha acompanha a rolagem: avança conforme a lista passa pela tela
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })

  return (
    <section id="processo" className="section process">
      <div className="layer">
        <Container>
          <header className="section-head">
            <h2 className="section-head__title">Do contato ao deploy, em quatro passos</h2>
            <p className="section-head__text">
              Um processo simples e previsível, para você saber em que etapa o projeto está e quanto falta para
              ele ir ao ar.
            </p>
          </header>

          <div className="process__track" ref={ref}>
            <span className="process__rail" aria-hidden="true">
              <motion.span className="process__fill" style={{ '--p': reduce ? 1 : progress }} />
            </span>
            <ol className="process__list">
              {steps.map((s, i) => (
                <li key={s.title} className="step">
                  <span className="step__num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3 className="step__title">{s.title}</h3>
                  <p className="step__text">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </div>
    </section>
  )
}

export default Process
