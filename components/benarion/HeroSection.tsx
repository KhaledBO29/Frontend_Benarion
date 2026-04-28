'use client'

import { ArrowDown } from 'lucide-react'

interface Props {
  theme: 'dark' | 'light'
  lang: 'es' | 'en'
}

export default function HeroSection({ theme, lang }: Props) {
  const scrollToDrops = () => {
    document.getElementById('drops')?.scrollIntoView({ behavior: 'smooth' })
  }

  const textColor = theme === 'dark' ? 'text-white' : 'text-black'
  const mutedColor = theme === 'dark' ? 'text-white/60' : 'text-black/60'
  const overlayColor = theme === 'dark' ? 'bg-black/40' : 'bg-white/30'
  const gradientFrom = theme === 'dark' ? 'from-black' : 'from-white'
  const logoFilter = theme === 'dark' ? 'invert' : ''

  const copy = {
    es: {
      tagline: 'Imaginacion · Streetwear · Lujo',
      cta: 'Ver Drops',
      scroll: 'scroll'
    },
    en: {
      tagline: 'Imagination · Streetwear · Luxury',
      cta: 'View Drops',
      scroll: 'scroll'
    }
  }
  const t = copy[lang]

  return (
    <section className="relative w-full h-screen min-h-[640px] overflow-hidden">
      {/* Hero BG: G-Wagon editorial */}
      <img
        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Conjunto%201%20Stock%20V2-JYy22LrzWfrPAqlPQGK2bUwv1e4F1r.png"
        alt="Benarion Editorial"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Overlays */}
      <div className={`absolute inset-0 ${overlayColor}`} />
      <div className={`absolute bottom-0 left-0 right-0 h-80 bg-gradient-to-t ${gradientFrom} to-transparent`} />
      <div className={`absolute top-0 left-0 right-0 h-40 bg-gradient-to-b ${gradientFrom}/60 to-transparent`} />

      {/* EST. label — top left */}
      <div className="absolute top-28 left-5 md:left-10">
        <span className={`font-mono text-[9px] ${mutedColor} tracking-[0.4em] uppercase`}>
          EST. 26 — DROP 001
        </span>
      </div>

      {/* Stars accent — right */}
      <div className="absolute top-1/3 right-6 md:right-12 opacity-80">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className={textColor}>
          <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" fill="currentColor"/>
        </svg>
      </div>

      {/* Main content — bottom left */}
      <div className="absolute bottom-24 md:bottom-28 left-5 md:left-10 z-10 max-w-xl">
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/BENAR%C3%8DON%281%29%281%29-Sjo8NVXEPD1fE3loJnOAOvGJe82C6u.png"
          alt="Benarion"
          className={`w-52 md:w-72 h-auto mb-5 ${logoFilter}`}
        />
        <p className={`font-mono text-xs ${mutedColor} tracking-widest uppercase mb-8`}>
          {t.tagline}
        </p>
        <button
          onClick={scrollToDrops}
          className={`font-mono text-[10px] tracking-[0.25em] uppercase px-7 py-3 ${
            theme === 'dark' 
              ? 'bg-white text-black hover:bg-purple hover:text-white' 
              : 'bg-black text-white hover:bg-purple'
          } transition-colors duration-300`}
          data-hover
        >
          {t.cta}
        </button>
      </div>

      {/* Scroll hint */}
      <button
        onClick={scrollToDrops}
        className={`absolute bottom-8 right-8 flex flex-col items-center gap-2 ${mutedColor} hover:text-purple transition-colors`}
        aria-label="Scroll down"
        data-hover
      >
        <span className="font-mono text-[8px] tracking-widest uppercase">{t.scroll}</span>
        <ArrowDown size={12} strokeWidth={1} className="animate-bounce" />
      </button>
    </section>
  )
}
