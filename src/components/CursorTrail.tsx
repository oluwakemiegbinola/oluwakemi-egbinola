
import { useEffect, useRef } from 'react'

const POINT_COUNT = 22

export default function CursorTrail() {
  const svgRef = useRef<SVGSVGElement>(null)
  const pathRef = useRef<SVGPolylineElement>(null)
  const dotRef = useRef<SVGCircleElement>(null)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)')
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    if (!finePointer.matches || reducedMotion.matches) return

    let animationFrame = 0
    let active = false

    let points = Array.from({ length: POINT_COUNT }, () => ({
      x: -100,
      y: -100,
    }))

    let target = { x: -100, y: -100 }

    const handlePointerMove = (event: PointerEvent) => {
      target = { x: event.clientX, y: event.clientY }

      if (!active) {
        points = Array.from({ length: POINT_COUNT }, () => ({
          ...target,
        }))
        active = true
      }
    }

    const handlePointerLeave = () => {
      active = false
      if (svgRef.current) {
        svgRef.current.style.opacity = '0'
      }
    }

    const handlePointerEnter = () => {
      if (svgRef.current) {
        svgRef.current.style.opacity = '1'
      }
    }

    const animate = () => {
      if (active) {
        points[0].x += (target.x - points[0].x) * 0.35
        points[0].y += (target.y - points[0].y) * 0.35

        for (let i = 1; i < POINT_COUNT; i++) {
          points[i].x += (points[i - 1].x - points[i].x) * 0.28
          points[i].y += (points[i - 1].y - points[i].y) * 0.28
        }

        if (pathRef.current) {
          pathRef.current.setAttribute(
            'points',
            points.map((point) => `${point.x},${point.y}`).join(' ')
          )
        }

        if (dotRef.current) {
          dotRef.current.setAttribute('cx', String(points[0].x))
          dotRef.current.setAttribute('cy', String(points[0].y))
        }
      }

      animationFrame = requestAnimationFrame(animate)
    }

    window.addEventListener('pointermove', handlePointerMove)
    document.addEventListener('pointerleave', handlePointerLeave)
    document.addEventListener('pointerenter', handlePointerEnter)

    animate()

    return () => {
      cancelAnimationFrame(animationFrame)
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerleave', handlePointerLeave)
      document.removeEventListener('pointerenter', handlePointerEnter)
    }
  }, [])

  return (
    <svg
      ref={svgRef}
      className="cursor-trail"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cursor-trail-gradient">
          <stop offset="0%" stopColor="#c7f36b" stopOpacity="0" />
          <stop offset="100%" stopColor="#c7f36b" stopOpacity="0.85" />
        </linearGradient>
      </defs>

      <polyline
        ref={pathRef}
        fill="none"
        stroke="url(#cursor-trail-gradient)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <circle
        ref={dotRef}
        r="3"
        fill="#c7f36b"
      />
    </svg>
  )
}
