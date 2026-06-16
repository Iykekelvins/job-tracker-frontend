import { ApplicationStatus } from '@/types'
import { getStatusColor, getStatusLabel } from '@/lib/constants'

interface StatusBadgeProps {
  status: ApplicationStatus
  className?: string
}

export function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  const { bg, text } = getStatusColor(status)
  const label = getStatusLabel(status)

  return (
    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${bg} ${text} ${className}`}>
      {label}
    </span>
  )
}
