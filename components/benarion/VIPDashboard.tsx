'use client'

import { useState } from 'react'
import { X, Crown, Star, Trophy, Award } from 'lucide-react'

interface VIPMember {
  id: string
  name: string
  email: string
  country: string
  countryCode: string
  totalSpent: number
  purchases: number
  joinDate: string
  level: 'bronze' | 'silver' | 'gold' | 'platinum'
}

const mockVIPMembers: VIPMember[] = [
  { id: '1', name: 'Carlos Mendez', email: 'carlos@email.com', country: 'Colombia', countryCode: 'CO', totalSpent: 2850, purchases: 12, joinDate: '2025-01', level: 'platinum' },
  { id: '2', name: 'Maria Garcia', email: 'maria@email.com', country: 'Mexico', countryCode: 'MX', totalSpent: 1950, purchases: 8, joinDate: '2025-02', level: 'gold' },
  { id: '3', name: 'John Smith', email: 'john@email.com', country: 'Estados Unidos', countryCode: 'US', totalSpent: 1200, purchases: 5, joinDate: '2025-03', level: 'gold' },
  { id: '4', name: 'Ana Rodriguez', email: 'ana@email.com', country: 'Espana', countryCode: 'ES', totalSpent: 890, purchases: 4, joinDate: '2025-03', level: 'silver' },
  { id: '5', name: 'Diego Fernandez', email: 'diego@email.com', country: 'Argentina', countryCode: 'AR', totalSpent: 650, purchases: 3, joinDate: '2025-04', level: 'silver' },
  { id: '6', name: 'Laura Martinez', email: 'laura@email.com', country: 'Colombia', countryCode: 'CO', totalSpent: 450, purchases: 2, joinDate: '2025-04', level: 'bronze' },
  { id: '7', name: 'Pedro Silva', email: 'pedro@email.com', country: 'Brasil', countryCode: 'BR', totalSpent: 380, purchases: 2, joinDate: '2025-05', level: 'bronze' },
  { id: '8', name: 'Sofia Ruiz', email: 'sofia@email.com', country: 'Chile', countryCode: 'CL', totalSpent: 320, purchases: 1, joinDate: '2025-05', level: 'bronze' },
]

interface Props {
  isOpen: boolean
  onClose: () => void
  theme: 'dark' | 'light'
  lang: 'es' | 'en'
}

