import { createContext, createElement, useContext, useEffect, useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'

/**
 * Parallax em duas frentes, só com framer-motion:
 *  - rolagem: cada camada anda numa velocidade diferente enquanto a seção passa pela tela
 *  - mouse:   cada camada desloca (e opcionalmente inclina) conforme a posição do cursor
 *
 * <ParallaxScene>  envolve a seção e mede a rolagem/mouse
 * <ParallaxLayer>  é cada elemento que se move
 *
 * `scroll` (px):  positivo = mais rápido que a página (parece mais perto),
 *                 negativo = mais lento (parece mais longe).
 * `mouse`  (px):  amplitude do deslocamento com o mouse. Negativo inverte o sentido (fundo).
 * `rotate` (graus): inclinação 3D com o mouse.
 * `fade`   [de, ate]: some conforme a seção sai (0 a 1 do progresso da rolagem).
 * `scaleTo`: escala final ao sair.
 */
const SceneContext = createContext(null)

export function ParallaxScene({
  as = 'div',
  mouse = true,
  centered = false,
  className,
  children,
  ...rest
}) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    // hero: do topo da página até sair da tela | demais: da entrada até a saída
    offset: centered ? ['start end', 'end start'] : ['start start', 'end start'],
  })
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const mx = useSpring(rawX, { stiffness: 70, damping: 18, mass: 0.6 })
  const my = useSpring(rawY, { stiffness: 70, damping: 18, mass: 0.6 })

  useEffect(() => {
    if (!mouse || reduce) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const onMove = (e) => {
      rawX.set((e.clientX / window.innerWidth) * 2 - 1)
      rawY.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [mouse, reduce, rawX, rawY])

  return (
    <SceneContext.Provider value={{ mx, my, progress: scrollYProgress, reduce, centered }}>
      {createElement(as, { ref, className, ...rest }, children)}
    </SceneContext.Provider>
  )
}

export function ParallaxLayer({
  as = 'div',
  scroll = 0,
  mouse = 0,
  rotate = 0,
  fade,
  scaleTo,
  absolute = false,
  className,
  style,
  children,
  ...rest
}) {
  const { mx, my, progress, reduce, centered } = useContext(SceneContext)

  const mouseX = useTransform(mx, (v) => v * mouse)
  const mouseY = useTransform(my, (v) => v * mouse)
  const scrollY = useTransform(progress, [0, 1], centered ? [scroll / 2, -scroll / 2] : [0, -scroll])
  const y = useTransform([scrollY, mouseY], ([a, b]) => a + b)
  const rotateY = useTransform(mx, (v) => v * rotate)
  const rotateX = useTransform(my, (v) => -v * rotate)
  const opacity = useTransform(progress, fade ? [fade[0], fade[1]] : [0, 1], fade ? [1, 0] : [1, 1])
  const scale = useTransform(progress, [0, 1], [1, scaleTo ?? 1])

  const Comp = motion[as]
  // zIndex 2 = acima do canvas do mouse (z-index 1). Um elemento com transform
  // sem z-index ficaria ABAIXO do canvas.
  const base = { position: absolute ? 'absolute' : 'relative', zIndex: 2, ...style }

  if (reduce) {
    return (
      <Comp className={className} style={base} {...rest}>
        {children}
      </Comp>
    )
  }

  return (
    <Comp
      className={className}
      style={{
        ...base,
        x: mouse ? mouseX : 0,
        y,
        rotateX: rotate ? rotateX : 0,
        rotateY: rotate ? rotateY : 0,
        transformPerspective: rotate ? 900 : undefined,
        opacity: fade ? opacity : undefined,
        scale: scaleTo ? scale : undefined,
        willChange: 'transform',
      }}
      {...rest}
    >
      {children}
    </Comp>
  )
}
