/**
 * Faz um brilho seguir o mouse dentro de um painel.
 * Uso: <div className="panel" onPointerMove={spotlight}> (o CSS lê --mx e --my)
 *
 * Agrupa as atualizações em um por frame: o mouse dispara dezenas de eventos
 * por frame e cada setProperty força recálculo de estilo.
 */
const pending = new WeakMap()

export function spotlight(e) {
  const el = e.currentTarget
  const { clientX, clientY } = e
  if (pending.has(el)) {
    pending.get(el).x = clientX
    pending.get(el).y = clientY
    return
  }
  const pos = { x: clientX, y: clientY }
  pending.set(el, pos)
  requestAnimationFrame(() => {
    pending.delete(el)
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${pos.x - r.left}px`)
    el.style.setProperty('--my', `${pos.y - r.top}px`)
  })
}
