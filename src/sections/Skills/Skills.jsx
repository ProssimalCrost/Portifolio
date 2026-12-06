import { Container } from '@mui/material'
import { ParallaxLayer, ParallaxScene } from '../../components/Parallax/Parallax'
import { ToolChip } from '../../components/ui/ToolIcon'
import { spotlight } from '../../components/ui/spotlight'
import { infraGroup, skillGroups } from '../../config/site'
import './Skills.css'

const Skills = () => (
  <ParallaxScene as="section" id="stack" className="section skills" centered mouse={false}>
    {/* ---------- Fundo: escurecido e mais lento, para o primeiro plano se destacar ---------- */}
    <div className="section__bg skills__bg" aria-hidden="true">
      <ParallaxLayer absolute scroll={-120} className="skills__monitor" style={{ zIndex: 0 }} />
      <div className="skills__shade" />
    </div>

    <div className="layer">
      <Container>
        <ParallaxLayer scroll={50}>
          <header className="section-head">
            <h2 className="section-head__title">A stack por trás de cada projeto</h2>
            <p className="section-head__text">
              Ferramentas usadas no dia a dia, do navegador ao servidor. A tecnologia é escolhida pelo problema que
              precisa ser resolvido, não pela moda.
            </p>
          </header>
        </ParallaxLayer>

        <div className="skills__grid">
          {skillGroups.map((g) => (
            <ParallaxLayer key={g.id} scroll={g.depth} className={`skills__cell skills__cell--${g.span}`}>
              <section className="panel skill-panel" onPointerMove={spotlight} aria-labelledby={`sk-${g.id}`}>
                <h3 id={`sk-${g.id}`} className="skill-panel__title">
                  {g.title}
                </h3>
                <p className="skill-panel__hint">{g.hint}</p>
                <ul className="skill-panel__tools">
                  {g.tools.map((t) => (
                    <ToolChip key={t.name} {...t} />
                  ))}
                </ul>
              </section>
            </ParallaxLayer>
          ))}

          <ParallaxLayer scroll={14} className="skills__cell skills__cell--12">
            <section className="panel skill-panel skill-panel--infra" onPointerMove={spotlight} aria-labelledby="sk-infra">
              <div className="skill-panel__intro">
                <h3 id="sk-infra" className="skill-panel__title">
                  {infraGroup.title}
                </h3>
                <p className="skill-panel__hint">{infraGroup.hint}</p>
                <p className="skill-panel__result">{infraGroup.result}</p>
              </div>
              <ul className="skill-panel__tools skill-panel__tools--stack">
                {infraGroup.tools.map((t) => (
                  <ToolChip key={t.name} {...t} />
                ))}
              </ul>
            </section>
          </ParallaxLayer>
        </div>
      </Container>
    </div>
  </ParallaxScene>
)

export default Skills
