/**
 * Faz um brilho seguir o mouse dentro de um painel.
 * Uso: <div className="panel" onPointerMove={spotlight}> (o CSS lê --mx e --my)
 */
export function spotlight(e) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${e.clientX - r.left}px`)
  el.style.setProperty('--my', `${e.clientY - r.top}px`)
}
