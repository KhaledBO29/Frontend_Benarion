'use client'

import { useState } from 'react'
import { ShoppingBag } from 'lucide-react'

interface Product {
  id: number
  name: string
  sub: string
  ref: string
  price: string
  imgA: string
  imgB: string
  tag: string
  sold?: boolean
}

const products: Product[] = [
  {
    id: 1,
    name: 'Crop Zip Hoodie',
    sub: 'Purple Flames',
    ref: 'BNR-001 · 1 OF 30',
    price: '$280',
    imgA: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/croptop%20muestra%20llamas-XXTyY6QZFJXMtlWTnootIoYthVQbPe.png',
    imgB: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/MODELO%201%20CROP%20TOP%201-NS2TjHvPX7kKwye4EMprLotDMjkfpv.png',
    tag: '1 / 30',
  },
  {
    id: 2,
    name: 'Eyeball Hoodie',
    sub: 'Dark Matter',
    ref: 'BNR-002 · 1 OF 50',
    price: '$320',
    imgA: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/HOODIE%20GRIS%20A%20NEGRO%202026%20BENARION%20V1-Do09HSGS2yRJ1acKmqVLG5m59EUW2U.png',
    imgB: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/HOODIE%20GRIS%20A%20NEGRO%202026%20BENARION%20V1-Do09HSGS2yRJ1acKmqVLG5m59EUW2U.png',
    tag: '1 / 50',
  },
  {
    id: 3,
    name: 'Gangsta Tee',
    sub: 'Burgundy',
    ref: 'BNR-003 · LIMITED',
    price: '$165',
    imgA: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/MODELO%202%20CAMISETA%20GANSTA%204K-AZexXuLapJ21NffKWBU0EBHjuQoelz.png',
    imgB: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/MODELO%202%20CAMISETA%20GANSTA%204K-AZexXuLapJ21NffKWBU0EBHjuQoelz.png',
    tag: 'LIMITED',
  },
  {
    id: 4,
    name: 'Conjunto B1',
    sub: 'Rugby + Star Denim',
    ref: 'BNR-004 · SET',
    price: '$395',
    imgA: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Conjunto%201%20Stock-4B04Lv9GpuYKgn6yhiCBjWRre4be0y.png',
    imgB: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Conjunto%201%20Stock%20V2-JYy22LrzWfrPAqlPQGK2bUwv1e4F1r.png',
    tag: 'SET',
  },
  {
    id: 5,
    name: 'Gorra Bordada',
    sub: 'Spirit of Colombia',
    ref: 'BNR-005 · EST. 26',
    price: '$95',
    imgA: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/GORRA%20V1%20BORDADA-nUTiCTGtsUSF8dtrfO6wCKSemAWdzQ.png',
    imgB: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/seccion%20de%20fotos-RORZwcrMMP1YdTo4h4aZGdmIX9FtV2.png',
    tag: 'NEW',
  },
  {
    id: 6,
    name: 'Money Clip',
    sub: 'Silver Script',
    ref: 'BNR-006 · ACCESSORY',
    price: '$75',
    imgA: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT_Image_13_nov_2025__21_43_35-removebg-preview-Zpcx0doYUv714TzGL3HHt0zg6BbHct.png',
    imgB: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT_Image_13_nov_2025__21_43_35-removebg-preview-Zpcx0doYUv714TzGL3HHt0zg6BbHct.png',
    tag: 'ACCESSORY',
    sold: false,
  },
]

function ProductCard({ product, featured }: { product: Product; featured?: boolean }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className={`group relative flex flex-col bg-card border border-border hover:border-purple transition-all duration-300 ${featured ? 'md:col-span-2' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className={`relative overflow-hidden ${featured ? 'aspect-[16/9] md:aspect-[2/1]' : 'aspect-[3/4]'} bg-[oklch(0.1_0.01_290)]`}>
        <img
          src={product.imgA}
          alt={product.name}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${hovered ? 'opacity-0' : 'opacity-100'}`}
        />
        <img
          src={product.imgB}
          alt={product.name}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${hovered ? 'opacity-100' : 'opacity-0'}`}
        />

        {/* Tag */}
        <span className="absolute top-3 left-3 font-mono text-[8px] tracking-widest uppercase px-2.5 py-1 bg-void/80 text-purple-light border border-purple/40">
          {product.tag}
        </span>

        {/* Quick add */}
        <div className={`absolute inset-x-0 bottom-0 bg-void/85 p-4 flex items-center justify-between transition-all duration-300 ${hovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
          <span className="font-mono text-[9px] text-foreground/60 tracking-widest uppercase">Select Size</span>
          <button className="flex items-center gap-2 font-mono text-[9px] tracking-widest uppercase text-foreground bg-purple hover:bg-purple-light transition-colors px-4 py-2">
            <ShoppingBag size={10} />
            Add
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-4 flex items-end justify-between gap-3 border-t border-border">
        <div>
          <h3 className="font-sans italic text-lg text-foreground leading-tight">{product.name}</h3>
          <p className="font-mono text-[9px] text-muted-foreground tracking-widest uppercase mt-0.5">{product.sub}</p>
        </div>
        <div className="text-right shrink-0">
          <p className="font-mono text-base text-foreground">{product.price}</p>
          <p className="font-mono text-[8px] text-muted-foreground tracking-wider mt-0.5">{product.ref}</p>
        </div>
      </div>
    </div>
  )
}

export default function ProductGrid() {
  return (
    <section id="products" className="bg-void py-20 px-5 md:px-10">
      {/* Header */}
      <div className="flex items-end justify-between mb-12 pb-6 border-b border-border">
        <div>
          <p className="font-mono text-[9px] text-purple-light tracking-[0.4em] uppercase mb-3">
            ✦ &nbsp;Current Collection
          </p>
          <h2 className="font-sans italic text-5xl md:text-6xl text-foreground leading-none">
            Drop 001
          </h2>
        </div>
        <div className="hidden md:block text-right">
          <p className="font-mono text-[9px] text-muted-foreground tracking-widest uppercase">6 items</p>
          <p className="font-mono text-[9px] text-muted-foreground tracking-widest uppercase mt-1">Est. 26</p>
        </div>
      </div>

      {/* Featured row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border mb-px">
        <ProductCard product={products[0]} />
        <ProductCard product={products[1]} />
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
        {products.slice(2).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Footer */}
      <div className="mt-10 flex justify-center">
        <button className="font-mono text-[10px] tracking-[0.3em] uppercase px-12 py-4 border border-border text-muted-foreground hover:border-purple hover:text-purple-light transition-colors duration-200">
          VIEW ALL &nbsp;→
        </button>
      </div>
    </section>
  )
}
