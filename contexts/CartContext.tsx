'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

export type Currency = 'USD' | 'EUR' | 'COP'

export interface CartItem {
  id: string
  name: { es: string; en: string }
  price: number // Base price in USD
  image: string
  quantity: number
  size?: string
  addedCurrency: Currency // Currency when added to cart
}

interface CartContextType {
  items: CartItem[]
  currency: Currency
  setCurrency: (currency: Currency) => void
  addToCart: (item: Omit<CartItem, 'quantity' | 'addedCurrency'>, size?: string) => void
  removeFromCart: (id: string, size?: string) => void
  updateQuantity: (id: string, quantity: number, size?: string) => void
  clearCart: () => void
  getTotal: () => { usd: number; eur: number; cop: number }
  getItemPrice: (priceUSD: number) => { usd: number; eur: number; cop: number }
  formatPrice: (amount: number, currency: Currency) => string
  cartCount: number
}

const EXCHANGE_RATES = {
  USD: 1,
  EUR: 0.92,
  COP: 4150
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [currency, setCurrency] = useState<Currency>('USD')

  const addToCart = (item: Omit<CartItem, 'quantity' | 'addedCurrency'>, size?: string) => {
    setItems(prev => {
      const existingIndex = prev.findIndex(i => i.id === item.id && i.size === size)
      if (existingIndex > -1) {
        const updated = [...prev]
        updated[existingIndex].quantity += 1
        return updated
      }
      return [...prev, { ...item, quantity: 1, size, addedCurrency: currency }]
    })
  }

  const removeFromCart = (id: string, size?: string) => {
    setItems(prev => prev.filter(item => !(item.id === id && item.size === size)))
  }

  const updateQuantity = (id: string, quantity: number, size?: string) => {
    if (quantity <= 0) {
      removeFromCart(id, size)
      return
    }
    setItems(prev => prev.map(item => 
      item.id === id && item.size === size ? { ...item, quantity } : item
    ))
  }

  const clearCart = () => setItems([])

  const getItemPrice = (priceUSD: number) => ({
    usd: priceUSD,
    eur: Math.round(priceUSD * EXCHANGE_RATES.EUR),
    cop: Math.round(priceUSD * EXCHANGE_RATES.COP)
  })

  const getTotal = () => {
    const totalUSD = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    return {
      usd: totalUSD,
      eur: Math.round(totalUSD * EXCHANGE_RATES.EUR),
      cop: Math.round(totalUSD * EXCHANGE_RATES.COP)
    }
  }

  const formatPrice = (amount: number, curr: Currency) => {
    switch (curr) {
      case 'USD':
        return `$${amount.toLocaleString('en-US')}`
      case 'EUR':
        return `€${amount.toLocaleString('de-DE')}`
      case 'COP':
        return `$${amount.toLocaleString('es-CO')} COP`
    }
  }

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <CartContext.Provider value={{
      items,
      currency,
      setCurrency,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getTotal,
      getItemPrice,
      formatPrice,
      cartCount
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within CartProvider')
  }
  return context
}
