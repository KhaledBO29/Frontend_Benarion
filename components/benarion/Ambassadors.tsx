'use client'

import { useState } from 'react'

interface AmbassadorCardProps {
  name: string
  discipline: string
  city: string
  quote: string
  initials: string
  theme: 'dark' | 'light' | 'bw'
  lang: 'es' | 'en'
}

function AmbassadorCard({ 
  name, 
  discipline, 
  city, 
  quote, 
  initials,
  theme,
  lang
}: AmbassadorCardProps) {
  const bgCard = theme === 'dark' ? 'bg-black' : theme === 'light' ? 'bg-white' : 'bg-white'
  const textColor = theme === 'dark' ? 'text-white' : 'text-black'
  const mutedColor = theme === 'dark' ? 'text-white/60' : 'text-black/60'
  const borderColor = theme === 'dark' ? 'border-white/10' : 'border-black/10'

  return (
    <div className={`group p-8 border ${borderColor} hover:border-purple/60 transition-all duration-300 ${bgCard} hover:bg-purple/5`}>
      {/* Avatar circle with initials */}
      <div className="w-20 h-20 mx-auto mb-6 border-2 border-white/20 group-hover:border-purple/60 flex items-center justify-center transition-colors duration-300">
        <span className="font-serif italic text-2xl text-purple">{initials}</span>
      </div>

      {/* Name */}
      <h3 className={`font-serif italic text-xl text-center mb-1 ${textColor}`}>{name}</h3>

      {/* Discipline badge */}
      <div className="flex justify-center mb-2">
        <span className="font-mono text-[9px] tracking-widest uppercase px-3 py-1 border border-purple/40 text-purple">
          {discipline}
        </span>
      </div>

      {/* City */}
      <p className={`font-mono text-[10px] text-center ${mutedColor} mb-6`}>{city}</p>

      {/* Quote */}
      <p className={`font-serif italic text-sm text-center ${mutedColor} leading-relaxed border-t ${borderColor} pt-6`}>
        "{quote}"
      </p>

      {/* CTA */}
      <div className="flex justify-center mt-6">
        <button className={`font-mono text-[9px] tracking-widest uppercase px-4 py-2 border ${borderColor} hover:border-purple hover:text-purple transition-all duration-200`} data-hover>
          {lang === 'es' ? 'VER PERFIL' : 'VIEW PROFILE'}
        </button>
      </div>
    </div>
  )
}

type AmbassadorCategory = 'artistas' | 'deportistas' | 'modelos'

const ambassadorsData = {
  artistas: {
    es: [
      {
        name: 'VALENTINA CRUZ',
        discipline: 'Pintora & Muralista',
        city: 'Medellín, Colombia',
        quote: 'Su arte transforma espacios urbanos en narrativas visuales.',
        initials: 'VC'
      },
      {
        name: 'MATEO RIVERA',
        discipline: 'Músico & Productor',
        city: 'Bogotá, Colombia',
        quote: 'Fusiona ritmos andinos con electrónica experimental.',
        initials: 'MR'
      },
      {
        name: 'LUNA OSPINA',
        discipline: 'Fotógrafa',
        city: 'Cali, Colombia',
        quote: 'Captura la identidad latinoamericana con lente poética.',
        initials: 'LO'
      }
    ],
    en: [
      {
        name: 'VALENTINA CRUZ',
        discipline: 'Painter & Muralist',
        city: 'Medellín, Colombia',
        quote: 'Her art transforms urban spaces into visual narratives.',
        initials: 'VC'
      },
      {
        name: 'MATEO RIVERA',
        discipline: 'Musician & Producer',
        city: 'Bogotá, Colombia',
        quote: 'Fusing Andean rhythms with experimental electronics.',
        initials: 'MR'
      },
      {
        name: 'LUNA OSPINA',
        discipline: 'Photographer',
        city: 'Cali, Colombia',
        quote: 'Capturing Latin identity through a poetic lens.',
        initials: 'LO'
      }
    ]
  },
  deportistas: {
    es: [
      {
        name: 'SEBASTIÁN MORA',
        discipline: 'Piloto de Karting',
        city: 'Pasto, Nariño',
        quote: 'Velocidad con propósito, representando el sur de Colombia.',
        initials: 'SM'
      },
      {
        name: 'DANIELA FLÓREZ',
        discipline: 'Ciclista de Montaña',
        city: 'Medellín',
        quote: 'Conquistando cimas con disciplina y pasión.',
        initials: 'DF'
      },
      {
        name: 'ANDRÉS NAVIA',
        discipline: 'Skater Profesional',
        city: 'Cali',
        quote: 'Cultura urbana en cada truco.',
        initials: 'AN'
      }
    ],
    en: [
      {
        name: 'SEBASTIÁN MORA',
        discipline: 'Karting Pilot',
        city: 'Pasto, Nariño',
        quote: 'Speed with purpose, representing southern Colombia.',
        initials: 'SM'
      },
      {
        name: 'DANIELA FLÓREZ',
        discipline: 'Mountain Cyclist',
        city: 'Medellín',
        quote: 'Conquering peaks with discipline and passion.',
        initials: 'DF'
      },
      {
        name: 'ANDRÉS NAVIA',
        discipline: 'Professional Skater',
        city: 'Cali',
        quote: 'Urban culture in every trick.',
        initials: 'AN'
      }
    ]
  },
  modelos: {
    es: [
      {
        name: 'ISABELLA TORRES',
        discipline: 'Modelo Editorial',
        city: 'Bogotá',
        quote: 'Elegancia que cuenta historias.',
        initials: 'IT'
      },
      {
        name: 'CAMILO RÍOS',
        discipline: 'Modelo Comercial',
        city: 'Barranquilla',
        quote: 'Versatilidad y autenticidad en cada toma.',
        initials: 'CR'
      },
      {
        name: 'SOFÍA GUERRERO',
        discipline: 'Modelo Alternativa',
        city: 'Pasto, Nariño',
        quote: 'Rompiendo estereotipos con cada proyecto.',
        initials: 'SG'
      }
    ],
    en: [
      {
        name: 'ISABELLA TORRES',
        discipline: 'Editorial Model',
        city: 'Bogotá',
        quote: 'Elegance that tells stories.',
        initials: 'IT'
      },
      {
        name: 'CAMILO RÍOS',
        discipline: 'Commercial Model',
        city: 'Barranquilla',
        quote: 'Versatility and authenticity in every shot.',
        initials: 'CR'
      },
      {
        name: 'SOFÍA GUERRERO',
        discipline: 'Alternative Model',
        city: 'Pasto, Nariño',
        quote: 'Breaking stereotypes with every project.',
        initials: 'SG'
      }
    ]
  }
}

