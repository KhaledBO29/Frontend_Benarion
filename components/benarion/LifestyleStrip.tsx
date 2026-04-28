'use client'

interface Props {
  theme: 'dark' | 'light'
  lang: 'es' | 'en'
}

const shots = [
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_en6zwaen6zwaen6z-zn9LUL5lTEuQguhkfuhK1YwewP9JmH.png',
    label: { es: 'Gorra Bordada', en: 'Embroidered Cap' }
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%2025%20ene%202026%2C%2011_46_24-nrgNfO0zT6dVGvbNF3CYEcSuKcqiwP.png',
    label: { es: 'Espiritu de Colombia', en: 'Spirit of Colombia' }
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_s8gk9ks8gk9ks8gk-91qmkHD0pf042xMzdcYAQLL9kUSkwk.png',
    label: { es: 'Lujo Urbano', en: 'Urban Luxury' }
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/seccion%20de%20fotos-RORZwcrMMP1YdTo4h4aZGdmIX9FtV2.png',
    label: { es: 'Est. 26', en: 'Est. 26' }
  },
]

export default function LifestyleStrip({ theme, lang }: Props) {
  const bgColor = theme === 'dark' ? 'bg-black' : 'bg-white'
  const textColor = theme === 'dark' ? 'text-white' : 'text-black'
  const mutedColor = theme === 'dark' ? 'text-white/60' : 'text-black/60'
  const borderColor = theme === 'dark' ? 'border-white/10' : 'border-black/10'
  const overlayColor = theme === 'dark' ? 'bg-black/60' : 'bg-white/60'

  const copy = {
    es: { title: 'Editorial', tagline: 'Imaginacion · Streetwear · Lujo' },
    en: { title: 'Editorial', tagline: 'Imagination · Streetwear · Luxury' }
  }
  const t = copy[lang]

  return (
    <section className={`${bgColor} border-t ${borderColor} py-20 px-5 md:px-10`}>
      {/* Header */}
      <div className={`flex items-end justify-between mb-12 pb-6 border-b ${borderColor}`}>
        <div>
          <p className={`font-mono text-[9px] text-purple tracking-[0.4em] uppercase mb-3`}>
            BENARION
          </p>
          <h2 className={`font-serif italic text-4xl md:text-5xl ${textColor} leading-none`}>
            {t.title}
          </h2>
        </div>
        <p className={`hidden md:block font-mono text-[9px] ${mutedColor} tracking-widest uppercase`}>
          {t.tagline}
        </p>
      </div>

      {/* 4-column photo strip */}
      <div className={`grid grid-cols-2 md:grid-cols-4 gap-px ${borderColor}`}>
        {shots.map((shot, i) => (
          <div key={i} className="group relative aspect-[3/4] overflow-hidden">
            <img
              src={shot.src}
              alt={shot.label[lang]}
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
            />
            <div className={`absolute inset-0 ${theme === 'dark' ? 'bg-black/0 group-hover:bg-black/30' : 'bg-white/0 group-hover:bg-white/30'} transition-colors duration-300`} />
            <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <p className={`font-serif italic text-base ${textColor}`}>{shot.label[lang]}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Full-width split */}
      <div className={`grid grid-cols-1 md:grid-cols-2 gap-px mt-px`}>
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Conjunto%201%20Stock-4B04Lv9GpuYKgn6yhiCBjWRre4be0y.png"
            alt="Conjunto B1 editorial"
            className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
          />
          <div className={`absolute bottom-6 left-6 ${textColor}`}>
            <p className={`font-mono text-[8px] ${mutedColor} tracking-widest uppercase`}>Conjunto B1</p>
            <p className="font-serif italic text-2xl mt-1">Rugby + Star Denim</p>
          </div>
          <div className={`absolute inset-0 bg-gradient-to-t ${theme === 'dark' ? 'from-black/60' : 'from-white/60'} to-transparent pointer-events-none`} />
        </div>
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_hrvyjzhrvyjzhrvy-UZIxGshUob2w6o337LfpZwe1JQxn9Z.png"
            alt="Gorra beach editorial"
            className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
          />
          <div className={`absolute bottom-6 left-6 ${textColor}`}>
            <p className={`font-mono text-[8px] ${mutedColor} tracking-widest uppercase`}>Gorra V1</p>
            <p className="font-serif italic text-2xl mt-1">{lang === 'es' ? 'Espiritu de Colombia' : 'Spirit of Colombia'}</p>
          </div>
          <div className={`absolute inset-0 bg-gradient-to-t ${theme === 'dark' ? 'from-black/60' : 'from-white/60'} to-transparent pointer-events-none`} />
        </div>
      </div>
    </section>
  )
}
