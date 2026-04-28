'use client'

import { useEffect, useState } from 'react'

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function pad(n: number) {
  return String(n).padStart(2, '0')
}

function getTimeLeft(target: Date): TimeLeft {
  const diff = Math.max(0, target.getTime() - Date.now())
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  }
}

export default function DropCountdown() {
  const dropDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000)
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft(dropDate))
  const [tick, setTick] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft(dropDate))
      setTick((t) => !t)
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const units = [
    { label: 'Days', value: pad(timeLeft.days) },
    { label: 'Hrs', value: pad(timeLeft.hours) },
    { label: 'Min', value: pad(timeLeft.minutes) },
    { label: 'Sec', value: pad(timeLeft.seconds) },
  ]

  return (
    <section id="drop" className="relative bg-void border-t border-border overflow-hidden">
      {/* Background editorial image */}
      <div className="absolute inset-0">
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/MODELO%201%20CROP%20TOP%201-NS2TjHvPX7kKwye4EMprLotDMjkfpv.png"
          alt=""
          className="w-full h-full object-cover object-top opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-void via-void/85 to-void/50" />
      </div>

      {/* Stars */}
      <div className="absolute top-12 right-12 opacity-50">
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3%20moradas%20pegadas%20estrellas%20%281%29%20%281%29-6djd3KHi2pOV4MuoXJIXAJ7MjEvEca.png"
          alt=""
          className="w-12 h-auto"
        />
      </div>

      <div className="relative z-10 px-5 md:px-10 py-24 md:py-32 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <div>
          <p className="font-mono text-[9px] text-purple-light tracking-[0.4em] uppercase mb-4">
            ✦ &nbsp;Next Drop — 30 Units Worldwide
          </p>
          <h2 className="font-sans italic text-5xl md:text-7xl text-foreground leading-none mb-3">
            Drop 002
          </h2>
          <p className="font-mono text-[10px] text-muted-foreground tracking-widest uppercase mb-12">
            &ldquo;Est. 26 Collection&rdquo;
          </p>

          {/* Countdown */}
          <div className="flex items-end gap-8 md:gap-12 mb-12">
            {units.map((unit, i) => (
              <div key={unit.label}>
                <div
                  className={`font-sans italic text-[clamp(3rem,9vw,5.5rem)] leading-none tabular-nums transition-colors duration-100 ${
                    unit.label === 'Sec' && tick ? 'text-purple-light' : 'text-foreground'
                  }`}
                >
                  {unit.value}
                </div>
                <span className="font-mono text-[8px] text-muted-foreground tracking-[0.3em] uppercase">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>

          <div className="h-px bg-border mb-8" />

          <div className="flex flex-col sm:flex-row items-start gap-4">
            <button className="font-mono text-[10px] tracking-[0.25em] uppercase px-8 py-3.5 bg-purple text-foreground hover:bg-purple-light transition-colors">
              REGISTER INTEREST &nbsp;✦
            </button>
            <div className="flex items-center gap-2.5 border border-border px-5 py-3.5">
              <span className="w-1.5 h-1.5 rounded-full bg-purple animate-pulse" />
              <span className="font-mono text-[9px] text-muted-foreground tracking-widest uppercase">
                12,847 waiting
              </span>
            </div>
          </div>
        </div>

        {/* Right — product preview */}
        <div className="relative hidden lg:flex justify-center">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/croptop%20muestra%20llamas-XXTyY6QZFJXMtlWTnootIoYthVQbPe.png"
            alt="Drop 002 Preview — Purple Crop Zip Hoodie"
            className="w-full max-w-md h-auto object-cover border border-border"
          />
          <div className="absolute bottom-4 left-4 bg-void/80 backdrop-blur-sm px-4 py-3 border border-border">
            <p className="font-mono text-[8px] text-purple-light tracking-widest uppercase">Crop Zip Hoodie</p>
            <p className="font-sans italic text-sm text-foreground mt-0.5">Purple Flames · 1 / 30</p>
          </div>
        </div>
      </div>
    </section>
  )
}
