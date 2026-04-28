'use client'

import { useState } from 'react'
import { ShoppingBag, Mail, MapPin, Check } from 'lucide-react'
import { useCart } from '@/contexts/CartContext'

interface Drop {
  id: string
  name: { es: string; en: string }
  tag: string
  limited?: string
  type: 'regular' | 'surprise' | 'reservation'
  products: {
    id: string
    name: { es: string; en: string }
    priceUSD: number
    image: string
    hoverImage?: string
  }[]
}

const drops: Drop[] = [
  {
    id: 'flame-collection',
    name: { es: 'Coleccion Llamas', en: 'Flame Collection' },
    tag: 'DROP 01',
    limited: '1/30',
    type: 'regular',
    products: [
      {
        id: 'crop-hoodie-purple',
        name: { es: 'Crop Hoodie Llamas Purpura', en: 'Purple Flame Crop Hoodie' },
        priceUSD: 189,
        image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/croptop%20muestra%20llamas-XXTyY6QZFJXMtlWTnootIoYthVQbPe.png',
        hoverImage: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/MODELO%201%20CROP%20TOP%201-NS2TjHvPX7kKwye4EMprLotDMjkfpv.png'
      }
    ]
  },
  {
    id: 'eyeball-drop',
    name: { es: 'Drop Invasion 2026', en: 'Invasion 2026 Drop' },
    tag: 'DROP 02',
    limited: '1/50',
    type: 'regular',
    products: [
      {
        id: 'eyeball-hoodie',
        name: { es: 'Hoodie Invasion 2026', en: 'Invasion 2026 Hoodie' },
        priceUSD: 210,
        image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/HOODIE%20GRIS%20A%20NEGRO%202026%20BENARION%20V1-Do09HSGS2yRJ1acKmqVLG5m59EUW2U.png'
      }
    ]
  },
  {
    id: 'retro-rugby',
    name: { es: 'Coleccion Retro', en: 'Retro Collection' },
    tag: 'DROP 03',
    type: 'regular',
    products: [
      {
        id: 'rugby-shirt',
        name: { es: 'Camiseta Rugby Retro', en: 'Retro Rugby Shirt' },
        priceUSD: 145,
        image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/RETRO%20B1-annPE8pkOlbZePWcIdk1xy83zteWG5.png',
        hoverImage: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Conjunto%201%20Stock-4B04Lv9GpuYKgn6yhiCBjWRre4be0y.png'
      },
      {
        id: 'star-jeans',
        name: { es: 'Jeans Estrellas Benarion', en: 'Benarion Star Jeans' },
        priceUSD: 185,
        image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Conjunto%201%20Stock%20V2-JYy22LrzWfrPAqlPQGK2bUwv1e4F1r.png'
      }
    ]
  },
  {
    id: 'gangsta-tee',
    name: { es: 'Camiseta Gangsta', en: 'Gangsta Tee' },
    tag: 'DROP 04',
    type: 'regular',
    products: [
      {
        id: 'gangsta-burgundy',
        name: { es: 'Camiseta Gangsta Burdeos', en: 'Burgundy Gangsta Tee' },
        priceUSD: 95,
        image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/MODELO%202%20CAMISETA%20GANSTA%204K-AZexXuLapJ21NffKWBU0EBHjuQoelz.png'
      }
    ]
  },
  {
    id: 'gorra-collection',
    name: { es: 'Gorras Signature', en: 'Signature Caps' },
    tag: 'DROP 05',
    type: 'regular',
    products: [
      {
        id: 'cap-embroidered',
        name: { es: 'Gorra Bordada Colombia', en: 'Colombia Embroidered Cap' },
        priceUSD: 65,
        image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/GORRA%20V1%20BORDADA-nUTiCTGtsUSF8dtrfO6wCKSemAWdzQ.png',
        hoverImage: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_en6zwaen6zwaen6z-zn9LUL5lTEuQguhkfuhK1YwewP9JmH.png'
      }
    ]
  },
  {
    id: 'conjunto-b1',
    name: { es: 'Conjunto B1', en: 'Set B1' },
    tag: 'DROP 06',
    limited: '1/25',
    type: 'regular',
    products: [
      {
        id: 'conjunto-b1-set',
        name: { es: 'Conjunto Rugby + Jeans Estrellas', en: 'Rugby + Star Jeans Set' },
        priceUSD: 157, // ~$650.000 COP
        image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Conjunto%201%20Stock-4B04Lv9GpuYKgn6yhiCBjWRre4be0y.png',
        hoverImage: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Conjunto%201%20Stock%20V2-JYy22LrzWfrPAqlPQGK2bUwv1e4F1r.png'
      }
    ]
  },
  {
    id: 'accessories',
    name: { es: 'Accesorios', en: 'Accessories' },
    tag: 'DROP 07',
    type: 'regular',
    products: [
      {
        id: 'money-clip',
        name: { es: 'Clip de Dinero Benarion', en: 'Benarion Money Clip' },
        priceUSD: 45,
        image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT_Image_13_nov_2025__21_43_35-removebg-preview-Zpcx0doYUv714TzGL3HHt0zg6BbHct.png'
      }
    ]
  },
  {
    id: 'surprise-drop',
    name: { es: 'Drop Sorpresa', en: 'Surprise Drop' },
    tag: 'SURPRISE',
    type: 'surprise',
    products: []
  },
  {
    id: 'reservation-drop',
    name: { es: 'Reservacion Anticipada', en: 'Early Reservation' },
    tag: 'RESERVE',
    type: 'reservation',
    products: []
  }
]

