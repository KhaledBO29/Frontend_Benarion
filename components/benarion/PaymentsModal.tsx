'use client'

import { X, Shield, CreditCard, Building2, Smartphone, Globe } from 'lucide-react'

interface PaymentsModalProps {
  isOpen: boolean
  onClose: () => void
  theme: 'dark' | 'light'
  lang: 'es' | 'en'
}

const paymentMethods = {
  cards: [
    { id: 'visa', name: 'VISA', premium: true },
    { id: 'mastercard', name: 'Mastercard', premium: true },
    { id: 'amex', name: 'American Express', premium: true },
    { id: 'diners', name: 'Diners Club', premium: true },
    { id: 'discover', name: 'Discover', premium: false },
    { id: 'jcb', name: 'JCB', premium: false },
  ],
  digital: [
    { id: 'paypal', name: 'PayPal', premium: true },
    { id: 'applepay', name: 'Apple Pay', premium: true },
    { id: 'googlepay', name: 'Google Pay', premium: true },
    { id: 'samsungpay', name: 'Samsung Pay', premium: false },
  ],
  banks_co: [
    { id: 'bancolombia', name: 'Bancolombia', premium: true },
    { id: 'davivienda', name: 'Davivienda', premium: true },
    { id: 'bbva', name: 'BBVA', premium: true },
    { id: 'banco-bogota', name: 'Banco de Bogota', premium: true },
    { id: 'banco-occidente', name: 'Banco de Occidente', premium: false },
    { id: 'banco-popular', name: 'Banco Popular', premium: false },
    { id: 'scotiabank', name: 'Scotiabank Colpatria', premium: false },
    { id: 'itau', name: 'Banco Itau', premium: false },
    { id: 'av-villas', name: 'AV Villas', premium: false },
    { id: 'banco-caja-social', name: 'Banco Caja Social', premium: false },
  ],
  pse: [
    { id: 'pse', name: 'PSE', premium: true },
    { id: 'nequi', name: 'Nequi', premium: true },
    { id: 'daviplata', name: 'Daviplata', premium: true },
    { id: 'efecty', name: 'Efecty', premium: false },
    { id: 'baloto', name: 'Baloto', premium: false },
  ],
  international: [
    { id: 'stripe', name: 'Stripe', premium: true },
    { id: 'klarna', name: 'Klarna', premium: true },
    { id: 'afterpay', name: 'Afterpay', premium: false },
    { id: 'affirm', name: 'Affirm', premium: false },
  ],
  crypto: [
    { id: 'bitcoin', name: 'Bitcoin', premium: true },
    { id: 'ethereum', name: 'Ethereum', premium: true },
    { id: 'usdt', name: 'USDT', premium: false },
  ]
}

export default function PaymentsModal({ isOpen, onClose, theme, lang }: PaymentsModalProps) {
  const textColor = theme === 'dark' ? 'text-white' : 'text-black'
  const mutedColor = theme === 'dark' ? 'text-white/60' : 'text-black/60'
  const bgModal = theme === 'dark' ? 'bg-black' : 'bg-white'
  const borderColor = theme === 'dark' ? 'border-white/20' : 'border-black/20'
  const bgSection = theme === 'dark' ? 'bg-white/5' : 'bg-black/5'

  const copy = {
    es: {
      title: 'Metodos de Pago',
      subtitle: 'Pagos 100% seguros con encriptacion SSL',
      cards: 'Tarjetas de Credito/Debito',
      digital: 'Billeteras Digitales',
      banks: 'Bancos Colombianos',
      pse: 'Pagos en Linea Colombia',
      international: 'Pagos Internacionales',
      crypto: 'Criptomonedas',
      premium: 'Premium',
      secure: 'Pago Seguro',
      encrypted: 'Encriptado SSL 256-bit',
      close: 'Cerrar'
    },
    en: {
      title: 'Payment Methods',
      subtitle: '100% secure payments with SSL encryption',
      cards: 'Credit/Debit Cards',
      digital: 'Digital Wallets',
      banks: 'Colombian Banks',
      pse: 'Colombia Online Payments',
      international: 'International Payments',
      crypto: 'Cryptocurrencies',
      premium: 'Premium',
      secure: 'Secure Payment',
      encrypted: 'SSL 256-bit Encrypted',
      close: 'Close'
    }
  }
  const t = copy[lang]

  if (!isOpen) return null

  const renderSection = (title: string, methods: typeof paymentMethods.cards, icon: React.ReactNode) => (
    <div className={`${bgSection} p-4 border ${borderColor}`}>
      <div className="flex items-center gap-2 mb-4">
        {icon}
        <h3 className={`font-mono text-xs tracking-widest uppercase ${textColor}`}>{title}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {methods.map(method => (
          <div 
            key={method.id}
            className={`px-3 py-2 border ${method.premium ? 'border-purple bg-purple/10' : borderColor} flex items-center gap-2`}
          >
            <span className={`font-mono text-[10px] tracking-wider ${textColor}`}>{method.name}</span>
            {method.premium && (
              <span className="font-mono text-[7px] tracking-wider text-purple uppercase">{t.premium}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <div className="fixed inset-0 z-[110]" onClick={onClose}>
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      
      <div className="absolute inset-0 flex items-center justify-center p-4 overflow-y-auto">
        <div 
          className={`w-full max-w-3xl ${bgModal} border-2 border-purple`}
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div className={`p-6 border-b ${borderColor}`}>
            <div className="flex items-center justify-between">
              <div>
                <h2 className={`font-serif italic text-2xl ${textColor}`}>{t.title}</h2>
                <p className={`font-mono text-[10px] tracking-wider ${mutedColor} mt-1`}>{t.subtitle}</p>
              </div>
              <button onClick={onClose} className={`${mutedColor} hover:text-purple transition-colors`}>
                <X size={24} />
              </button>
            </div>
            
            {/* Secure badge */}
            <div className="flex items-center gap-3 mt-4">
              <div className="flex items-center gap-2 px-3 py-2 bg-green-500/10 border border-green-500/50">
                <Shield size={14} className="text-green-500" />
                <span className="font-mono text-[10px] tracking-wider text-green-500 uppercase">{t.secure}</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 bg-purple/10 border border-purple/50">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-purple">
                  <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" fill="currentColor"/>
                </svg>
                <span className="font-mono text-[10px] tracking-wider text-purple uppercase">{t.encrypted}</span>
              </div>
            </div>
          </div>

          {/* Payment methods grid */}
          <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
            {renderSection(t.cards, paymentMethods.cards, <CreditCard size={16} className="text-purple" />)}
            {renderSection(t.digital, paymentMethods.digital, <Smartphone size={16} className="text-purple" />)}
            {renderSection(t.banks, paymentMethods.banks_co, <Building2 size={16} className="text-purple" />)}
            {renderSection(t.pse, paymentMethods.pse, <Globe size={16} className="text-purple" />)}
            {renderSection(t.international, paymentMethods.international, <Globe size={16} className="text-purple" />)}
            {renderSection(t.crypto, paymentMethods.crypto, 
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-purple">
                <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" fill="currentColor"/>
              </svg>
            )}
          </div>

          {/* Footer */}
          <div className={`p-6 border-t ${borderColor}`}>
            <button 
              onClick={onClose}
              className={`w-full py-4 border ${borderColor} ${mutedColor} font-mono text-xs tracking-[0.2em] uppercase hover:border-purple hover:text-purple transition-colors`}
            >
              {t.close}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
