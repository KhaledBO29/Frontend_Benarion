'use client'

import { X, Minus, Plus, Trash2 } from 'lucide-react'
import { useCart, Currency } from '@/contexts/CartContext'

interface CartModalProps {
  isOpen: boolean
  onClose: () => void
  theme: 'dark' | 'light'
  lang: 'es' | 'en'
  onOpenPayments: () => void
}

export default function CartModal({ isOpen, onClose, theme, lang, onOpenPayments }: CartModalProps) {
  const { items, removeFromCart, updateQuantity, getTotal, getItemPrice, formatPrice, clearCart } = useCart()

  const textColor = theme === 'dark' ? 'text-white' : 'text-black'
  const mutedColor = theme === 'dark' ? 'text-white/60' : 'text-black/60'
  const bgModal = theme === 'dark' ? 'bg-black' : 'bg-white'
  const borderColor = theme === 'dark' ? 'border-white/20' : 'border-black/20'
  const bgItem = theme === 'dark' ? 'bg-white/5' : 'bg-black/5'

  const copy = {
    es: {
      title: 'Tu Carrito',
      empty: 'Tu carrito esta vacio',
      remove: 'Eliminar',
      clear: 'Vaciar Carrito',
      subtotal: 'Subtotal',
      total: 'Total',
      checkout: 'Proceder al Pago',
      size: 'Talla',
      addedIn: 'Agregado en',
      priceIn: 'Precio en'
    },
    en: {
      title: 'Your Cart',
      empty: 'Your cart is empty',
      remove: 'Remove',
      clear: 'Clear Cart',
      subtotal: 'Subtotal',
      total: 'Total',
      checkout: 'Proceed to Checkout',
      size: 'Size',
      addedIn: 'Added in',
      priceIn: 'Price in'
    }
  }
  const t = copy[lang]

  const totals = getTotal()

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100]" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      
      <div 
        className={`absolute right-0 top-0 h-full w-full max-w-lg ${bgModal} border-l-2 border-purple overflow-hidden flex flex-col`}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className={`flex items-center justify-between p-6 border-b ${borderColor}`}>
          <h2 className={`font-serif italic text-2xl ${textColor}`}>{t.title}</h2>
          <button onClick={onClose} className={`${mutedColor} hover:text-purple transition-colors`}>
            <X size={24} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className={mutedColor}>
                <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" fill="currentColor"/>
              </svg>
              <p className={`mt-4 font-mono text-sm ${mutedColor}`}>{t.empty}</p>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item, index) => {
                const prices = getItemPrice(item.price)
                return (
                  <div key={`${item.id}-${item.size}-${index}`} className={`${bgItem} p-4 border ${borderColor}`}>
                    <div className="flex gap-4">
                      {/* Image */}
                      <div className="w-24 h-32 flex-shrink-0 overflow-hidden">
                        <img src={item.image} alt={item.name[lang]} className="w-full h-full object-cover" />
                      </div>
                      
                      {/* Info */}
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className={`font-sans text-sm ${textColor}`}>{item.name[lang]}</h3>
                            {item.size && (
                              <p className={`font-mono text-[10px] ${mutedColor} mt-1`}>{t.size}: {item.size}</p>
                            )}
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.id, item.size)}
                            className={`${mutedColor} hover:text-red-500 transition-colors`}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>

                        {/* Price in all currencies */}
                        <div className={`mt-3 space-y-1`}>
                          <div className="flex items-center gap-2">
                            <span className={`font-mono text-xs font-bold ${item.addedCurrency === 'USD' ? 'text-purple' : textColor}`}>
                              {formatPrice(prices.usd, 'USD')}
                            </span>
                            {item.addedCurrency === 'USD' && (
                              <span className="font-mono text-[8px] text-purple uppercase">({t.addedIn})</span>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`font-mono text-xs ${item.addedCurrency === 'EUR' ? 'text-purple font-bold' : mutedColor}`}>
                              {formatPrice(prices.eur, 'EUR')}
                            </span>
                            {item.addedCurrency === 'EUR' && (
                              <span className="font-mono text-[8px] text-purple uppercase">({t.addedIn})</span>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`font-mono text-xs ${item.addedCurrency === 'COP' ? 'text-purple font-bold' : mutedColor}`}>
                              {formatPrice(prices.cop, 'COP')}
                            </span>
                            {item.addedCurrency === 'COP' && (
                              <span className="font-mono text-[8px] text-purple uppercase">({t.addedIn})</span>
                            )}
                          </div>
                        </div>

                        {/* Quantity */}
                        <div className="flex items-center gap-3 mt-3">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1, item.size)}
                            className={`w-7 h-7 border ${borderColor} flex items-center justify-center ${mutedColor} hover:border-purple hover:text-purple transition-colors`}
                          >
                            <Minus size={12} />
                          </button>
                          <span className={`font-mono text-sm ${textColor} w-6 text-center`}>{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1, item.size)}
                            className={`w-7 h-7 border ${borderColor} flex items-center justify-center ${mutedColor} hover:border-purple hover:text-purple transition-colors`}
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className={`p-6 border-t ${borderColor}`}>
            {/* Totals in all currencies */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center justify-between">
                <span className={`font-mono text-sm ${mutedColor}`}>{t.total} USD:</span>
                <span className={`font-mono text-lg font-bold ${textColor}`}>{formatPrice(totals.usd, 'USD')}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className={`font-mono text-sm ${mutedColor}`}>{t.total} EUR:</span>
                <span className={`font-mono text-lg font-bold ${textColor}`}>{formatPrice(totals.eur, 'EUR')}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className={`font-mono text-sm ${mutedColor}`}>{t.total} COP:</span>
                <span className={`font-mono text-lg font-bold ${textColor}`}>{formatPrice(totals.cop, 'COP')}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <button 
                onClick={onOpenPayments}
                className="w-full py-4 bg-purple text-white font-mono text-xs tracking-[0.2em] uppercase hover:bg-purple-light transition-colors"
              >
                {t.checkout}
              </button>
              <button 
                onClick={clearCart}
                className={`w-full py-3 border ${borderColor} ${mutedColor} font-mono text-xs tracking-widest uppercase hover:border-red-500 hover:text-red-500 transition-colors`}
              >
                {t.clear}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
