import { useEffect, useRef } from 'react'

/**
 * Malha de pontos que reage ao mouse.
 *
 * Camadas da página (index.css):
 *   0  fundos de cada seção (.section__bg)
 *   1  ESTE componente (fixo, ocupa a tela toda)
 *   2  conteúdo em primeiro plano (.layer, ParallaxLayer)
 *
 * Por isso o efeito aparece por cima dos fundos e por trás de textos, cards e botões.
 *
 * Desempenho: a malha de fundo (quase invisível) é desenhada UMA vez. A cada frame só
 * é redesenhada a área em volta do cursor (um canvas pequeno que acompanha o mouse via
 * transform), e o brilho é um <div> movido por transform. Nada de limpar e redesenhar
 * a tela inteira 60 vezes por segundo.
 *
 * Em telas sem mouse (celular), um cursor virtual percorre a tela devagar quando
 * ninguém está tocando, para o efeito continuar visível.
 */
export default function PlexusCanvas() {
  const baseRef = useRef(null)
  const liveRef = useRef(null)
  const glowRef = useRef(null)

  useEffect(() => {
    const root = baseRef.current?.parentElement
    const base = baseRef.current
    const live = liveRef.current
    const glow = glowRef.current
    if (!root || !base || !live || !glow) return

    const bctx = base.getContext('2d')
    const lctx = live.getContext('2d')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches

    let w = 0
    let h = 0
    let cols = 0
    let rows = 0
    let cell = 82
    let radius = 230
    let size = 0 // lado do canvas "vivo", em px CSS
    let glowSize = 0
    let n = 0
    // pontos em arrays tipados: sem alocação por frame
    let ox, oy, amp, sp, ph, dot, px, py, pk, nb
    let raf = 0
    const ptr = { tx: -999, ty: -999, x: -999, y: -999, lastMove: -1e9 }

    // linhas e pontos são agrupados em faixas de intensidade: 1 traço por faixa em vez de 1 por linha
    const BANDS = 16
    const MAX_SEG = 1200
    const segs = Array.from({ length: BANDS }, () => new Float32Array(MAX_SEG * 4))
    const segCount = new Int32Array(BANDS)
    const dots = Array.from({ length: BANDS }, () => new Float32Array(MAX_SEG * 3))
    const dotCount = new Int32Array(BANDS)
    const lineStyle = []
    const dotStyle = []
    for (let b = 0; b < BANDS; b++) {
      const k = (b + 0.5) / BANDS
      lineStyle.push(`rgba(${Math.round(150 - 150 * k)},${Math.round(110 + 115 * k)},255,${(k * 0.58).toFixed(3)})`)
      dotStyle.push(`rgba(${Math.round(170 - 20 * k)},${Math.round(150 + 90 * k)},255,${(0.12 + k * 0.85).toFixed(3)})`)
    }

    function build() {
      w = root.clientWidth
      h = root.clientHeight
      cell = w < 700 ? 92 : 82
      radius = finePointer ? 240 : 190
      cols = Math.ceil(w / cell) + 2
      rows = Math.ceil(h / cell) + 2
      n = cols * rows

      ox = new Float32Array(n)
      oy = new Float32Array(n)
      amp = new Float32Array(n)
      sp = new Float32Array(n)
      ph = new Float32Array(n)
      dot = new Float32Array(n)
      px = new Float32Array(n)
      py = new Float32Array(n)
      pk = new Float32Array(n)
      nb = new Int32Array(n * 4).fill(-1)

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c
          ox[i] = (c - 0.5) * cell + (Math.random() - 0.5) * cell * 0.8
          oy[i] = (r - 0.5) * cell + (Math.random() - 0.5) * cell * 0.8
          amp[i] = 6 + Math.random() * 14
          sp[i] = 0.00025 + Math.random() * 0.0004
          ph[i] = Math.random() * Math.PI * 2
          dot[i] = 1 + Math.random() * 1.3
          // vizinhos "para frente" na grade: direita, baixo, diagonais (sem linhas duplicadas)
          const right = c < cols - 1 ? i + 1 : -1
          const down = r < rows - 1 ? i + cols : -1
          const downR = r < rows - 1 && c < cols - 1 ? i + cols + 1 : -1
          const downL = r < rows - 1 && c > 0 ? i + cols - 1 : -1
          nb[i * 4] = right
          nb[i * 4 + 1] = down
          nb[i * 4 + 2] = (i + c) % 2 === 0 ? downR : -1
          nb[i * 4 + 3] = (i + c) % 2 === 1 ? downL : -1
        }
      }

      drawBase()

      // canvas "vivo": só a área em volta do cursor
      size = Math.ceil((radius + cell * 2) * 2)
      const ldpr = Math.min(window.devicePixelRatio || 1, 2)
      live.width = Math.round(size * ldpr)
      live.height = Math.round(size * ldpr)
      live.style.width = `${size}px`
      live.style.height = `${size}px`
      lctx.setTransform(ldpr, 0, 0, ldpr, 0, 0)

      glowSize = Math.round(radius * 1.7 * 2)
      glow.style.width = `${glowSize}px`
      glow.style.height = `${glowSize}px`

      ptr.x = ptr.tx = w * 0.7
      ptr.y = ptr.ty = h * 0.4
    }

    // malha de fundo, quase invisível: desenhada uma única vez
    function drawBase() {
      const bdpr = Math.min(window.devicePixelRatio || 1, 1.5)
      base.width = Math.round(w * bdpr)
      base.height = Math.round(h * bdpr)
      bctx.setTransform(bdpr, 0, 0, bdpr, 0, 0)
      bctx.clearRect(0, 0, w, h)

      bctx.beginPath()
      for (let i = 0; i < n; i++) {
        for (let s = 0; s < 4; s++) {
          const j = nb[i * 4 + s]
          if (j < 0) continue
          bctx.moveTo(ox[i], oy[i])
          bctx.lineTo(ox[j], oy[j])
        }
      }
      bctx.strokeStyle = 'rgba(150,130,255,0.045)'
      bctx.lineWidth = 1
      bctx.stroke()

      bctx.fillStyle = 'rgba(170,150,255,0.12)'
      for (let i = 0; i < n; i++) {
        bctx.beginPath()
        bctx.arc(ox[i], oy[i], dot[i], 0, Math.PI * 2)
        bctx.fill()
      }
    }

    function draw(now) {
      // o canvas vivo acompanha o cursor (posição inteira = pixels nítidos)
      const x0 = Math.round(ptr.x - size / 2)
      const y0 = Math.round(ptr.y - size / 2)
      live.style.transform = `translate3d(${x0}px,${y0}px,0)`
      glow.style.transform = `translate3d(${Math.round(ptr.x - glowSize / 2)}px,${Math.round(ptr.y - glowSize / 2)}px,0)`

      lctx.clearRect(0, 0, size, size)

      // só as células que podem estar perto do cursor
      const c0 = Math.max(0, Math.floor((ptr.x - radius) / cell + 0.5) - 2)
      const c1 = Math.min(cols - 1, Math.ceil((ptr.x + radius) / cell + 0.5) + 2)
      const r0 = Math.max(0, Math.floor((ptr.y - radius) / cell + 0.5) - 2)
      const r1 = Math.min(rows - 1, Math.ceil((ptr.y + radius) / cell + 0.5) + 2)
      const r2 = radius * radius

      for (let r = r0; r <= r1; r++) {
        for (let c = c0; c <= c1; c++) {
          const i = r * cols + c
          const x = ox[i] + Math.cos(now * sp[i] + ph[i]) * amp[i]
          const y = oy[i] + Math.sin(now * sp[i] * 1.3 + ph[i]) * amp[i]
          px[i] = x
          py[i] = y
          const dx = x - ptr.x
          const dy = y - ptr.y
          const d2 = dx * dx + dy * dy
          pk[i] = d2 < r2 ? Math.pow(1 - Math.sqrt(d2) / radius, 1.5) : 0
        }
      }

      segCount.fill(0)
      dotCount.fill(0)
      for (let r = r0; r <= r1; r++) {
        for (let c = c0; c <= c1; c++) {
          const i = r * cols + c
          const ki = pk[i]
          for (let s = 0; s < 4; s++) {
            const j = nb[i * 4 + s]
            if (j < 0) continue
            const k = (ki + pk[j]) * 0.5
            if (k < 0.02) continue
            const b = Math.min(BANDS - 1, (k * BANDS) | 0)
            const cnt = segCount[b]
            if (cnt >= MAX_SEG) continue
            const buf = segs[b]
            const o = cnt * 4
            buf[o] = px[i] - x0
            buf[o + 1] = py[i] - y0
            buf[o + 2] = px[j] - x0
            buf[o + 3] = py[j] - y0
            segCount[b] = cnt + 1
          }
          if (ki > 0) {
            const b = Math.min(BANDS - 1, (ki * BANDS) | 0)
            const cnt = dotCount[b]
            if (cnt < MAX_SEG) {
              const buf = dots[b]
              const o = cnt * 3
              buf[o] = px[i] - x0
              buf[o + 1] = py[i] - y0
              buf[o + 2] = dot[i] + ki * 1.6
              dotCount[b] = cnt + 1
            }
          }
        }
      }

      for (let b = 0; b < BANDS; b++) {
        const sc = segCount[b]
        if (sc) {
          const buf = segs[b]
          lctx.beginPath()
          for (let q = 0; q < sc; q++) {
            lctx.moveTo(buf[q * 4], buf[q * 4 + 1])
            lctx.lineTo(buf[q * 4 + 2], buf[q * 4 + 3])
          }
          lctx.strokeStyle = lineStyle[b]
          lctx.stroke()
        }
        const dc = dotCount[b]
        if (dc) {
          const buf = dots[b]
          lctx.beginPath()
          for (let q = 0; q < dc; q++) {
            const x = buf[q * 3]
            const y = buf[q * 3 + 1]
            const rad = buf[q * 3 + 2]
            lctx.moveTo(x + rad, y)
            lctx.arc(x, y, rad, 0, Math.PI * 2)
          }
          lctx.fillStyle = dotStyle[b]
          lctx.fill()
        }
      }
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

    function onMove(e) {
      ptr.tx = e.clientX
      ptr.ty = e.clientY
      ptr.lastMove = performance.now()
    }

    let resizeTimer = 0
    let lastW = 0
    function onResize() {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        // barra de endereço do celular muda só a altura: não precisa refazer
        if (root.clientWidth === lastW) return
        build()
        lastW = w
        if (reduceMotion) draw(0)
      }, 150)
    }

    build()
    lastW = w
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

  return (
    <div className="plexus" aria-hidden="true">
      <canvas ref={baseRef} className="plexus__base" />
      <div ref={glowRef} className="plexus__glow" />
      <canvas ref={liveRef} className="plexus__live" />
    </div>
  )
}