interface AmbassadorsProps {
  theme: 'dark' | 'light' | 'bw'
  lang: 'es' | 'en'
}

export default function Ambassadors({ theme, lang }: AmbassadorsProps) {
  const [activeTab, setActiveTab] = useState<AmbassadorCategory>('artistas')

  const textColor = theme === 'dark' ? 'text-white' : 'text-black'
  const mutedColor = theme === 'dark' ? 'text-white/60' : 'text-black/60'
  const borderColor = theme === 'dark' ? 'border-white/10' : 'border-black/10'

  const tabs: { value: AmbassadorCategory; labelEs: string; labelEn: string }[] = [
    { value: 'artistas', labelEs: 'Artistas', labelEn: 'Artists' },
    { value: 'deportistas', labelEs: 'Deportistas', labelEn: 'Athletes' },
    { value: 'modelos', labelEs: 'Modelos', labelEn: 'Models' }
  ]

  const currentData = ambassadorsData[activeTab][lang]

  return (
    <section id="embajadores" className="py-24 px-6 md:px-12">
      {/* Header */}
      <div className="max-w-4xl mx-auto mb-16">
        <div className={`font-mono text-[10px] tracking-widest uppercase ${mutedColor} mb-4`}>
          BENARION / {lang === 'es' ? 'EMBAJADORES' : 'AMBASSADORS'}
        </div>
        <h2 className={`font-serif italic text-5xl md:text-6xl ${textColor} mb-6`}>
          {lang === 'es' ? 'EMBAJADORES' : 'AMBASSADORS'}
        </h2>
        <p className={`font-serif italic text-lg ${mutedColor} leading-relaxed`}>
          {lang === 'es' 
            ? 'Personas que representan nuestra esencia' 
            : 'People who represent our essence'}
        </p>
      </div>

      {/* Tabs */}
      <div className={`flex gap-8 mb-16 border-b ${borderColor} overflow-x-auto pb-4`}>
        {tabs.map(tab => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={`font-mono text-sm tracking-widest uppercase whitespace-nowrap transition-all duration-300 pb-2 ${
              activeTab === tab.value
                ? 'border-b-2 border-purple text-purple'
                : `${mutedColor} hover:${textColor}`
            }`}
            data-hover
          >
            {lang === 'es' ? tab.labelEs : tab.labelEn}
          </button>
        ))}
      </div>

      {/* Ambassador Grid */}
      <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 transition-opacity duration-300`}>
        {currentData.map(ambassador => (
          <AmbassadorCard
            key={ambassador.initials}
            name={ambassador.name}
            discipline={ambassador.discipline}
            city={ambassador.city}
            quote={ambassador.quote}
            initials={ambassador.initials}
            theme={theme}
            lang={lang}
          />
        ))}
      </div>
    </section>
  )
}
