import { useEffect, useRef } from 'react'

/**
 * Malha de pontos que reage ao mouse.
 *
 * Camadas da página (index.css):
 *   0  fundos de cada seção (.section__bg)
 *   1  ESTE canvas (fixo, ocupa a tela toda)
 *   2  conteúdo em primeiro plano (.layer, ParallaxLayer)
 *
 * Por isso o efeito aparece por cima dos fundos e por trás de textos, cards e botões.
 *
 * Em telas sem mouse (celular), um cursor virtual percorre a tela devagar quando
 * ninguém está tocando, para o efeito continuar visível.
 */
export default function PlexusCanvas() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches

    let w = 0
    let h = 0
    let cols = 0
    let points = []
    let raf = 0
    let radius = 230
    const ptr = { tx: -999, ty: -999, x: -999, y: -999, lastMove: -1e9 }

    function build() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const cell = w < 700 ? 92 : 82
      radius = finePointer ? 240 : 190
      cols = Math.ceil(w / cell) + 2
      const rows = Math.ceil(h / cell) + 2
      points = []
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          points.push({
            ox: (c - 0.5) * cell + (Math.random() - 0.5) * cell * 0.8,
            oy: (r - 0.5) * cell + (Math.random() - 0.5) * cell * 0.8,
            amp: 6 + Math.random() * 14,
            sp: 0.00025 + Math.random() * 0.0004,
            ph: Math.random() * Math.PI * 2,
            size: 1 + Math.random() * 1.3,
            x: 0,
            y: 0,
            k: 0,
          })
        }
      }
      ptr.x = ptr.tx = w * 0.7
      ptr.y = ptr.ty = h * 0.4
    }

    function frame(now) {
      raf = requestAnimationFrame(frame)
      if (document.hidden) return

      // cursor virtual quando ninguém mexe o mouse/dedo
      if (now - ptr.lastMove > 2600) {
        ptr.tx = w * (0.5 + 0.32 * Math.sin(now * 0.00035))
        ptr.ty = h * (0.46 + 0.24 * Math.sin(now * 0.00052 + 1.3))
      }
      ptr.x += (ptr.tx - ptr.x) * 0.1
      ptr.y += (ptr.ty - ptr.y) * 0.1

      draw(now)
    }

    function draw(now) {
      ctx.clearRect(0, 0, w, h)

      // brilho que acompanha o cursor
      const gr = radius * 1.7
      const g = ctx.createRadialGradient(ptr.x, ptr.y, 0, ptr.x, ptr.y, gr)
      g.addColorStop(0, 'rgba(111,8,239,0.20)')
      g.addColorStop(0.45, 'rgba(0,225,255,0.05)')
      g.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = g
      ctx.fillRect(ptr.x - gr, ptr.y - gr, gr * 2, gr * 2)

      const r2 = radius * radius
      for (let i = 0; i < points.length; i++) {
        const p = points[i]
        p.x = p.ox + Math.cos(now * p.sp + p.ph) * p.amp
        p.y = p.oy + Math.sin(now * p.sp * 1.3 + p.ph) * p.amp
        const dx = p.x - ptr.x
        const dy = p.y - ptr.y
        const d2 = dx * dx + dy * dy
        p.k = d2 < r2 ? Math.pow(1 - Math.sqrt(d2) / radius, 1.5) : 0
      }

      // malha base, quase invisível, sempre presente
      ctx.beginPath()
      for (let i = 0; i < points.length; i++) {
        const p = points[i]
        for (const n of neighbours(i)) {
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(n.x, n.y)
        }
      }
      ctx.strokeStyle = 'rgba(150,130,255,0.045)'
      ctx.lineWidth = 1
      ctx.stroke()

      // linhas e pontos ativos perto do cursor
      for (let i = 0; i < points.length; i++) {
        const p = points[i]
        for (const n of neighbours(i)) {
          const k = (p.k + n.k) * 0.5
          if (k < 0.02) continue
          ctx.beginPath()
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(n.x, n.y)
          ctx.strokeStyle = `rgba(${mix(150, 0, k)},${mix(110, 225, k)},255,${(k * 0.58).toFixed(3)})`
          ctx.stroke()
        }
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size + p.k * 1.6, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${mix(170, 150, p.k)},${mix(150, 240, p.k)},255,${(0.12 + p.k * 0.85).toFixed(3)})`
        ctx.fill()
      }
    }

    // vizinhos "para frente" na grade: direita, baixo, diagonais (sem linhas duplicadas)
    function neighbours(i) {
      const out = []
      const c = i % cols
      const right = c < cols - 1 ? points[i + 1] : null
      const down = points[i + cols]
      const downR = c < cols - 1 ? points[i + cols + 1] : null
      const downL = c > 0 ? points[i + cols - 1] : null
      if (right) out.push(right)
      if (down) out.push(down)
      if (downR && (i + c) % 2 === 0) out.push(downR)
      if (downL && (i + c) % 2 === 1) out.push(downL)
      return out
    }

    function mix(a, b, t) {
      return Math.round(a + (b - a) * t)
    }

    function onMove(e) {
      ptr.tx = e.clientX
      ptr.ty = e.clientY
      ptr.lastMove = performance.now()
    }

    let resizeTimer = 0
    function onResize() {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        build()
        if (reduceMotion) draw(0)
      }, 150)
    }

    build()
    window.addEventListener('resize', onResize)

    if (reduceMotion) {
      draw(0) // quadro estático
    } else {
      window.addEventListener('pointermove', onMove, { passive: true })
      raf = requestAnimationFrame(frame)
    }

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(resizeTimer)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return <canvas ref={ref} className="plexus" aria-hidden="true" />
}
