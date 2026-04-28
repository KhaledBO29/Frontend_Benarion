'use client'

import { useEffect, useState, useRef } from 'react'
import { ShoppingBag, Search, DollarSign } from 'lucide-react'
import { useCart, Currency } from '@/contexts/CartContext'

interface NavbarProps {
  onMenuOpen: () => void
  theme: 'dark' | 'light' | 'bw'
  lang: 'es' | 'en'
  onThemeToggle: () => void
  onLangToggle: () => void
  onCartOpen: () => void
}

export default function Navbar({ 
  onMenuOpen, 
  theme, 
  lang,
  onThemeToggle,
  onLangToggle,
  onCartOpen
}: NavbarProps) {
  const [visible, setVisible] = useState(true)
  const [atTop, setAtTop] = useState(true)
  const [currencyOpen, setCurrencyOpen] = useState(false)
  const lastScrollY = useRef(0)
  const { currency, setCurrency, cartCount } = useCart()

  const textColor = theme === 'dark' ? 'text-white' : 'text-black'
  const mutedColor = theme === 'dark' ? 'text-white/60' : 'text-black/60'
  const bgNav = theme === 'dark' ? 'bg-black/95' : 'bg-white/95'
  const borderNav = theme === 'dark' ? 'border-white/10' : 'border-black/10'
  const logoFilter = theme === 'dark' ? 'invert' : ''
  const bgDropdown = theme === 'dark' ? 'bg-black' : 'bg-white'
  const bgInputNav = theme === 'dark' ? 'bg-white/5' : 'bg-black/5'

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY
      setAtTop(currentY < 20)
      if (currentY < lastScrollY.current || currentY < 60) {
        setVisible(true)
      } else if (currentY > lastScrollY.current && currentY > 60) {
        setVisible(false)
      }
      lastScrollY.current = currentY
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const currencies: { value: Currency; label: string; symbol: string }[] = [
    { value: 'USD', label: 'USD', symbol: '$' },
    { value: 'EUR', label: 'EUR', symbol: '€' },
    { value: 'COP', label: 'COP', symbol: '$' },
  ]

  const currentCurrency = currencies.find(c => c.value === currency)

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ${
        visible ? 'translate-y-0' : '-translate-y-full'
      } ${atTop ? 'bg-transparent' : `${bgNav} backdrop-blur-sm border-b ${borderNav}`}`}
    >
      <nav className="flex items-center justify-between px-5 md:px-10 py-5">
        {/* Left: Burger + toggles */}
        <div className="flex items-center gap-6">
          <button
            onClick={onMenuOpen}
            className={`group flex flex-col gap-1.5 p-1 hover:opacity-60 transition-opacity ${textColor}`}
            aria-label="Open menu"
            data-hover
          >
            <span className={`block w-6 h-px ${theme === 'dark' ? 'bg-white' : 'bg-black'} transition-all duration-200 group-hover:w-8`} />
            <span className={`block w-4 h-px ${theme === 'dark' ? 'bg-white' : 'bg-black'} transition-all duration-200 group-hover:w-8`} />
          </button>
          
          {/* Theme & Lang toggles */}
          <div className={`hidden md:flex items-center gap-4 ${mutedColor}`}>
            <button 
              onClick={onThemeToggle}
              className="font-mono text-[10px] tracking-widest uppercase hover:opacity-100 transition-opacity"
              data-hover
            >
              {theme === 'dark' ? 'Light' : theme === 'light' ? 'B&W' : 'Dark'}
            </button>
            <span className="text-[8px]">/</span>
            <button 
              onClick={onLangToggle}
              className="font-mono text-[10px] tracking-widest uppercase hover:opacity-100 transition-opacity"
              data-hover
            >
              {lang === 'es' ? 'EN' : 'ES'}
            </button>
          </div>
        </div>

        {/* Center: Logo */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/BENAR%C3%8DON%281%29%281%29-Sjo8NVXEPD1fE3loJnOAOvGJe82C6u.png"
            alt="Benarion"
            className={`h-7 w-auto ${logoFilter} select-none`}
          />
        </div>

        {/* Right: Currency + Icons */}
        <div className={`flex items-center gap-4 ${textColor}`}>
          {/* Currency Selector */}
          <div className="relative">
            <button 
              onClick={() => setCurrencyOpen(!currencyOpen)}
              className={`flex items-center gap-1.5 px-2 py-1 border ${borderNav} hover:border-purple transition-colors`}
              data-hover
            >
              <DollarSign size={12} className="text-purple" />
              <span className="font-mono text-[10px] tracking-wider">{currentCurrency?.label}</span>
            </button>
            
            {currencyOpen && (
              <div className={`absolute top-full right-0 mt-2 ${bgDropdown} border-2 border-purple min-w-[100px] z-50`}>
                {currencies.map(curr => (
                  <button
                    key={curr.value}
                    onClick={() => {
                      setCurrency(curr.value)
                      setCurrencyOpen(false)
                    }}
                    className={`w-full px-4 py-2 font-mono text-[10px] tracking-wider text-left hover:bg-purple/20 transition-colors flex items-center justify-between ${
                      currency === curr.value ? 'bg-purple/10 text-purple' : textColor
                    }`}
                    data-hover
                  >
                    <span>{curr.symbol}</span>
                    <span>{curr.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button className="hover:text-purple transition-colors duration-200" aria-label="Search" data-hover>
            <Search size={18} strokeWidth={1.5} />
          </button>
          
          <button 
            onClick={onCartOpen}
            className="relative hover:text-purple transition-colors duration-200" 
            aria-label="Cart" 
            data-hover
          >
            <ShoppingBag size={18} strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-purple text-white font-mono text-[9px] flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </nav>
    </header>
  )
}
