import { ReactNode } from 'react'

interface StatsCardProps {
  title: string
  value: number | string
  icon?: ReactNode
  color?: 'blue' | 'green' | 'purple' | 'red'
}

const colorStyles = {
  blue: 'border-blue-500/20 bg-blue-500/5',
  green: 'border-green-500/20 bg-green-500/5',
  purple: 'border-purple-500/20 bg-purple-500/5',
  red: 'border-red-500/20 bg-red-500/5',
}

const iconColorStyles = {
  blue: 'text-blue-400',
  green: 'text-green-400',
  purple: 'text-purple-400',
  red: 'text-red-400',
}

export function StatsCard({
  title,
  value,
  icon,
  color = 'blue',
}: StatsCardProps) {
  return (
    <div className={`rounded-lg border p-6 ${colorStyles[color]}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-400 mb-2">{title}</p>
          <p className="text-3xl font-bold text-white">{value}</p>
        </div>
        {icon && <div className={`text-2xl ${iconColorStyles[color]}`}>{icon}</div>}
      </div>
    </div>
  )
}
