'use client'

import Image from 'next/image'

interface Props {
  lang: 'es' | 'en'
  theme: 'dark' | 'light'
  onOpenPayments: () => void
}

export default function ExpansionMap({ lang, theme, onOpenPayments }: Props) {
  const textColor = theme === 'dark' ? 'text-white' : 'text-black'
  const mutedColor = theme === 'dark' ? 'text-white/60' : 'text-black/60'
  const bgCard = theme === 'dark' ? 'bg-white/5' : 'bg-black/5'

  const copy = {
    es: {
      title: 'Plan de Expansión',
      subtitle: 'El espíritu de Colombia para el mundo',
      securePayment: 'Pagos Seguros',
      viewMethods: 'Ver Métodos de Pago',
      consolidated: 'Puntos Consolidados',
      expansion: 'Expansión Estratégica',
      adaptation: 'En Etapa de Adecuación',
    },
    en: {
      title: 'Expansion Plan',
      subtitle: 'The spirit of Colombia for the world',
      securePayment: 'Secure Payments',
      viewMethods: 'View Payment Methods',
      consolidated: 'Consolidated Points',
      expansion: 'Strategic Expansion',
      adaptation: 'Adaptation Stage',
    }
  }
  const t = copy[lang]

  return (
    <section className="py-24 px-6 md:px-12 relative">
      <div className="max-w-5xl mx-auto">

        {/* Secure Payment Bar */}
        <div className={`mb-12 p-6 ${bgCard} border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6`}>
          <div className="flex items-center gap-3">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-green-500 flex-shrink-0">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
            <div>
              <p className="font-mono text-[10px] tracking-wider text-green-500 uppercase font-bold">
                {t.securePayment}
              </p>
              <p className={`font-mono text-[8px] ${mutedColor}`}>{t.viewMethods}</p>
            </div>
          </div>
          <button
            onClick={onOpenPayments}
            className="px-6 py-2 bg-green-500/10 border border-green-500/50 hover:bg-green-500/20 transition-colors text-green-500 font-mono text-xs uppercase tracking-wider"
            data-hover
          >
            {t.securePayment}
          </button>
        </div>

        {/* Header */}
        <div className="text-center mb-14">
          <p className={`font-mono text-[10px] tracking-[0.4em] ${mutedColor} mb-3`}>
            BENARION COLOMBIA
          </p>
          <h2 className={`font-serif italic text-3xl md:text-4xl ${textColor} mb-3`}>
            {t.title}
          </h2>
          <p className={`font-serif italic text-sm ${mutedColor}`}>
            {t.subtitle}
          </p>
        </div>

        {/* Official Map Image — black & white, with theme-aware styling */}
        <div className="relative max-w-3xl mx-auto">
          <div className={`relative rounded-sm overflow-hidden p-2 shadow-2xl ${theme === 'dark' ? 'bg-white/5' : 'bg-white'}`}
               style={{
                 filter: theme === 'dark' ? 'invert(1) hue-rotate(180deg)' : 'none'
               }}>
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/MAPA%20DE%20COLOMBIA%20BENARION%20OFICIAL-4iCYlySf63wj5Iz1FL5lPNGFfpkOqs.png"
              alt="Mapa de Expansión Benarion Colombia"
              width={950}
              height={1100}
              className="w-full h-auto object-contain"
              priority
            />
          </div>

          {/* Legend below image */}
          <div className="flex flex-wrap justify-center gap-6 mt-8">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-green-500 flex-shrink-0" />
              <span className={`font-mono text-[10px] tracking-wider uppercase ${textColor}`}>{t.consolidated}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-yellow-400 flex-shrink-0" />
              <span className={`font-mono text-[10px] tracking-wider uppercase ${textColor}`}>{t.expansion}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-purple-500 flex-shrink-0" />
              <span className={`font-mono text-[10px] tracking-wider uppercase ${textColor}`}>{t.adaptation}</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
