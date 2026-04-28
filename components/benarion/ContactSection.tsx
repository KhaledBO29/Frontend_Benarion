'use client'

import { useState } from 'react'
import { Instagram, Music2, Youtube, MessageCircle, Mail, Send } from 'lucide-react'

interface ContactSectionProps {
  theme: 'dark' | 'light' | 'bw'
  lang: 'es' | 'en'
}

export default function ContactSection({ theme, lang }: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const textColor = theme === 'dark' ? 'text-white' : 'text-black'
  const mutedColor = theme === 'dark' ? 'text-white/60' : 'text-black/60'
  const borderColor = theme === 'dark' ? 'border-white/10' : 'border-black/10'
  const bgInput = theme === 'dark' ? 'bg-black/50' : 'bg-white/50'

  const subjects = {
    es: ['Propuesta', 'Colaboración', 'Embajador', 'Prensa', 'Otro'],
    en: ['Proposal', 'Collaboration', 'Ambassador', 'Press', 'Other']
  }

  const socialChannels = [
    { icon: Instagram, label: '@benarion', href: 'https://instagram.com/benarion', name: 'Instagram' },
    { icon: Music2, label: '@benarion', href: 'https://tiktok.com/@benarion', name: 'TikTok' },
    { icon: Youtube, label: 'Benarion', href: 'https://youtube.com/@benarion', name: 'YouTube' },
    { icon: MessageCircle, label: 'WhatsApp', href: 'https://wa.me/573000000000', name: 'WhatsApp' },
    { icon: Mail, label: 'benarion@gmail.com', href: 'mailto:benarion@gmail.com', name: 'Email' },
    { icon: Send, label: '@benarion', href: 'https://t.me/benarion', name: 'Telegram' }
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <section id="contacto" className="py-24 px-6 md:px-12">
      {/* Header */}
      <div className="max-w-4xl mx-auto mb-16">
        <div className={`font-mono text-[10px] tracking-widest uppercase ${mutedColor} mb-4`}>
          BENARION / {lang === 'es' ? 'CONTACTO' : 'CONTACT'}
        </div>
        <h2 className={`font-serif italic text-5xl md:text-6xl ${textColor} mb-6`}>
          {lang === 'es' ? 'HABLEMOS' : "LET'S TALK"}
        </h2>
        <p className={`font-serif italic text-lg ${mutedColor} leading-relaxed`}>
          {lang === 'es' 
            ? '¿Tienes una propuesta, proyecto o quieres ser parte de nuestra comunidad?'
            : 'Do you have a proposal, project or want to be part of our community?'}
        </p>
      </div>

      {/* 2-column layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
        {/* Left: Form */}
        <div>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div>
              <label className={`block font-mono text-[9px] tracking-widest uppercase ${mutedColor} mb-2`}>
                {lang === 'es' ? 'Nombre' : 'Name'}
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                required
                className={`w-full border ${borderColor} ${bgInput} ${textColor} px-4 py-3 font-mono text-xs focus:outline-none focus:border-purple transition-colors`}
                data-hover
              />
            </div>

            {/* Email */}
            <div>
              <label className={`block font-mono text-[9px] tracking-widest uppercase ${mutedColor} mb-2`}>
                Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                required
                className={`w-full border ${borderColor} ${bgInput} ${textColor} px-4 py-3 font-mono text-xs focus:outline-none focus:border-purple transition-colors`}
                data-hover
              />
            </div>

            {/* Subject */}
            <div>
              <label className={`block font-mono text-[9px] tracking-widest uppercase ${mutedColor} mb-2`}>
                {lang === 'es' ? 'Asunto' : 'Subject'}
              </label>
              <select
                value={formData.subject}
                onChange={e => setFormData({ ...formData, subject: e.target.value })}
                required
                className={`w-full border ${borderColor} ${bgInput} ${textColor} px-4 py-3 font-mono text-xs focus:outline-none focus:border-purple transition-colors`}
                data-hover
              >
                <option value="">{lang === 'es' ? 'Selecciona...' : 'Select...'}</option>
                {subjects[lang].map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            {/* Message */}
            <div>
              <label className={`block font-mono text-[9px] tracking-widest uppercase ${mutedColor} mb-2`}>
                {lang === 'es' ? 'Mensaje' : 'Message'}
              </label>
              <textarea
                value={formData.message}
                onChange={e => setFormData({ ...formData, message: e.target.value })}
                required
                rows={5}
                className={`w-full border ${borderColor} ${bgInput} ${textColor} px-4 py-3 font-mono text-xs focus:outline-none focus:border-purple transition-colors resize-none`}
                data-hover
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className={`w-full bg-purple text-white font-mono text-[10px] tracking-widest uppercase px-8 py-4 hover:bg-purple/80 transition-all duration-200`}
              data-hover
            >
              {lang === 'es' ? 'ENVIAR MENSAJE' : 'SEND MESSAGE'}
            </button>

            {submitted && (
              <div className="bg-purple/20 border border-purple px-4 py-2 text-purple font-mono text-[10px] tracking-widest uppercase text-center">
                {lang === 'es' ? 'Mensaje enviado! Gracias.' : 'Message sent! Thank you.'}
              </div>
            )}
          </form>
        </div>

        {/* Right: Channels & Info */}
        <div className="space-y-12">
          {/* Social Channels */}
          <div>
            <div className={`font-mono text-[9px] tracking-widest uppercase ${mutedColor} mb-6`}>
              {lang === 'es' ? 'CANALES' : 'CHANNELS'}
            </div>
            <div className="flex flex-wrap gap-3">
              {socialChannels.map(channel => {
                const Icon = channel.icon
                return (
                  <a
                    key={channel.name}
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`border ${borderColor} hover:border-purple px-4 py-2.5 flex items-center gap-2 font-mono text-[10px] tracking-wider uppercase hover:text-purple transition-all duration-200`}
                    data-hover
                  >
                    <Icon size={14} strokeWidth={1.5} />
                    <span className="hidden sm:inline">{channel.label}</span>
                  </a>
                )
              })}
            </div>
          </div>

          {/* Separator */}
          <div className={`h-px ${borderColor}`} />

          {/* Location */}
          <div>
            <div className={`font-mono text-[9px] tracking-widest uppercase ${mutedColor} mb-3`}>
              {lang === 'es' ? 'UBICACIÓN' : 'LOCATION'}
            </div>
            <p className={`font-serif italic ${textColor}`}>
              Pasto, Nariño, Colombia
            </p>
          </div>

          {/* Hours */}
          <div>
            <div className={`font-mono text-[9px] tracking-widest uppercase ${mutedColor} mb-3`}>
              {lang === 'es' ? 'HORARIO' : 'HOURS'}
            </div>
            <p className={`font-serif italic ${textColor}`}>
              {lang === 'es' ? 'Lun — Vie' : 'Mon — Fri'}
            </p>
            <p className={`font-serif italic ${textColor}`}>
              10:00 — 18:00 (COT)
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
