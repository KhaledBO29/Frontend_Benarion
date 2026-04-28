'use client'

import Image from 'next/image'
import { Instagram, Music2, Youtube, MessageCircle, Mail, Send } from 'lucide-react'

interface Props {
  theme: 'dark' | 'light' | 'bw'
  lang: 'es' | 'en'
}

interface Member {
  name: string
  role: string
  age: string
  position: string
  study: string
  skills: string
  city: string
  experience: string
  image: string
}

const founders: { es: Member[]; en: Member[] } = {
  es: [
    {
      name: 'KHALED BENAVIDES',
      role: 'CEO DE BENARION',
      age: '22 años',
      position: 'Fundador',
      study: 'Estudiante de Ingeniería de Software',
      skills: 'Amante al arte, fotografía, filmmaker, diseñador',
      city: 'Ciudad de Pasto',
      experience: 'Ha trabajado con artistas, productores, streamers, modelos, empresas estatales y privadas',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/K-MkuyrklUiWEeu8LkmHxejzYgclWQmP.jpeg'
    },
    {
      name: 'DEYBER BENAVIDES',
      role: 'COO DE BENARION',
      age: '22 años',
      position: 'Cofundador',
      study: 'Fotógrafo, Filmmaker',
      skills: 'Comunicaciones',
      city: 'Ciudad de Pasto',
      experience: 'Ha trabajado con artistas, productores, streamers, modelos, empresas estatales y privadas',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/S-hEORgeP31gOHfJj7h7kPM7nlCHf6Zt.jpeg'
    }
  ],
  en: [
    {
      name: 'KHALED BENAVIDES',
      role: 'CEO OF BENARION',
      age: '22 years old',
      position: 'Founder',
      study: 'Software Engineering Student',
      skills: 'Art lover, photography, filmmaker, designer',
      city: 'Pasto City',
      experience: 'Has worked with artists, producers, streamers, models, public and private companies',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/K-MkuyrklUiWEeu8LkmHxejzYgclWQmP.jpeg'
    },
    {
      name: 'DEYBER BENAVIDES',
      role: 'COO OF BENARION',
      age: '22 years old',
      position: 'Co-founder',
      study: 'Photographer, Filmmaker',
      skills: 'Communications',
      city: 'Pasto City',
      experience: 'Has worked with artists, producers, streamers, models, public and private companies',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/S-hEORgeP31gOHfJj7h7kPM7nlCHf6Zt.jpeg'
    }
  ]
}

const team: { es: Member[]; en: Member[] } = {
  es: [
    {
      name: 'DANIELA ROJAS',
      role: 'COMMUNITY MANAGER',
      age: '21 años',
      position: 'Diseñadora & Comunicadora',
      study: 'Diseño Gráfico y Comunicación Social',
      skills: 'Diseño, fotografía, content creation, redes sociales',
      city: 'Ciudad de Pasto',
      experience: 'Experta en desarrollo de contenido y estrategia digital',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/D-51C3YNy4jb7kIHt7cGSwDbi3pUa6zI.jpeg'
    }
  ],
  en: [
    {
      name: 'DANIELA ROJAS',
      role: 'COMMUNITY MANAGER',
      age: '21 years old',
      position: 'Designer & Communicator',
      study: 'Graphic Design and Social Communication',
      skills: 'Design, photography, content creation, social media',
      city: 'Pasto City',
      experience: 'Expert in content development and digital strategy',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/D-51C3YNy4jb7kIHt7cGSwDbi3pUa6zI.jpeg'
    }
  ]
}

const socialChannels = [
  { icon: Instagram, label: '@benarion', href: 'https://instagram.com/benarion', name: 'Instagram' },
  { icon: Music2, label: '@benarion', href: 'https://tiktok.com/@benarion', name: 'TikTok' },
  { icon: Youtube, label: 'Benarion', href: 'https://youtube.com/@benarion', name: 'YouTube' },
  { icon: MessageCircle, label: 'WhatsApp', href: 'https://wa.me/573000000000', name: 'WhatsApp' },
  { icon: Mail, label: 'benarion@gmail.com', href: 'mailto:benarion@gmail.com', name: 'Email' },
  { icon: Send, label: '@benarion', href: 'https://t.me/benarion', name: 'Telegram' }
]

