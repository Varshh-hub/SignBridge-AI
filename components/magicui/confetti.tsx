'use client'

import React, {
  createContext,
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
} from 'react'

export interface ConfettiOptions {
  particleCount?: number
  angle?: number
  spread?: number
  startVelocity?: number
  decay?: number
  gravity?: number
  drift?: number
  ticks?: number
  origin?: { x?: number; y?: number }
  colors?: string[]
  shapes?: ('square' | 'circle')[]
  scalar?: number
  zIndex?: number
  disableForReducedMotion?: boolean
}

interface Particle {
  x: number
  y: number
  w: number
  h: number
  vx: number
  vy: number
  angle: number
  angularVelocity: number
  wobble: number
  wobbleSpeed: number
  color: string
  shape: 'square' | 'circle'
  opacity: number
  decay: number
  gravity: number
  drift: number
  scalar: number
  tick: number
  totalTicks: number
}

const DEFAULT_COLORS = [
  '#0284c7', // Theme cyan
  '#38bdf8', // Sky
  '#2563eb', // Royal blue
  '#10b981', // Emerald
  '#f59e0b', // Amber gold
  '#ec4899', // Pink
  '#8b5cf6', // Violet
]

// Global canvas manager for confetti() function calls
let globalCanvas: HTMLCanvasElement | null = null
let globalCtx: CanvasRenderingContext2D | null = null
let activeParticles: Particle[] = []
let animationFrameId: number | null = null

function getOrCreateGlobalCanvas(zIndex = 99999): {
  canvas: HTMLCanvasElement
  ctx: CanvasRenderingContext2D
} {
  if (typeof window === 'undefined') {
    return { canvas: null as unknown as HTMLCanvasElement, ctx: null as unknown as CanvasRenderingContext2D }
  }

  if (!globalCanvas || !document.body.contains(globalCanvas)) {
    globalCanvas = document.createElement('canvas')
    globalCanvas.style.position = 'fixed'
    globalCanvas.style.top = '0'
    globalCanvas.style.left = '0'
    globalCanvas.style.width = '100vw'
    globalCanvas.style.height = '100vh'
    globalCanvas.style.pointerEvents = 'none'
    globalCanvas.style.zIndex = String(zIndex)
    document.body.appendChild(globalCanvas)

    const updateSize = () => {
      if (globalCanvas) {
        const dpr = window.devicePixelRatio || 1
        globalCanvas.width = window.innerWidth * dpr
        globalCanvas.height = window.innerHeight * dpr
        globalCtx = globalCanvas.getContext('2d')
        if (globalCtx) {
          globalCtx.scale(dpr, dpr)
        }
      }
    }

    updateSize()
    window.addEventListener('resize', updateSize)
    globalCtx = globalCanvas.getContext('2d')
  }

  return { canvas: globalCanvas, ctx: globalCtx! }
}

function renderLoop() {
  if (!globalCtx || !globalCanvas) return

  globalCtx.clearRect(0, 0, window.innerWidth, window.innerHeight)

  for (let i = activeParticles.length - 1; i >= 0; i--) {
    const p = activeParticles[i]

    p.tick++
    p.x += p.vx
    p.y += p.vy
    p.vy += p.gravity
    p.vx *= p.decay
    p.vy *= p.decay
    p.x += p.drift

    p.wobble += p.wobbleSpeed
    p.angle += p.angularVelocity

    // Fade out near the end of life
    if (p.tick > p.totalTicks * 0.7) {
      p.opacity -= 1 / (p.totalTicks * 0.3)
    }

    if (p.opacity <= 0 || p.y > window.innerHeight + 50) {
      activeParticles.splice(i, 1)
      continue
    }

    globalCtx.save()
    globalCtx.translate(p.x, p.y)
    globalCtx.rotate(p.angle)
    globalCtx.scale(Math.cos(p.wobble), 1)
    globalCtx.globalAlpha = Math.max(0, p.opacity)
    globalCtx.fillStyle = p.color

    if (p.shape === 'circle') {
      globalCtx.beginPath()
      globalCtx.arc(0, 0, (p.w / 2) * p.scalar, 0, Math.PI * 2)
      globalCtx.fill()
    } else {
      globalCtx.fillRect(
        (-p.w / 2) * p.scalar,
        (-p.h / 2) * p.scalar,
        p.w * p.scalar,
        p.h * p.scalar
      )
    }

    globalCtx.restore()
  }

  if (activeParticles.length > 0) {
    animationFrameId = requestAnimationFrame(renderLoop)
  } else {
    if (globalCtx && globalCanvas) {
      globalCtx.clearRect(0, 0, window.innerWidth, window.innerHeight)
    }
    animationFrameId = null
  }
}