const countries = [
  { code: 'CO', name: { es: 'Colombia', en: 'Colombia' } },
  { code: 'US', name: { es: 'Estados Unidos', en: 'United States' } },
  { code: 'ES', name: { es: 'Espana', en: 'Spain' } },
  { code: 'MX', name: { es: 'Mexico', en: 'Mexico' } },
  { code: 'AR', name: { es: 'Argentina', en: 'Argentina' } },
  { code: 'CL', name: { es: 'Chile', en: 'Chile' } },
  { code: 'PE', name: { es: 'Peru', en: 'Peru' } },
  { code: 'EC', name: { es: 'Ecuador', en: 'Ecuador' } },
  { code: 'BR', name: { es: 'Brasil', en: 'Brazil' } },
  { code: 'DE', name: { es: 'Alemania', en: 'Germany' } },
  { code: 'FR', name: { es: 'Francia', en: 'France' } },
  { code: 'IT', name: { es: 'Italia', en: 'Italy' } },
  { code: 'UK', name: { es: 'Reino Unido', en: 'United Kingdom' } },
  { code: 'CA', name: { es: 'Canada', en: 'Canada' } },
  { code: 'OTHER', name: { es: 'Otro', en: 'Other' } },
]

interface Props {
  lang: 'es' | 'en'
  theme: 'dark' | 'light'
}