export default function About({ theme, lang }: Props) {
  const bgColor = theme === 'dark' ? 'bg-black' : theme === 'light' ? 'bg-white' : 'bg-white'
  const textColor = theme === 'dark' ? 'text-white' : theme === 'light' ? 'text-black' : 'text-black'
  const mutedColor = theme === 'dark' ? 'text-white/60' : theme === 'light' ? 'text-black/60' : 'text-black/60'
  const borderColor = theme === 'dark' ? 'border-white/10' : theme === 'light' ? 'border-black/10' : 'border-black/10'
  const hoverBg = theme === 'dark' ? 'hover:bg-white/5' : theme === 'light' ? 'hover:bg-black/5' : 'hover:bg-black/5'

  const memberData = lang === 'es' ? founders.es.concat(team.es) : founders.en.concat(team.en)

  return (
    <section className={`${bgColor} ${textColor} py-24 px-6 md:px-12`}>
      {/* Header */}
      <div className="max-w-4xl mx-auto mb-16">
        <div className={`font-mono text-[10px] tracking-widest uppercase ${mutedColor} mb-4`}>
          BENARION / {lang === 'es' ? 'NOSOTROS' : 'ABOUT'}
        </div>
        <h2 className={`font-serif italic text-5xl md:text-6xl mb-6`}>
          {lang === 'es' ? 'NOSOTROS' : 'ABOUT'}
        </h2>
        <p className={`font-serif italic text-lg ${mutedColor} leading-relaxed`}>
          {lang === 'es' 
            ? 'BENARION es una marca de lujo urbano y streetwear nacida en Pasto, Nariño, con la misión de llevar la identidad, cultura y espíritu de Colombia al mundo. Fusionamos arte, diseño y autenticidad en cada prenda.'
            : 'BENARION is a luxury urban and streetwear brand born in Pasto, Nariño, with the mission of taking Colombia\'s identity, culture and spirit to the world. We fuse art, design and authenticity in every garment.'}
        </p>
      </div>

      {/* Founders Section */}
      <div className="max-w-6xl mx-auto mb-20">
        <div className={`font-mono text-[9px] tracking-widest uppercase ${mutedColor} mb-12 text-center`}>
          {lang === 'es' ? 'FUNDADORES' : 'FOUNDERS'}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {founders[lang].map(member => (
            <div key={member.name} className={`group border ${borderColor} ${hoverBg} p-6 transition-all duration-300`}>
              {/* Photo */}
              <div className="relative h-80 mb-6 overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Info */}
              <h3 className={`font-serif italic text-2xl mb-2`}>{member.name}</h3>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-purple font-mono text-[9px] tracking-widest uppercase px-2 py-1 border border-purple/40">
                  {member.role}
                </span>
              </div>

              {/* Details */}
              <div className={`space-y-2 text-sm ${mutedColor} border-t ${borderColor} pt-4`}>
                <p><strong className={textColor}>{lang === 'es' ? 'Edad:' : 'Age:'}</strong> {member.age}</p>
                <p><strong className={textColor}>{lang === 'es' ? 'Posición:' : 'Position:'}</strong> {member.position}</p>
                <p><strong className={textColor}>{lang === 'es' ? 'Estudio:' : 'Study:'}</strong> {member.study}</p>
                <p><strong className={textColor}>{lang === 'es' ? 'Habilidades:' : 'Skills:'}</strong> {member.skills}</p>
                <p><strong className={textColor}>{lang === 'es' ? 'Ciudad:' : 'City:'}</strong> {member.city}</p>
                <p><strong className={textColor}>{lang === 'es' ? 'Experiencia:' : 'Experience:'}</strong> {member.experience}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Team Section */}
      <div className="max-w-6xl mx-auto mb-20">
        <div className={`font-mono text-[9px] tracking-widest uppercase ${mutedColor} mb-12 text-center`}>
          {lang === 'es' ? 'EQUIPO DE TRABAJO' : 'WORK TEAM'}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team[lang].map(member => (
            <div key={member.name} className={`group border ${borderColor} ${hoverBg} p-6 transition-all duration-300`}>
              {/* Photo */}
              <div className="relative h-80 mb-6 overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Info */}
              <h3 className={`font-serif italic text-2xl mb-2`}>{member.name}</h3>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-purple font-mono text-[9px] tracking-widest uppercase px-2 py-1 border border-purple/40">
                  {member.role}
                </span>
              </div>

              {/* Details */}
              <div className={`space-y-2 text-sm ${mutedColor} border-t ${borderColor} pt-4`}>
                <p><strong className={textColor}>{lang === 'es' ? 'Edad:' : 'Age:'}</strong> {member.age}</p>
                <p><strong className={textColor}>{lang === 'es' ? 'Posición:' : 'Position:'}</strong> {member.position}</p>
                <p><strong className={textColor}>{lang === 'es' ? 'Estudio:' : 'Study:'}</strong> {member.study}</p>
                <p><strong className={textColor}>{lang === 'es' ? 'Habilidades:' : 'Skills:'}</strong> {member.skills}</p>
                <p><strong className={textColor}>{lang === 'es' ? 'Ciudad:' : 'City:'}</strong> {member.city}</p>
                <p><strong className={textColor}>{lang === 'es' ? 'Experiencia:' : 'Experience:'}</strong> {member.experience}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Social Channels Section */}
      <div className="max-w-4xl mx-auto">
        <div className={`font-mono text-[9px] tracking-widest uppercase ${mutedColor} mb-8 text-center`}>
          — {lang === 'es' ? 'SÍGUENOS' : 'FOLLOW US'}
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {socialChannels.map(channel => {
            const Icon = channel.icon
            return (
              <a
                key={channel.name}
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`border ${borderColor} hover:border-purple px-4 py-2.5 flex items-center gap-2 font-mono text-[10px] tracking-wider uppercase hover:text-purple transition-all duration-200`}
                data-hover
              >
                <Icon size={14} strokeWidth={1.5} />
                <span>{channel.label}</span>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