export default function VIPDashboard({ isOpen, onClose, theme, lang }: Props) {
  const [filter, setFilter] = useState<'all' | 'bronze' | 'silver' | 'gold' | 'platinum'>('all')
  
  const textColor = theme === 'dark' ? 'text-white' : 'text-black'
  const mutedColor = theme === 'dark' ? 'text-white/60' : 'text-black/60'
  const bgModal = theme === 'dark' ? 'bg-black' : 'bg-white'
  const borderColor = theme === 'dark' ? 'border-white/20' : 'border-black/20'
  const bgRow = theme === 'dark' ? 'bg-white/5' : 'bg-black/5'

  const copy = {
    es: {
      title: 'Tablero VIP',
      subtitle: 'Miembros exclusivos de Benarion',
      member: 'Miembro',
      country: 'Pais',
      totalSpent: 'Total Gastado',
      purchases: 'Compras',
      level: 'Nivel',
      since: 'Desde',
      all: 'Todos',
      bronze: 'Bronce',
      silver: 'Plata',
      gold: 'Oro',
      platinum: 'Platino',
      close: 'Cerrar',
      stats: 'Estadisticas',
      totalMembers: 'Miembros Totales',
      totalRevenue: 'Ingresos Totales',
      avgSpend: 'Gasto Promedio'
    },
    en: {
      title: 'VIP Dashboard',
      subtitle: 'Exclusive Benarion members',
      member: 'Member',
      country: 'Country',
      totalSpent: 'Total Spent',
      purchases: 'Purchases',
      level: 'Level',
      since: 'Since',
      all: 'All',
      bronze: 'Bronze',
      silver: 'Silver',
      gold: 'Gold',
      platinum: 'Platinum',
      close: 'Close',
      stats: 'Statistics',
      totalMembers: 'Total Members',
      totalRevenue: 'Total Revenue',
      avgSpend: 'Avg. Spend'
    }
  }
  const t = copy[lang]

  const getLevelIcon = (level: VIPMember['level']) => {
    switch (level) {
      case 'platinum': return <Crown size={16} className="text-purple" />
      case 'gold': return <Trophy size={16} className="text-yellow-500" />
      case 'silver': return <Award size={16} className="text-gray-400" />
      case 'bronze': return <Star size={16} className="text-amber-700" />
    }
  }

  const getLevelColor = (level: VIPMember['level']) => {
    switch (level) {
      case 'platinum': return 'text-purple bg-purple/20 border-purple'
      case 'gold': return 'text-yellow-500 bg-yellow-500/20 border-yellow-500'
      case 'silver': return 'text-gray-400 bg-gray-400/20 border-gray-400'
      case 'bronze': return 'text-amber-700 bg-amber-700/20 border-amber-700'
    }
  }

  const filteredMembers = filter === 'all' 
    ? mockVIPMembers 
    : mockVIPMembers.filter(m => m.level === filter)

  const totalRevenue = mockVIPMembers.reduce((sum, m) => sum + m.totalSpent, 0)
  const avgSpend = Math.round(totalRevenue / mockVIPMembers.length)

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[120]" onClick={onClose}>
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      
      <div className="absolute inset-0 flex items-center justify-center p-4 overflow-y-auto">
        <div 
          className={`w-full max-w-5xl ${bgModal} border-2 border-purple`}
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div className={`p-6 border-b ${borderColor}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-purple/20 border-2 border-purple flex items-center justify-center">
                  <Crown size={24} className="text-purple" />
                </div>
                <div>
                  <h2 className={`font-serif italic text-2xl ${textColor}`}>{t.title}</h2>
                  <p className={`font-mono text-[10px] tracking-wider ${mutedColor} mt-1`}>{t.subtitle}</p>
                </div>
              </div>
              <button onClick={onClose} className={`${mutedColor} hover:text-purple transition-colors`}>
                <X size={24} />
              </button>
            </div>
          </div>

          {/* Stats Bar */}
          <div className={`p-4 ${bgRow} border-b ${borderColor}`}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-6">
                <div>
                  <p className={`font-mono text-[9px] ${mutedColor} uppercase tracking-wider`}>{t.totalMembers}</p>
                  <p className={`font-mono text-xl ${textColor} font-bold`}>{mockVIPMembers.length}</p>
                </div>
                <div className={`w-px h-10 ${borderColor}`} />
                <div>
                  <p className={`font-mono text-[9px] ${mutedColor} uppercase tracking-wider`}>{t.totalRevenue}</p>
                  <p className={`font-mono text-xl text-green-500 font-bold`}>${totalRevenue.toLocaleString()}</p>
                </div>
                <div className={`w-px h-10 ${borderColor}`} />
                <div>
                  <p className={`font-mono text-[9px] ${mutedColor} uppercase tracking-wider`}>{t.avgSpend}</p>
                  <p className={`font-mono text-xl text-purple font-bold`}>${avgSpend}</p>
                </div>
              </div>
              
              {/* Filter */}
              <div className="flex items-center gap-2">
                {(['all', 'platinum', 'gold', 'silver', 'bronze'] as const).map(level => (
                  <button
                    key={level}
                    onClick={() => setFilter(level)}
                    className={`px-3 py-1.5 font-mono text-[10px] tracking-wider uppercase border transition-colors ${
                      filter === level 
                        ? 'border-purple bg-purple/20 text-purple' 
                        : `${borderColor} ${mutedColor} hover:border-purple/50`
                    }`}
                    data-hover
                  >
                    {t[level]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="p-6 max-h-[50vh] overflow-y-auto">
            <table className="w-full">
              <thead>
                <tr className={`border-b ${borderColor}`}>
                  <th className={`text-left py-3 font-mono text-[9px] tracking-wider ${mutedColor} uppercase`}>{t.member}</th>
                  <th className={`text-left py-3 font-mono text-[9px] tracking-wider ${mutedColor} uppercase`}>{t.country}</th>
                  <th className={`text-right py-3 font-mono text-[9px] tracking-wider ${mutedColor} uppercase`}>{t.totalSpent}</th>
                  <th className={`text-center py-3 font-mono text-[9px] tracking-wider ${mutedColor} uppercase`}>{t.purchases}</th>
                  <th className={`text-center py-3 font-mono text-[9px] tracking-wider ${mutedColor} uppercase`}>{t.level}</th>
                  <th className={`text-right py-3 font-mono text-[9px] tracking-wider ${mutedColor} uppercase`}>{t.since}</th>
                </tr>
              </thead>
              <tbody>
                {filteredMembers.map((member, index) => (
                  <tr 
                    key={member.id} 
                    className={`border-b ${borderColor} hover:bg-purple/5 transition-colors`}
                  >
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getLevelColor(member.level)} border`}>
                          <span className="font-mono text-xs font-bold">{index + 1}</span>
                        </div>
                        <div>
                          <p className={`font-sans text-sm ${textColor}`}>{member.name}</p>
                          <p className={`font-mono text-[10px] ${mutedColor}`}>{member.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-purple">{member.countryCode}</span>
                        <span className={`font-mono text-xs ${textColor}`}>{member.country}</span>
                      </div>
                    </td>
                    <td className="py-4 text-right">
                      <span className={`font-mono text-sm font-bold ${textColor}`}>
                        ${member.totalSpent.toLocaleString()}
                      </span>
                    </td>
                    <td className="py-4 text-center">
                      <span className={`font-mono text-sm ${textColor}`}>{member.purchases}</span>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center justify-center gap-2">
                        {getLevelIcon(member.level)}
                        <span className={`font-mono text-[10px] tracking-wider uppercase ${getLevelColor(member.level).split(' ')[0]}`}>
                          {t[member.level]}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 text-right">
                      <span className={`font-mono text-xs ${mutedColor}`}>{member.joinDate}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className={`p-6 border-t ${borderColor}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Crown size={14} className="text-purple" />
                  <span className={`font-mono text-[10px] ${mutedColor}`}>Platinum: $2000+</span>
                </div>
                <div className="flex items-center gap-2">
                  <Trophy size={14} className="text-yellow-500" />
                  <span className={`font-mono text-[10px] ${mutedColor}`}>Gold: $1000+</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award size={14} className="text-gray-400" />
                  <span className={`font-mono text-[10px] ${mutedColor}`}>Silver: $500+</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star size={14} className="text-amber-700" />
                  <span className={`font-mono text-[10px] ${mutedColor}`}>Bronze: $0+</span>
                </div>
              </div>
              <button 
                onClick={onClose}
                className={`px-8 py-3 border ${borderColor} ${mutedColor} font-mono text-xs tracking-widest uppercase hover:border-purple hover:text-purple transition-colors`}
                data-hover
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
