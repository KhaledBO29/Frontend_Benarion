'use client'

import { useState } from 'react'

interface CollaborationCardProps {
  name: string
  category: string
  city: string
  description: string
  icon: string
  theme: 'dark' | 'light' | 'bw'
  lang: 'es' | 'en'
}

function CollaborationCard({ 
  name, 
  category, 
  city, 
  description, 
  icon,
  theme,
  lang
}: CollaborationCardProps) {
  const bgCard = theme === 'dark' ? 'bg-black' : theme === 'light' ? 'bg-white' : 'bg-white'
  const textColor = theme === 'dark' ? 'text-white' : 'text-black'
  const mutedColor = theme === 'dark' ? 'text-white/60' : 'text-black/60'
  const borderColor = theme === 'dark' ? 'border-white/10' : 'border-black/10'

  return (
    <div className={`group p-8 border ${borderColor} hover:border-purple/60 transition-all duration-300 ${bgCard} hover:bg-purple/5`}>
      {/* Icon */}
      <div className="text-4xl text-center mb-6 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>

      {/* Name */}
      <h3 className={`font-serif italic text-xl text-center mb-2 ${textColor}`}>{name}</h3>

      {/* Category badge */}
      <div className="flex justify-center mb-2">
        <span className={`font-mono text-[9px] tracking-widest uppercase px-3 py-1 border ${borderColor} ${mutedColor}`}>
          {category}
        </span>
      </div>

      {/* City */}
      <p className="font-mono text-[10px] text-purple text-center mb-6">{city}</p>

      {/* Description */}
      <p className={`font-serif italic text-sm text-center ${mutedColor} leading-relaxed border-t ${borderColor} pt-6`}>
        {description}
      </p>

      {/* CTA */}
      <div className="flex justify-center mt-6">
        <button className={`font-mono text-[9px] tracking-widest uppercase px-4 py-2 border ${borderColor} hover:border-purple hover:text-purple transition-all duration-200`} data-hover>
          {lang === 'es' ? 'CONOCER MÁS' : 'LEARN MORE'}
        </button>
      </div>
    </div>
  )
}

type CollaborationCategory = 'artistas' | 'espacios' | 'emprendimientos'

const collaborationsData = {
  artistas: {
    es: [
      {
        name: 'Colectivo Raíz',
        category: 'Arte Contemporáneo',
        city: 'Pasto, Nariño',
        description: 'Explorando la identidad nariñense a través del arte colectivo.',
        icon: '🎨'
      },
      {
        name: 'Estudio Vértice',
        category: 'Diseño Gráfico',
        city: 'Bogotá',
        description: 'Identidad visual con alma latina y lenguaje contemporáneo.',
        icon: '✦'
      },
      {
        name: 'La Galería del Sur',
        category: 'Plataforma Cultural',
        city: 'Ipiales',
        description: 'Plataforma para el arte emergente del sur de Colombia.',
        icon: '🖼'
      }
    ],
    en: [
      {
        name: 'Colectivo Raíz',
        category: 'Contemporary Art',
        city: 'Pasto, Nariño',
        description: 'Exploring Nariño\'s identity through collective art.',
        icon: '🎨'
      },
      {
        name: 'Estudio Vértice',
        category: 'Graphic Design',
        city: 'Bogotá',
        description: 'Visual identity with Latin soul and contemporary language.',
        icon: '✦'
      },
      {
        name: 'La Galería del Sur',
        category: 'Cultural Platform',
        city: 'Ipiales',
        description: 'Platform for emerging art from southern Colombia.',
        icon: '🖼'
      }
    ]
  },
  espacios: {
    es: [
      {
        name: 'Galería Nómada',
        category: 'Arte Urbano',
        city: 'Medellín',
        description: 'Espacios efímeros que conectan arte y comunidad.',
        icon: '🏛'
      },
      {
        name: 'Casa Cromática',
        category: 'Muralismo',
        city: 'Cali',
        description: 'Color, forma e identidad latinoamericana en cada muro.',
        icon: '◈'
      },
      {
        name: 'Espacio Blanco',
        category: 'Arte Conceptual',
        city: 'Bogotá',
        description: 'Donde el concepto es la obra.',
        icon: '□'
      }
    ],
    en: [
      {
        name: 'Galería Nómada',
        category: 'Urban Art',
        city: 'Medellín',
        description: 'Ephemeral spaces connecting art and community.',
        icon: '🏛'
      },
      {
        name: 'Casa Cromática',
        category: 'Muralism',
        city: 'Cali',
        description: 'Color, form and Latin identity on every wall.',
        icon: '◈'
      },
      {
        name: 'Espacio Blanco',
        category: 'Conceptual Art',
        city: 'Bogotá',
        description: 'Where the concept is the work.',
        icon: '□'
      }
    ]
  },
  emprendimientos: {
    es: [
      {
        name: 'Tejidos del Pacífico',
        category: 'Moda Sostenible',
        city: 'Tumaco',
        description: 'Tradición ancestral y diseño contemporáneo fusionados.',
        icon: '🧵'
      },
      {
        name: 'Cacao Nariño',
        category: 'Gastronomía',
        city: 'Pasto',
        description: 'Del origen al paladar, con identidad nariñense.',
        icon: '◆'
      },
      {
        name: 'Norte Skate Co.',
        category: 'Cultura Urbana',
        city: 'Ipiales',
        description: 'Skate, arte y comunidad desde el sur.',
        icon: '▲'
      }
    ],
    en: [
      {
        name: 'Tejidos del Pacífico',
        category: 'Sustainable Fashion',
        city: 'Tumaco',
        description: 'Ancestral tradition fused with contemporary design.',
        icon: '🧵'
      },
      {
        name: 'Cacao Nariño',
        category: 'Gastronomy',
        city: 'Pasto',
        description: 'From origin to palate, with Nariño identity.',
        icon: '◆'
      },
      {
        name: 'Norte Skate Co.',
        category: 'Urban Culture',
        city: 'Ipiales',
        description: 'Skate, art and community from the south.',
        icon: '▲'
      }
    ]
  }
}