export default function DropsSection({ lang, theme }: Props) {
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null)
  const [addedToCart, setAddedToCart] = useState<string | null>(null)
  const [surpriseEmail, setSurpriseEmail] = useState('')
  const [surpriseCountry, setSurpriseCountry] = useState('')
  const [surpriseSubmitted, setSurpriseSubmitted] = useState(false)
  const [reserveEmail, setReserveEmail] = useState('')
  const [reserveCountry, setReserveCountry] = useState('')
  const [reserveSubmitted, setReserveSubmitted] = useState(false)
  
  const { addToCart, getItemPrice, formatPrice, currency } = useCart()

  const textColor = theme === 'dark' ? 'text-white' : 'text-black'
  const mutedColor = theme === 'dark' ? 'text-white/60' : 'text-black/60'
  const borderColor = theme === 'dark' ? 'border-white/10' : 'border-black/10'
  const bgHover = theme === 'dark' ? 'hover:bg-white/5' : 'hover:bg-black/5'
  const bgInput = theme === 'dark' ? 'bg-white/5' : 'bg-black/5'

  const copy = {
    es: { 
      title: 'Drops Exclusivos', 
      viewAll: 'Ver Todo', 
      limited: 'Limitado',
      add: 'Agregar',
      added: 'Agregado',
      surpriseTitle: 'Drop Sorpresa',
      surpriseDesc: 'Registrate para recibir notificaciones de drops exclusivos sin previo aviso',
      reserveTitle: 'Reservacion Anticipada',
      reserveDesc: 'Reserva tus prendas favoritas antes de que salgan al publico',
      email: 'Tu correo electronico',
      country: 'Pais',
      selectCountry: 'Selecciona tu pais',
      subscribe: 'Suscribirse',
      reserve: 'Reservar',
      thankYou: 'Gracias por suscribirte',
      reserved: 'Reservacion confirmada'
    },
    en: { 
      title: 'Exclusive Drops', 
      viewAll: 'View All', 
      limited: 'Limited',
      add: 'Add',
      added: 'Added',
      surpriseTitle: 'Surprise Drop',
      surpriseDesc: 'Sign up to receive notifications of exclusive drops without prior notice',
      reserveTitle: 'Early Reservation',
      reserveDesc: 'Reserve your favorite items before they go public',
      email: 'Your email',
      country: 'Country',
      selectCountry: 'Select your country',
      subscribe: 'Subscribe',
      reserve: 'Reserve',
      thankYou: 'Thank you for subscribing',
      reserved: 'Reservation confirmed'
    }
  }
  const t = copy[lang]

  const handleAddToCart = (product: Drop['products'][0]) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.priceUSD,
      image: product.image
    })
    setAddedToCart(product.id)
    setTimeout(() => setAddedToCart(null), 2000)
  }

  const handleSurpriseSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (surpriseEmail && surpriseCountry) {
      setSurpriseSubmitted(true)
    }
  }

  const handleReserveSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (reserveEmail && reserveCountry) {
      setReserveSubmitted(true)
    }
  }

  return (
    <section id="drops" className="py-24 px-6 md:px-12">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-16">
        <div className="flex items-end justify-between border-b border-current/10 pb-6">
          <div>
            <p className={`font-mono text-[10px] tracking-[0.4em] ${mutedColor} mb-2`}>
              BENARION
            </p>
            <h2 className={`font-serif italic text-3xl md:text-4xl ${textColor}`}>
              {t.title}
            </h2>
          </div>
          <button className={`font-mono text-xs tracking-widest ${mutedColor} hover:${textColor} transition-colors`} data-hover>
            {t.viewAll}
          </button>
        </div>
      </div>

      {/* Drops Grid */}
      <div className="max-w-7xl mx-auto space-y-20">
        {drops.filter(d => d.type === 'regular').map((drop) => (
          <div key={drop.id} className="group">
            {/* Drop Header */}
            <div className="flex items-center gap-4 mb-8">
              <span className={`font-mono text-[10px] tracking-[0.3em] px-3 py-1 border ${borderColor} ${mutedColor}`}>
                {drop.tag}
              </span>
              <h3 className={`font-serif italic text-xl md:text-2xl ${textColor}`}>
                {drop.name[lang]}
              </h3>
              {drop.limited && (
                <span className={`font-mono text-[10px] tracking-widest px-2 py-0.5 bg-purple/20 text-purple-light`}>
                  {drop.limited} — {t.limited}
                </span>
              )}
            </div>

            {/* Products */}
            <div className={`grid gap-6 ${
              drop.products.length === 1 
                ? 'grid-cols-1 md:grid-cols-2' 
                : drop.products.length === 2 
                  ? 'grid-cols-1 md:grid-cols-2' 
                  : 'grid-cols-1 md:grid-cols-3'
            }`}>
              {drop.products.map((product) => {
                const prices = getItemPrice(product.priceUSD)
                const isAdded = addedToCart === product.id
                
                return (
                  <div
                    key={product.id}
                    className={`relative group/product cursor-pointer ${bgHover} transition-colors p-4`}
                    onMouseEnter={() => setHoveredProduct(product.id)}
                    onMouseLeave={() => setHoveredProduct(null)}
                    data-hover
                  >
                    {/* Product Image */}
                    <div className="relative aspect-[3/4] overflow-hidden mb-4">
                      <img
                        src={
                          hoveredProduct === product.id && product.hoverImage
                            ? product.hoverImage
                            : product.image
                        }
                        alt={product.name[lang]}
                        className="w-full h-full object-cover object-center transition-all duration-500"
                      />
                      
                      {/* Quick add overlay */}
                      <div className={`absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover/product:opacity-100 transition-opacity duration-300`}>
                        <button 
                          onClick={() => handleAddToCart(product)}
                          className={`px-6 py-3 flex items-center gap-2 font-mono text-xs tracking-widest uppercase transition-all ${
                            isAdded 
                              ? 'bg-green-500 text-white' 
                              : 'bg-white text-black hover:bg-purple hover:text-white'
                          }`}
                          data-hover
                        >
                          {isAdded ? (
                            <>
                              <Check size={14} />
                              {t.added}
                            </>
                          ) : (
                            <>
                              <ShoppingBag size={14} />
                              {t.add}
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Product Info */}
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className={`font-sans text-sm ${textColor} mb-1`}>
                          {product.name[lang]}
                        </h4>
                        {/* Multi-currency prices */}
                        <div className="space-y-0.5">
                          <p className={`font-mono text-xs ${currency === 'USD' ? 'text-purple font-bold' : mutedColor}`}>
                            {formatPrice(prices.usd, 'USD')}
                          </p>
                          <p className={`font-mono text-[10px] ${currency === 'EUR' ? 'text-purple font-bold' : mutedColor}`}>
                            {formatPrice(prices.eur, 'EUR')}
                          </p>
                          <p className={`font-mono text-[10px] ${currency === 'COP' ? 'text-purple font-bold' : mutedColor}`}>
                            {formatPrice(prices.cop, 'COP')}
                          </p>
                        </div>
                      </div>
                      
                      {/* Star icon */}
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className={mutedColor}>
                        <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" fill="currentColor"/>
                      </svg>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ))}

        {/* Surprise Drop Section */}
        <div className={`p-8 border-2 border-purple ${bgInput}`}>
          <div className="flex items-center gap-4 mb-6">
            <span className="font-mono text-[10px] tracking-[0.3em] px-3 py-1 bg-purple text-white">
              SURPRISE
            </span>
            <h3 className={`font-serif italic text-xl md:text-2xl ${textColor}`}>
              {t.surpriseTitle}
            </h3>
          </div>
          
          <p className={`font-mono text-sm ${mutedColor} mb-6 max-w-xl`}>
            {t.surpriseDesc}
          </p>

          {surpriseSubmitted ? (
            <div className="flex items-center gap-3 text-green-500">
              <Check size={20} />
              <span className="font-mono text-sm">{t.thankYou}</span>
            </div>
          ) : (
            <form onSubmit={handleSurpriseSubmit} className="flex flex-col md:flex-row gap-4 max-w-2xl">
              <div className="flex-1 relative">
                <Mail size={16} className={`absolute left-3 top-1/2 -translate-y-1/2 ${mutedColor}`} />
                <input
                  type="email"
                  value={surpriseEmail}
                  onChange={(e) => setSurpriseEmail(e.target.value)}
                  placeholder={t.email}
                  className={`w-full pl-10 pr-4 py-3 ${bgInput} border ${borderColor} ${textColor} font-mono text-sm focus:border-purple outline-none transition-colors`}
                  required
                />
              </div>
              <div className="flex-1 relative">
                <MapPin size={16} className={`absolute left-3 top-1/2 -translate-y-1/2 ${mutedColor}`} />
                <select
                  value={surpriseCountry}
                  onChange={(e) => setSurpriseCountry(e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 ${bgInput} border ${borderColor} ${textColor} font-mono text-sm focus:border-purple outline-none transition-colors appearance-none`}
                  required
                >
                  <option value="">{t.selectCountry}</option>
                  {countries.map(c => (
                    <option key={c.code} value={c.code}>{c.name[lang]}</option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                className="px-8 py-3 bg-purple text-white font-mono text-xs tracking-widest uppercase hover:bg-purple-light transition-colors"
                data-hover
              >
                {t.subscribe}
              </button>
            </form>
          )}
        </div>

        {/* Reservation Section */}
        <div className={`p-8 border-2 border-green-500/50 ${bgInput}`}>
          <div className="flex items-center gap-4 mb-6">
            <span className="font-mono text-[10px] tracking-[0.3em] px-3 py-1 bg-green-500 text-white">
              RESERVE
            </span>
            <h3 className={`font-serif italic text-xl md:text-2xl ${textColor}`}>
              {t.reserveTitle}
            </h3>
          </div>
          
          <p className={`font-mono text-sm ${mutedColor} mb-6 max-w-xl`}>
            {t.reserveDesc}
          </p>

          {reserveSubmitted ? (
            <div className="flex items-center gap-3 text-green-500">
              <Check size={20} />
              <span className="font-mono text-sm">{t.reserved}</span>
            </div>
          ) : (
            <form onSubmit={handleReserveSubmit} className="flex flex-col md:flex-row gap-4 max-w-2xl">
              <div className="flex-1 relative">
                <Mail size={16} className={`absolute left-3 top-1/2 -translate-y-1/2 ${mutedColor}`} />
                <input
                  type="email"
                  value={reserveEmail}
                  onChange={(e) => setReserveEmail(e.target.value)}
                  placeholder={t.email}
                  className={`w-full pl-10 pr-4 py-3 ${bgInput} border ${borderColor} ${textColor} font-mono text-sm focus:border-green-500 outline-none transition-colors`}
                  required
                />
              </div>
              <div className="flex-1 relative">
                <MapPin size={16} className={`absolute left-3 top-1/2 -translate-y-1/2 ${mutedColor}`} />
                <select
                  value={reserveCountry}
                  onChange={(e) => setReserveCountry(e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 ${bgInput} border ${borderColor} ${textColor} font-mono text-sm focus:border-green-500 outline-none transition-colors appearance-none`}
                  required
                >
                  <option value="">{t.selectCountry}</option>
                  {countries.map(c => (
                    <option key={c.code} value={c.code}>{c.name[lang]}</option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                className="px-8 py-3 bg-green-500 text-white font-mono text-xs tracking-widest uppercase hover:bg-green-600 transition-colors"
                data-hover
              >
                {t.reserve}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
