'use client'

interface Props {
  theme: 'dark' | 'light'
  lang: 'es' | 'en'
}

export default function Footer({ theme, lang }: Props) {
  const bgColor = theme === 'dark' ? 'bg-black' : 'bg-white'
  const textColor = theme === 'dark' ? 'text-white' : 'text-black'
  const mutedColor = theme === 'dark' ? 'text-white/60' : 'text-black/60'
  const borderColor = theme === 'dark' ? 'border-white/10' : 'border-black/10'
  const logoFilter = theme === 'dark' ? 'invert' : ''

  const copy = {
    es: {
      newsletter: 'ACCESO A DROPS',
      placeholder: 'TU EMAIL',
      shop: 'TIENDA',
      shopItems: ['HOODIES', 'PANTALONES', 'CAMISETAS', 'ACCESORIOS', 'ARCHIVO'],
      info: 'INFO',
      infoItems: ['NOSOTROS', 'TIENDAS', 'CARRERAS', 'PRENSA'],
      support: 'SOPORTE',
      supportItems: ['ENVIOS', 'DEVOLUCIONES', 'GUIA DE TALLAS', 'CONTACTO'],
      brand: 'MARCA',
      storeOnline: 'TIENDA EN LINEA',
      units: 'UNIDADES',
      marquee: 'Benarion ✦ Est. 26 ✦ Lujo Urbano ✦ Drop 001 ✦',
      rights: '© 2026 BENARION. TODOS LOS DERECHOS RESERVADOS.',
      legal: ['PRIVACIDAD', 'TERMINOS', 'COOKIES']
    },
    en: {
      newsletter: 'GET DROP ACCESS',
      placeholder: 'YOUR EMAIL',
      shop: 'SHOP',
      shopItems: ['HOODIES', 'BOTTOMS', 'SHIRTS', 'ACCESSORIES', 'ARCHIVE'],
      info: 'INFO',
      infoItems: ['ABOUT', 'STOCKISTS', 'CAREERS', 'PRESS'],
      support: 'SUPPORT',
      supportItems: ['SHIPPING', 'RETURNS', 'SIZE GUIDE', 'CONTACT'],
      brand: 'BRAND',
      storeOnline: 'STORE ONLINE',
      units: 'UNITS',
      marquee: 'Benarion ✦ Est. 26 ✦ Urban Luxury ✦ Drop 001 ✦',
      rights: '© 2026 BENARION. ALL RIGHTS RESERVED.',
      legal: ['PRIVACY', 'TERMS', 'COOKIES']
    }
  }
  const t = copy[lang]

  return (
    <footer className={`${bgColor} border-t ${borderColor} px-5 md:px-10 py-16`}>
      {/* Top row */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-12">
        <div>
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/BENAR%C3%8DON%281%29%281%29-Sjo8NVXEPD1fE3loJnOAOvGJe82C6u.png"
            alt="Benarion"
            className={`h-12 w-auto mb-4 ${logoFilter}`}
          />
          <div className="h-px w-48 bg-purple mb-2" />
          <p className={`font-mono text-[10px] ${mutedColor} tracking-widest uppercase`}>
            URBAN LUXURY — EST. 26
          </p>
        </div>

        {/* Newsletter */}
        <div className="w-full md:w-80">
          <div className="flex items-center gap-2 mb-3">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3%20moradas%20pegadas%20estrellas%20%281%29%20%281%29-6djd3KHi2pOV4MuoXJIXAJ7MjEvEca.png"
              alt=""
              className="w-5 h-auto"
            />
            <p className={`font-mono text-[10px] ${mutedColor} tracking-widest uppercase`}>
              {t.newsletter}
            </p>
          </div>
          <div className={`flex border ${borderColor} hover:border-purple transition-colors duration-200`}>
            <input
              type="email"
              placeholder={t.placeholder}
              className={`flex-1 bg-transparent font-mono text-xs ${textColor} placeholder:${mutedColor} tracking-widest uppercase px-4 py-3 outline-none`}
            />
            <button className="font-mono text-[10px] tracking-widest uppercase px-4 py-3 bg-purple text-white hover:bg-purple-light transition-colors duration-200 shrink-0" data-hover>
              ✦
            </button>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className={`h-px ${theme === 'dark' ? 'bg-white/10' : 'bg-black/10'} mb-10`} />

      {/* Bottom grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
        <div>
          <p className={`font-mono text-[9px] ${mutedColor} tracking-widest uppercase mb-4`}>{t.shop}</p>
          <div className="space-y-2">
            {t.shopItems.map((item) => (
              <button key={item} className={`block font-mono text-xs ${mutedColor} hover:${textColor} transition-colors duration-200 uppercase tracking-wide`} data-hover>
                {item}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className={`font-mono text-[9px] ${mutedColor} tracking-widest uppercase mb-4`}>{t.info}</p>
          <div className="space-y-2">
            {t.infoItems.map((item) => (
              <button key={item} className={`block font-mono text-xs ${mutedColor} hover:${textColor} transition-colors duration-200 uppercase tracking-wide`} data-hover>
                {item}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className={`font-mono text-[9px] ${mutedColor} tracking-widest uppercase mb-4`}>{t.support}</p>
          <div className="space-y-2">
            {t.supportItems.map((item) => (
              <button key={item} className={`block font-mono text-xs ${mutedColor} hover:${textColor} transition-colors duration-200 uppercase tracking-wide`} data-hover>
                {item}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className={`font-mono text-[9px] ${mutedColor} tracking-widest uppercase mb-4`}>{t.brand}</p>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-purple animate-pulse" />
              <span className={`font-mono text-[9px] ${mutedColor} tracking-widest uppercase`}>{t.storeOnline}</span>
            </div>
            <p className={`font-mono text-[9px] ${mutedColor} tracking-widest uppercase`}>EST. 26</p>
            <p className={`font-mono text-[9px] ${mutedColor} tracking-widest uppercase`}>1 / 30 {t.units}</p>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className={`overflow-hidden border-t border-b ${borderColor} py-4 mb-10`}>
        <div className="flex animate-marquee whitespace-nowrap">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className={`font-sans italic text-4xl ${theme === 'dark' ? 'text-white/10' : 'text-black/10'} mx-8 shrink-0 select-none`}>
              {t.marquee}&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <p className={`font-mono text-[9px] ${mutedColor} tracking-widest uppercase`}>
          {t.rights}
        </p>
        <div className="flex items-center gap-6">
          {t.legal.map((item) => (
            <button key={item} className={`font-mono text-[9px] ${mutedColor} hover:${textColor} tracking-widest uppercase transition-colors duration-200`} data-hover>
              {item}
            </button>
          ))}
        </div>
      </div>
    </footer>
  )
}
