import { useEffect } from 'react'
import { Container } from '@mui/material'
import CheckRounded from '@mui/icons-material/CheckRounded'
import { ParallaxLayer, ParallaxScene } from '../../components/Parallax/Parallax'
import ToolIcon from '../../components/ui/ToolIcon'
import WhatsAppLink from '../../components/ui/WhatsAppLink'
import { heroProof, site } from '../../config/site'
import './Hero.css'

// Chips flutuantes: quanto maior `scroll`/`mouse`, mais "perto" a camada parece estar.
const chips = [
  { key: 'react', name: 'React', icon: 'react', mouse: 36, scroll: 190 },
  { key: 'docker', name: 'Docker', icon: 'docker', mouse: 22, scroll: 120 },
  { key: 'node', name: 'Node.js', icon: 'nodejs', mouse: 48, scroll: 250 },
  { key: 'ts', name: 'TypeScript', icon: 'typescript', mouse: 30, scroll: 150 },
  { key: 'pg', name: 'PostgreSQL', icon: 'postgresql', mouse: 56, scroll: 290 },
]

const Hero = () => {
  // pausa as animações contínuas (chão e ponto verde) quando o hero não está na tela
  useEffect(() => {
    const el = document.getElementById('inicio')
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      el.dataset.offscreen = String(!e.isIntersecting)
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <ParallaxScene as="section" id="inicio" className="section hero">
      {/* ---------- Fundo (camada 0): mais lento que a página ---------- */}
      <div className="section__bg hero__bg" aria-hidden="true">
        <ParallaxLayer absolute scroll={-90} mouse={-14} className="hero__aura" style={{ zIndex: 0 }} />
        <ParallaxLayer absolute scroll={-40} mouse={-26} className="hero__stars" style={{ zIndex: 1 }} />

        <div className="hero__floor">
          <div className="hero__horizon" />
          <div className="hero__scene3d">
            <div className="hero__plane">
              <div className="hero__lines" />
            </div>
          </div>
        </div>
        <div className="hero__fade" />
      </div>

      {/* ---------- Primeiro plano (camada 2) ---------- */}
      <div className="layer hero__inner">
        <Container>
          <ParallaxLayer fade={[0.38, 0.88]} scaleTo={0.96} className="hero__stage">
            <div className="hero__layout">
              <div className="hero__text">
                <ParallaxLayer scroll={130}>
                  <h1 className="hero__title rise" style={{ '--i': 0 }}>
                    Sistemas, sites e automações sob medida para a sua empresa.
                  </h1>
                </ParallaxLayer>

                <ParallaxLayer scroll={90}>
                  <p className="hero__lead rise" style={{ '--i': 1 }}>
                    Engenharia de software de ponta a ponta: levantamento, desenvolvimento, publicação e suporte. Você
                    fala direto com quem escreve o código.
                  </p>
                </ParallaxLayer>

                <ParallaxLayer scroll={50}>
                  <div className="hero__cta rise" style={{ '--i': 2 }}>
                    <WhatsAppLink location="hero">Pedir orçamento no WhatsApp</WhatsAppLink>
                    <a className="btn btn--ghost" href="#servicos">
                      Ver serviços
                    </a>
                  </div>
                </ParallaxLayer>

                <ParallaxLayer scroll={20}>
                  <ul className="hero__proof rise" style={{ '--i': 3 }}>
                    {heroProof.map((item) => (
                      <li key={item}>
                        <CheckRounded className="hero__check" fontSize="small" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </ParallaxLayer>
              </div>

              <div className="hero__visual rise" style={{ '--i': 2 }}>
                <ParallaxLayer absolute scroll={-40} mouse={-20} className="hero__halo" />

                <ParallaxLayer scroll={-20} mouse={14} rotate={7} className="hero__portrait-wrap">
                  <figure className="portrait">
                    <img
                      src="/imagens/avatar-960.webp"
                      srcSet="/imagens/avatar-560.webp 560w, /imagens/avatar-960.webp 960w"
                      sizes="(max-width: 900px) 80vw, 480px"
                      width="960"
                      height="960"
                      alt={`Retrato ilustrado de ${site.brand.name}`}
                      fetchPriority="high"
                      decoding="async"
                    />
                    <figcaption className="portrait__caption">
                      <strong>{site.brand.name}</strong>
                      <span>Engenheiro de Software Full Stack</span>
                    </figcaption>
                  </figure>
                </ParallaxLayer>

                {chips.map((c) => (
                  <ParallaxLayer
                    key={c.key}
                    absolute
                    mouse={c.mouse}
                    scroll={c.scroll}
                    className={`hero__chip hero__chip--${c.key}`}
                    aria-hidden="true"
                  >
                    <ToolIcon icon={c.icon} size={18} />
                    {c.name}
                  </ParallaxLayer>
                ))}

                <ParallaxLayer absolute mouse={24} scroll={-35} className="hero__status">
                  <span className="hero__dot" aria-hidden="true" />
                  Disponível para novos projetos
                </ParallaxLayer>
              </div>
            </div>
          </ParallaxLayer>
        </Container>
      </div>
    </ParallaxScene>
  )
}

export default Hero
