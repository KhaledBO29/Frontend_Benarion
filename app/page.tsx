'use client'

import { useState } from 'react'
import SplashScreen from '@/components/benarion/SplashScreen'
import Navbar from '@/components/benarion/Navbar'
import HeroSection from '@/components/benarion/HeroSection'
import DropsSection from '@/components/benarion/DropsSection'
import About from '@/components/benarion/About'
import ExpansionMap from '@/components/benarion/ExpansionMap'
import LifestyleStrip from '@/components/benarion/LifestyleStrip'
import Footer from '@/components/benarion/Footer'
import SidebarMenu from '@/components/benarion/SidebarMenu'
import CustomCursor from '@/components/benarion/CustomCursor'
import CartModal from '@/components/benarion/CartModal'
import PaymentsModal from '@/components/benarion/PaymentsModal'
import VIPDashboard from '@/components/benarion/VIPDashboard'
import { CartProvider } from '@/contexts/CartContext'
import Ambassadors from '@/components/benarion/Ambassadors'
import Collaborations from '@/components/benarion/Collaborations'
import ContactSection from '@/components/benarion/ContactSection'

type Theme = 'dark' | 'light' | 'bw'
type Lang = 'es' | 'en'

function HomeContent() {
  const [splashDone, setSplashDone] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [paymentsOpen, setPaymentsOpen] = useState(false)
  const [vipOpen, setVipOpen] = useState(false)
  const [theme, setTheme] = useState<Theme>('dark')
  const [lang, setLang] = useState<Lang>('es')

  const handleSplashComplete = (selectedTheme: Theme, selectedLang: Lang) => {
    setTheme(selectedTheme)
    setLang(selectedLang)
    setSplashDone(true)
  }

  const bgColor = theme === 'dark' ? 'bg-black' : theme === 'light' ? 'bg-white' : 'bg-white'
  const textColor = theme === 'dark' ? 'text-white' : theme === 'light' ? 'text-black' : 'text-black'

  return (
    <main className={`${bgColor} ${textColor} min-h-screen transition-colors duration-500 ${theme === 'bw' ? 'grayscale contrast-110' : ''}`}>
      {/* Custom star cursor */}
      <CustomCursor theme={theme} />

      {/* Splash screen with theme/lang selection */}
      {!splashDone && (
        <SplashScreen onComplete={handleSplashComplete} />
      )}

      {/* Sidebar nav */}
      <SidebarMenu 
        open={menuOpen} 
        onClose={() => setMenuOpen(false)} 
        theme={theme}
        lang={lang}
        onOpenVIP={() => {
          setMenuOpen(false)
          setVipOpen(true)
        }}
      />

      {/* Cart Modal */}
      <CartModal
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        theme={theme}
        lang={lang}
        onOpenPayments={() => {
          setCartOpen(false)
          setPaymentsOpen(true)
        }}
      />

      {/* Payments Modal */}
      <PaymentsModal
        isOpen={paymentsOpen}
        onClose={() => setPaymentsOpen(false)}
        theme={theme}
        lang={lang}
      />

      {/* VIP Dashboard */}
      <VIPDashboard
        isOpen={vipOpen}
        onClose={() => setVipOpen(false)}
        theme={theme}
        lang={lang}
      />

      {/* Main content */}
      <div
        className={`transition-opacity duration-700 ${
          splashDone ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <Navbar 
          onMenuOpen={() => setMenuOpen(true)} 
          theme={theme}
          lang={lang}
          onThemeToggle={() => {
            const next: Theme = theme === 'dark' ? 'light' : theme === 'light' ? 'bw' : 'dark'
            setTheme(next)
            localStorage.setItem('benarion-theme', next)
          }}
          onLangToggle={() => setLang(lang === 'es' ? 'en' : 'es')}
          onCartOpen={() => setCartOpen(true)}
        />
        
        <HeroSection theme={theme} lang={lang} />
        
        <DropsSection lang={lang} theme={theme} />
        
        <div id="nosotros"><About theme={theme} lang={lang} /></div>
        
        <div id="embajadores"><Ambassadors theme={theme} lang={lang} /></div>
        
        <div id="colaboraciones"><Collaborations theme={theme} lang={lang} /></div>
        
        <LifestyleStrip theme={theme} lang={lang} />
        
        <ExpansionMap 
          lang={lang} 
          theme={theme} 
          onOpenPayments={() => setPaymentsOpen(true)}
        />
        
        <div id="contacto"><ContactSection theme={theme} lang={lang} /></div>
        
        <Footer theme={theme} lang={lang} />

        {/* Floating theme button - mobile only */}
        <button
          onClick={() => {
            const next: Theme = theme === 'dark' ? 'light' : theme === 'light' ? 'bw' : 'dark'
            setTheme(next)
            localStorage.setItem('benarion-theme', next)
          }}
          className={`md:hidden fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-2.5 border border-purple/60 font-mono text-[9px] tracking-widest uppercase transition-all duration-200 ${
            theme === 'dark' 
              ? 'bg-black text-white' 
              : theme === 'light' 
                ? 'bg-white text-black' 
                : 'bg-white text-black grayscale'
          }`}
          data-hover
        >
          {theme === 'dark' ? '◐ DARK' : theme === 'light' ? '○ LIGHT' : '◯ B&W'}
        </button>
      </div>
    </main>
  )
}

export default function Home() {
  return (
    <CartProvider>
      <HomeContent />
    </CartProvider>
  )
}