/**
 * Standard Magic UI confetti() fire function
 */
export function confetti(options: ConfettiOptions = {}) {
  if (typeof window === 'undefined') return

  if (
    options.disableForReducedMotion &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return
  }

  const {
    particleCount = 50,
    angle = 90,
    spread = 45,
    startVelocity = 45,
    decay = 0.9,
    gravity = 1,
    drift = 0,
    ticks = 200,
    origin = { x: 0.5, y: 0.5 },
    colors = DEFAULT_COLORS,
    shapes = ['square', 'circle'],
    scalar = 1,
    zIndex = 99999,
  } = options

  const { ctx } = getOrCreateGlobalCanvas(zIndex)
  if (!ctx) return

  const startX = (origin.x ?? 0.5) * window.innerWidth
  const startY = (origin.y ?? 0.5) * window.innerHeight

  const radAngle = (angle * Math.PI) / 180
  const radSpread = (spread * Math.PI) / 180

  for (let i = 0; i < particleCount; i++) {
    // Random angle within spread
    const particleAngle = radAngle + (Math.random() - 0.5) * radSpread
    // Random velocity
    const speed = startVelocity * (0.5 + Math.random() * 0.7)

    const color = colors[Math.floor(Math.random() * colors.length)]
    const shape = shapes[Math.floor(Math.random() * shapes.length)]

    activeParticles.push({
      x: startX,
      y: startY,
      w: 8 + Math.random() * 4,
      h: 6 + Math.random() * 4,
      vx: Math.cos(particleAngle) * speed,
      vy: -Math.sin(particleAngle) * speed,
      angle: Math.random() * Math.PI * 2,
      angularVelocity: (Math.random() - 0.5) * 0.2,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.1 + Math.random() * 0.1,
      color,
      shape,
      opacity: 1,
      decay,
      gravity: gravity * 0.4,
      drift,
      scalar,
      tick: 0,
      totalTicks: ticks,
    })
  }

  if (!animationFrameId) {
    animationFrameId = requestAnimationFrame(renderLoop)
  }
}

export interface ConfettiRef {
  fire: (options?: ConfettiOptions) => void
}

export interface ConfettiProps extends React.ComponentPropsWithRef<'canvas'> {
  options?: ConfettiOptions
  globalOptions?: ConfettiOptions
  manualstart?: boolean
  children?: React.ReactNode
}

export const Confetti = forwardRef<ConfettiRef, ConfettiProps>(
  ({ options, manualstart = false, className, ...props }, ref) => {
    useImperativeHandle(ref, () => ({
      fire: (opts = {}) => {
        confetti({ ...options, ...opts })
      },
    }))

    useEffect(() => {
      if (!manualstart) {
        confetti(options)
      }
    }, [manualstart, options])

    return null
  }
)
Confetti.displayName = 'Confetti'

export interface ConfettiButtonProps
  extends React.ComponentPropsWithoutRef<'button'> {
  options?: ConfettiOptions
  children?: React.ReactNode
}

export function ConfettiButton({
  options,
  children,
  onClick,
  ...props
}: ConfettiButtonProps) {
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (rect.left + rect.width / 2) / window.innerWidth
    const y = (rect.top + rect.height / 2) / window.innerHeight

    confetti({
      ...options,
      origin: { x, y },
    })

    onClick?.(event)
  }

  return (
    <button onClick={handleClick} {...props}>
      {children}
    </button>
  )
}

export default Confetti
