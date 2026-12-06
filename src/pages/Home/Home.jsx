import PlexusCanvas from '../../components/Backdrop/PlexusCanvas'
import NavBar from '../../components/NavBar/NavBar'
import FloatingWhatsApp from '../../components/FloatingWhatsApp/FloatingWhatsApp'
import Hero from '../../sections/Hero/Hero'
import Skills from '../../sections/Skills/Skills'
import Services from '../../sections/Services/Services'
import Projects from '../../sections/Projects/Projects'
import Process from '../../sections/Process/Process'
import Contact from '../../sections/Contact/Contact'
import Footer from '../../sections/Footer/Footer'

const Home = () => (
  <>
    <a className="skip-link" href="#conteudo">
      Ir para o conteúdo
    </a>
    <PlexusCanvas />
    <NavBar />
    <main id="conteudo">
      <Hero />
      <Skills />
      <Services />
      <Projects />
      <Process />
      <Contact />
    </main>
    <Footer />
    <FloatingWhatsApp />
  </>
)

export default Home
