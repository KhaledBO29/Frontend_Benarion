'use client'

import { X, Instagram, ArrowUpRight, Crown } from 'lucide-react'
import { useEffect } from 'react'

interface SidebarMenuProps {
  open: boolean
  onClose: () => void
  theme: 'dark' | 'light'
  lang: 'es' | 'en'
  onOpenVIP?: () => void
}

const categories = {
  es: [
    { label: 'Hoodies', count: '04' },
    { label: 'Pantalones', count: '02' },
    { label: 'Camisetas', count: '03' },
    { label: 'Accesorios', count: '05' },
    { label: 'Archivo', count: '∞' },
  ],
  en: [
    { label: 'Hoodies', count: '04' },
    { label: 'Bottoms', count: '02' },
    { label: 'Shirts', count: '03' },
    { label: 'Accessories', count: '05' },
    { label: 'Archive', count: '∞' },
  ]
}

const links = {
  es: [
    { label: 'NOSOTROS', href: '#nosotros' },
    { label: 'EMBAJADORES', href: '#embajadores' },
    { label: 'COLABORACIONES', href: '#colaboraciones' },
    { label: 'CONTACTO', href: '#contacto' },
    { label: 'TIENDAS', href: '#tiendas' },
    { label: 'GUIA DE TALLAS', href: '#guia' }
  ],
  en: [
    { label: 'ABOUT', href: '#nosotros' },
    { label: 'AMBASSADORS', href: '#embajadores' },
    { label: 'COLLABORATIONS', href: '#colaboraciones' },
    { label: 'CONTACT', href: '#contacto' },
    { label: 'STOCKISTS', href: '#tiendas' },
    { label: 'SIZE GUIDE', href: '#guia' }
  ]
}

export default function SidebarMenu({ open, onClose, theme, lang, onOpenVIP }: SidebarMenuProps) {
  const bgColor = theme === 'dark' ? 'bg-black' : 'bg-white'
  const textColor = theme === 'dark' ? 'text-white' : 'text-black'
  const mutedColor = theme === 'dark' ? 'text-white/60' : 'text-black/60'
  const borderColor = theme === 'dark' ? 'border-white/10' : 'border-black/10'
  const hoverBg = theme === 'dark' ? 'hover:bg-white/5' : 'hover:bg-black/5'
  const logoFilter = theme === 'dark' ? 'invert' : ''

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [open])

  const handleNavClick = (href: string) => {
    onClose()
    setTimeout(() => {
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }, 300)
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[60] ${theme === 'dark' ? 'bg-black/80' : 'bg-white/80'} backdrop-blur-sm transition-opacity duration-300 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className={`fixed top-0 left-0 bottom-0 z-[70] w-full max-w-sm ${bgColor} border-r ${borderColor} flex flex-col transition-transform duration-500 ease-in-out ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className={`flex items-center justify-between px-8 py-7 border-b ${borderColor}`}>
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/BENAR%C3%8DON%281%29%281%29-Sjo8NVXEPD1fE3loJnOAOvGJe82C6u.png"
            alt="Benarion"
            className={`h-6 w-auto ${logoFilter}`}
          />
          <button
            onClick={onClose}
            className={`${mutedColor} hover:${textColor} transition-colors duration-200`}
            aria-label="Close menu"
            data-hover
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* Status bar */}
        <div className={`px-8 py-3 ${hoverBg} border-b ${borderColor}`}>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-purple animate-pulse" />
            <span className={`font-mono text-[9px] ${mutedColor} tracking-widest uppercase`}>
              {lang === 'es' ? 'TIENDA ACTIVA — EST. 26' : 'STORE ACTIVE — EST. 26'}
            </span>
          </div>
        </div>

        {/* Categories */}
        <div className="flex-1 overflow-y-auto">
          <div className="px-8 pt-8 pb-4">
            <span className={`font-mono text-[9px] ${mutedColor} tracking-widest uppercase`}>
              {lang === 'es' ? 'TIENDA' : 'SHOP'}
            </span>
          </div>
          <nav>
            {categories[lang].map((cat) => (
              <button
                key={cat.label}
                className={`group w-full flex items-center justify-between px-8 py-4 border-b ${borderColor} ${hoverBg} hover:border-purple transition-all duration-200`}
                data-hover
              >
                <span className={`font-serif italic text-3xl ${textColor} group-hover:text-purple transition-colors duration-200`}>
                  {cat.label}
                </span>
                <div className="flex items-center gap-3">
                  <span className={`font-mono text-[10px] ${mutedColor} tracking-widest`}>
                    {cat.count}
                  </span>
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.5}
                    className={`${mutedColor} group-hover:text-purple transition-colors duration-200`}
                  />
                </div>
              </button>
            ))}
          </nav>

          {/* VIP Dashboard Button */}
          <div className="px-8 pt-8 pb-4">
            <span className={`font-mono text-[9px] ${mutedColor} tracking-widest uppercase`}>
              {lang === 'es' ? 'EXCLUSIVO' : 'EXCLUSIVE'}
            </span>
          </div>
          <button
            onClick={onOpenVIP}
            className={`group w-full flex items-center justify-between px-8 py-4 border-b ${borderColor} bg-purple/10 hover:bg-purple/20 transition-all duration-200`}
            data-hover
          >
            <div className="flex items-center gap-3">
              <Crown size={20} className="text-purple" />
              <span className={`font-serif italic text-2xl text-purple`}>
                {lang === 'es' ? 'Tablero VIP' : 'VIP Dashboard'}
              </span>
            </div>
            <ArrowUpRight
              size={14}
              strokeWidth={1.5}
              className="text-purple"
            />
          </button>

          {/* Secondary links */}
          <div className="px-8 pt-8 pb-2">
            <span className={`font-mono text-[9px] ${mutedColor} tracking-widest uppercase`}>
              NAVEGACIÓN
            </span>
          </div>
          <div className="px-8 space-y-3 pb-8">
            {links[lang].map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className={`block font-mono text-xs ${mutedColor} tracking-widest uppercase hover:${textColor} transition-colors duration-200`}
                data-hover
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className={`px-8 py-6 border-t ${borderColor}`}>
          <div className="flex items-center gap-5 mb-4">
            <a href="#" className={`${mutedColor} hover:text-purple transition-colors duration-200`} aria-label="Instagram" data-hover>
              <Instagram size={16} strokeWidth={1.5} />
            </a>
          </div>
          <p className={`font-mono text-[9px] ${mutedColor} tracking-widest uppercase`}>
            © BENARION EST. 26
          </p>
        </div>
      </div>
    </>
  )
}