interface CollaborationsProps {
  theme: 'dark' | 'light' | 'bw'
  lang: 'es' | 'en'
}

export default function Collaborations({ theme, lang }: CollaborationsProps) {
  const [activeTab, setActiveTab] = useState<CollaborationCategory>('artistas')

  const textColor = theme === 'dark' ? 'text-white' : 'text-black'
  const mutedColor = theme === 'dark' ? 'text-white/60' : 'text-black/60'
  const borderColor = theme === 'dark' ? 'border-white/10' : 'border-black/10'

  const tabs: { value: CollaborationCategory; labelEs: string; labelEn: string }[] = [
    { value: 'artistas', labelEs: 'Artistas & Colectivos', labelEn: 'Artists & Collectives' },
    { value: 'espacios', labelEs: 'Casas de Arte', labelEn: 'Art Spaces' },
    { value: 'emprendimientos', labelEs: 'Emprendimientos', labelEn: 'Ventures' }
  ]

  const currentData = collaborationsData[activeTab][lang]

  return (
    <section id="colaboraciones" className="py-24 px-6 md:px-12">
      {/* Header */}
      <div className="max-w-4xl mx-auto mb-16">
        <div className={`font-mono text-[10px] tracking-widest uppercase ${mutedColor} mb-4`}>
          BENARION / {lang === 'es' ? 'COLABORACIONES' : 'COLLABORATIONS'}
        </div>
        <h2 className={`font-serif italic text-5xl md:text-6xl ${textColor} mb-6`}>
          {lang === 'es' ? 'COLABORACIONES' : 'COLLABORATIONS'}
        </h2>
        <p className={`font-serif italic text-lg ${mutedColor} leading-relaxed`}>
          {lang === 'es' 
            ? 'Creando juntos, creciendo juntos' 
            : 'Creating together, growing together'}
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

      {/* Collaboration Grid */}
      <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 transition-opacity duration-300`}>
        {currentData.map(collab => (
          <CollaborationCard
            key={collab.name}
            name={collab.name}
            category={collab.category}
            city={collab.city}
            description={collab.description}
            icon={collab.icon}
            theme={theme}
            lang={lang}
          />
        ))}
      </div>
    </section>
  )
}
