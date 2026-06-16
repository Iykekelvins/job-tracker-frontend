import { ApplicationStatus } from '@/types'

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

export const APPLICATION_STATUSES: {
  value: ApplicationStatus
  label: string
  color: {
    bg: string
    text: string
  }
}[] = [
  {
    value: 'applied',
    label: 'Applied',
    color: {
      bg: 'bg-blue-100',
      text: 'text-blue-800',
    },
  },
  {
    value: 'interviewing',
    label: 'Interviewing',
    color: {
      bg: 'bg-purple-100',
      text: 'text-purple-800',
    },
  },
  {
    value: 'offer',
    label: 'Offer',
    color: {
      bg: 'bg-green-100',
      text: 'text-green-800',
    },
  },
  {
    value: 'rejected',
    label: 'Rejected',
    color: {
      bg: 'bg-red-100',
      text: 'text-red-800',
    },
  },
  {
    value: 'withdrawn',
    label: 'Withdrawn',
    color: {
      bg: 'bg-gray-100',
      text: 'text-gray-800',
    },
  },
]

export const getStatusColor = (status: ApplicationStatus) => {
  const statusObj = APPLICATION_STATUSES.find((s) => s.value === status)
  return statusObj?.color || { bg: 'bg-gray-100', text: 'text-gray-800' }
}

export const getStatusLabel = (status: ApplicationStatus) => {
  const statusObj = APPLICATION_STATUSES.find((s) => s.value === status)
  return statusObj?.label || status
}
