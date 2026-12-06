import { Container } from '@mui/material'
import GitHubIcon from '@mui/icons-material/GitHub'
import ArrowOutwardRounded from '@mui/icons-material/ArrowOutwardRounded'
import { spotlight } from '../../components/ui/spotlight'
import { projects, site } from '../../config/site'
import { trackEvent } from '../../lib/analytics'
import './Projects.css'

const Projects = () => (
  <section id="projetos" className="section projects">
    <div className="layer">
      <Container>
        <header className="section-head">
          <h2 className="section-head__title">Projetos desenvolvidos</h2>
          <p className="section-head__text">
            Uma amostra do que já saiu do papel, de sistemas com banco de dados e tempo real a aplicativos e sites
            institucionais, com a stack usada em cada um.
          </p>
        </header>

        <ul className="projects__grid">
          {projects.map((p) => (
            <li key={p.id} className="project panel" onPointerMove={spotlight}>
              <div className="project__cover" style={{ '--h1': p.hue[0], '--h2': p.hue[1] }} aria-hidden="true">
                <div className="project__window">
                  <span className="project__dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="project__bar project__bar--a" />
                  <span className="project__bar project__bar--b" />
                  <span className="project__bar project__bar--c" />
                </div>
              </div>
              <div className="project__body">
                <p className="project__kind">{p.kind}</p>
                <h3 className="project__title">{p.title}</h3>
                <p className="project__text">{p.text}</p>
                {p.stack.length > 0 && (
                  <ul className="project__stack" aria-label="Tecnologias">
                    {p.stack.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                )}
                {p.href && (
                  <a
                    className="project__link"
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('project_link_click', { project: p.id })}
                  >
                    Visitar {p.hrefLabel}
                    <ArrowOutwardRounded fontSize="small" aria-hidden="true" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>

        <div className="projects__more">
          <a
            className="btn btn--ghost"
            href={site.social.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('github_click', { location: 'projects' })}
          >
            <GitHubIcon fontSize="small" aria-hidden="true" />
            Ver o código no GitHub
          </a>
        </div>
      </Container>
    </div>
  </section>
)

export default Projects
