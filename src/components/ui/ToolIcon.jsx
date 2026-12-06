import {
  siBootstrap,
  siCss,
  siCypress,
  siDocker,
  siDotnet,
  siDrizzle,
  siExpress,
  siFigma,
  siFirebase,
  siGit,
  siGithub,
  siGithubactions,
  siGnubash,
  siGraphql,
  siHtml5,
  siJavascript,
  siJest,
  siJira,
  siLaravel,
  siLinux,
  siMongodb,
  siMui,
  siNetlify,
  siNextdotjs,
  siNodedotjs,
  siNotion,
  siPhp,
  siPostgresql,
  siPostman,
  siPrisma,
  siPython,
  siReact,
  siSocketdotio,
  siSqlite,
  siStyledcomponents,
  siTailwindcss,
  siTypescript,
  siVite,
} from 'simple-icons'
import ApiOutlined from '@mui/icons-material/ApiOutlined'
import AccountTreeOutlined from '@mui/icons-material/AccountTreeOutlined'
import BuildOutlined from '@mui/icons-material/BuildOutlined'
import CableOutlined from '@mui/icons-material/CableOutlined'
import CleaningServicesOutlined from '@mui/icons-material/CleaningServicesOutlined'
import CloudOutlined from '@mui/icons-material/CloudOutlined'
import DnsOutlined from '@mui/icons-material/DnsOutlined'
import RouterOutlined from '@mui/icons-material/RouterOutlined'
import ViewKanbanOutlined from '@mui/icons-material/ViewKanbanOutlined'

const BRANDS = {
  bootstrap: siBootstrap,
  css: siCss,
  cypress: siCypress,
  docker: siDocker,
  dotnet: siDotnet,
  drizzle: siDrizzle,
  express: siExpress,
  figma: siFigma,
  firebase: siFirebase,
  git: siGit,
  github: siGithub,
  githubactions: siGithubactions,
  gnubash: siGnubash,
  graphql: siGraphql,
  html5: siHtml5,
  javascript: siJavascript,
  jest: siJest,
  jira: siJira,
  laravel: siLaravel,
  linux: siLinux,
  mongodb: siMongodb,
  mui: siMui,
  netlify: siNetlify,
  nextjs: siNextdotjs,
  nodejs: siNodedotjs,
  notion: siNotion,
  php: siPhp,
  postgresql: siPostgresql,
  postman: siPostman,
  prisma: siPrisma,
  python: siPython,
  react: siReact,
  socketio: siSocketdotio,
  sqlite: siSqlite,
  styledcomponents: siStyledcomponents,
  tailwind: siTailwindcss,
  typescript: siTypescript,
  vite: siVite,
}

// Sem logo de marca disponível: glifo genérico + cor própria
const GLYPHS = {
  api: { Icon: ApiOutlined, color: '#7ee0ff' },
  cloud: { Icon: CloudOutlined, color: '#8ab4ff' },
  agile: { Icon: ViewKanbanOutlined, color: '#c9a8ff' },
  clean: { Icon: CleaningServicesOutlined, color: '#7ef0c4' },
  patterns: { Icon: AccountTreeOutlined, color: '#ffb36b' },
  router: { Icon: RouterOutlined, color: '#7ee0ff' },
  cable: { Icon: CableOutlined, color: '#ff8de6' },
  dns: { Icon: DnsOutlined, color: '#c9a8ff' },
  build: { Icon: BuildOutlined, color: '#ffd36b' },
}

// logos quase pretos somem no fundo escuro: clareia
function legible(hex) {
  const n = parseInt(hex, 16)
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255]
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
  return lum < 0.28 ? '#e4e0ff' : `#${hex}`
}

function toolColor(icon) {
  if (BRANDS[icon]) return legible(BRANDS[icon].hex)
  return GLYPHS[icon]?.color ?? '#c9a8ff'
}

/** Chip com ícone: a cor da marca vira o brilho do hover (ver .tool em Skills.css). */
export function ToolChip({ name, icon }) {
  return (
    <li className="tool" style={{ '--brand': toolColor(icon) }}>
      <ToolIcon icon={icon} size={18} />
      {name}
    </li>
  )
}

export default function ToolIcon({ icon, size = 18 }) {
  const brand = BRANDS[icon]
  if (brand) {
    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill={legible(brand.hex)}
        aria-hidden="true"
        focusable="false"
      >
        <path d={brand.path} />
      </svg>
    )
  }
  const glyph = GLYPHS[icon]
  if (!glyph) return null
  const { Icon, color } = glyph
  return <Icon sx={{ fontSize: size, color }} aria-hidden="true" />
}
