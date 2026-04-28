'use client'

import { useEffect, useRef, useState } from 'react'

interface Props {
  theme: 'dark' | 'light'
}

export default function CustomCursor({ theme }: Props) {
  const starRef = useRef<HTMLDivElement>(null)
  const trailRef = useRef<HTMLDivElement>(null)
  const [clicked, setClicked] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [hasMoved, setHasMoved] = useState(false)
  const [hasFineMouse, setHasFineMouse] = useState(false)

  // Position refs para evitar re-renders
  const posRef = useRef({ starX: -100, starY: -100, trailX: -100, trailY: -100 })

  // Detectar si tiene un puntero fino (mouse)
  useEffect(() => {
    // Verificar si tiene puntero fino
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    setHasFineMouse(mediaQuery.matches)

    const handleChange = (e: MediaQueryListEvent) => {
      setHasFineMouse(e.matches)
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  // Colores basados en el tema - actualiza en tiempo real
  const starColor = theme === 'dark' ? '#ffffff' : '#000000'
  const hoverColor = '#4A0F1C' // Rojo Vino Profundo

  useEffect(() => {
    let rafId: number
    let isRunning = true

    const onMove = (e: MouseEvent) => {
      posRef.current.starX = e.clientX
      posRef.current.starY = e.clientY
      if (!hasMoved) setHasMoved(true)
    }

    const animate = () => {
      if (!isRunning) return

      const { starX, starY } = posRef.current

      // Interpolar trail hacia la posicion de la estrella
      posRef.current.trailX += (starX - posRef.current.trailX) * 0.15
      posRef.current.trailY += (starY - posRef.current.trailY) * 0.15

      if (starRef.current) {
        const scale = clicked ? 0.6 : hovered ? 1.5 : 1
        const rotation = clicked ? 45 : 0
        starRef.current.style.transform = `translate3d(${starX - 12}px, ${starY - 12}px, 0) rotate(${rotation}deg) scale(${scale})`
      }

      if (trailRef.current) {
        trailRef.current.style.transform = `translate3d(${posRef.current.trailX - 8}px, ${posRef.current.trailY - 8}px, 0)`
      }

      rafId = requestAnimationFrame(animate)
    }

    const onDown = () => setClicked(true)
    const onUp = () => setClicked(false)

    const onHoverIn = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('button, a, input, textarea, select, [data-hover], [role="button"]')) {
        setHovered(true)
      }
    }

    const onHoverOut = (e: MouseEvent) => {
      const relatedTarget = e.relatedTarget as HTMLElement | null
      if (!relatedTarget || !relatedTarget.closest('button, a, input, textarea, select, [data-hover], [role="button"]')) {
        setHovered(false)
      }
    }

    // Agregar event listeners
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    document.addEventListener('mouseover', onHoverIn, { passive: true })
    document.addEventListener('mouseout', onHoverOut, { passive: true })

    // Iniciar animacion
    rafId = requestAnimationFrame(animate)

    return () => {
      isRunning = false
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.removeEventListener('mouseover', onHoverIn)
      document.removeEventListener('mouseout', onHoverOut)
      cancelAnimationFrame(rafId)
    }
  }, [clicked, hovered, hasMoved])

  // El color actual basado en hover
  const currentColor = hovered ? hoverColor : starColor

  // Solo mostrar en dispositivos con mouse fino
  if (!hasFineMouse) return null

  return (
    <>
      {/* Trail star (smaller, follows behind) */}
      <div
        ref={trailRef}
        className="fixed top-0 left-0 pointer-events-none"
        style={{
          zIndex: 99998,
          willChange: 'transform',
          opacity: hasMoved ? (hovered ? 0.8 : 0.5) : 0,
          transition: 'opacity 0.3s ease'
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z"
            fill={currentColor}
            style={{ transition: 'fill 0.3s ease' }}
          />
        </svg>
      </div>

      {/* Main star cursor */}
      <div
        ref={starRef}
        className="fixed top-0 left-0 pointer-events-none"
        style={{
          zIndex: 99999,
          willChange: 'transform',
          opacity: hasMoved ? 1 : 0,
          transition: 'opacity 0.3s ease'
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z"
            fill={currentColor}
            style={{ transition: 'fill 0.3s ease' }}
          />
        </svg>
      </div>
    </>
  )
}
