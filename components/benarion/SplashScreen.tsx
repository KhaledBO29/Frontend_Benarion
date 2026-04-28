'use client'

import { useState } from 'react'

type Theme = 'dark' | 'light' | 'bw'
type Lang = 'es' | 'en'

interface SplashScreenProps {
  onComplete: (theme: Theme, lang: Lang) => void
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [theme, setTheme] = useState<Theme>('dark')
  const [lang, setLang] = useState<Lang>('es')
  const [exiting, setExiting] = useState(false)

  const handleEnter = () => {
    setExiting(true)
    setTimeout(() => onComplete(theme, lang), 800)
  }

  const bgColor = theme === 'dark' ? 'bg-black' : 'bg-white'
  const textColor = theme === 'dark' ? 'text-white' : 'text-black'
  const mutedColor = theme === 'dark' ? 'text-white/60' : 'text-black/60'
  const borderColor = theme === 'dark' ? 'border-white/20' : 'border-black/20'
  const logoFilter = theme === 'dark' ? 'invert' : ''

  const copy = {
    es: {
      tagline: 'Imaginacion y Streetwear y Lujo',
      subtitle: 'El espiritu de Colombia para el mundo',
      enter: 'Entrar',
      est: 'EST. 26'
    },
    en: {
      tagline: 'Imagination and Streetwear and Luxury',
      subtitle: 'The spirit of Colombia for the world',
      enter: 'Enter',
      est: 'EST. 26'
    }
  }

  const t = copy[lang]

  return (
    <div
      className={`fixed inset-0 z-[9999] ${bgColor} flex flex-col items-center justify-center transition-all duration-700 ${
        exiting ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
      }`}
    >
      {/* Theme & Language toggles - top right */}
      <div className={`absolute top-8 right-8 flex items-center gap-4 ${mutedColor}`}>
        {/* Theme toggle */}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : theme === 'light' ? 'bw' : 'dark')}
          className={`font-mono text-xs tracking-widest uppercase hover:${textColor} transition-colors`}
          data-hover
        >
          {theme === 'dark' ? 'Light' : theme === 'light' ? 'B&W' : 'Dark'}
        </button>
        
        <div className={`w-px h-4 ${borderColor}`} />
        
        {/* Language toggle */}
        <button
          onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
          className={`font-mono text-xs tracking-widest uppercase hover:${textColor} transition-colors`}
          data-hover
        >
          {lang === 'es' ? 'EN' : 'ES'}
        </button>
      </div>

      {/* Main content */}
      <div className="flex flex-col items-center gap-8 px-6 text-center">
        {/* Logo */}
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/BENAR%C3%8DON%281%29%281%29-Sjo8NVXEPD1fE3loJnOAOvGJe82C6u.png"
          alt="Benarion"
          className={`w-64 md:w-80 lg:w-96 h-auto ${logoFilter}`}
        />

        {/* Tagline */}
        <div className={`flex flex-col items-center gap-2 ${mutedColor}`}>
          <p className="font-serif italic text-sm md:text-base tracking-wide">
            {t.tagline}
          </p>
          <p className="font-serif italic text-xs md:text-sm tracking-wide">
            {t.subtitle}
          </p>
        </div>

        {/* EST badge */}
        <div className="flex items-center gap-4 mt-2">
          <div className={`w-12 h-px ${borderColor}`} />
          <span className={`font-mono text-[10px] tracking-[0.4em] ${mutedColor}`}>
            {t.est}
          </span>
          <div className={`w-12 h-px ${borderColor}`} />
        </div>

        {/* Enter button */}
        <button
          onClick={handleEnter}
          className={`mt-8 px-12 py-4 border ${borderColor} ${textColor} font-mono text-xs tracking-[0.3em] uppercase transition-all duration-300 hover:bg-white hover:text-black hover:border-white`}
          data-hover
        >
          {t.enter}
        </button>
      </div>

      {/* Star decoration - bottom left */}
      <div className="absolute bottom-12 left-12 opacity-30">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={textColor}>
          <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" fill="currentColor"/>
        </svg>
      </div>

      {/* Star decoration - top left */}
      <div className="absolute top-24 left-24 opacity-20">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className={textColor}>
          <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" fill="currentColor"/>
        </svg>
      </div>
    </div>
  )
}
