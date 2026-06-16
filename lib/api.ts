import { useAuthStore } from '@/store/authStore'
import { ApiError } from '@/types'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'

interface FetchOptions extends RequestInit {
  includeAuth?: boolean
}

async function fetcher<T>(
  url: string,
  options: FetchOptions = {}
): Promise<T> {
  const { includeAuth = true, ...fetchOptions } = options

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...fetchOptions.headers,
  }

  // Add authorization header if token exists
  if (includeAuth) {
    const token = useAuthStore.getState().token
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }
  }

  const response = await fetch(`${API_URL}${url}`, {
    ...fetchOptions,
    headers,
  })

  // If unauthorized, clear auth state
  if (response.status === 401) {
    useAuthStore.getState().logout()
  }

  if (!response.ok) {
    const data = await response.json().catch(() => ({}))
    const error: ApiError = {
      message: data.message || `API Error: ${response.statusText}`,
      status: response.status,
    }
    throw error
  }

  if (response.status === 204) {
    return undefined as T
  }

  return response.json()
}

// Auth endpoints
export const authAPI = {
  signup: (email: string, password: string, name?: string) =>
    fetcher<{ user: any; token: string }>('/auth/signup', {
      method: 'POST',
      includeAuth: false,
      body: JSON.stringify({ email, password, name }),
    }),

  login: (email: string, password: string) =>
    fetcher<{ user: any; token: string }>('/auth/login', {
      method: 'POST',
      includeAuth: false,
      body: JSON.stringify({ email, password }),
    }),

  logout: () =>
    fetcher<void>('/auth/logout', {
      method: 'POST',
    }),

  getMe: () =>
    fetcher<{ user: any }>('/auth/me', {
      method: 'GET',
    }),
}

// Application endpoints
export const applicationAPI = {
  getAll: () =>
    fetcher<{ applications: any[] }>('/applications', {
      method: 'GET',
    }),

  getById: (id: string) =>
    fetcher<{ application: any }>(`/applications/${id}`, {
      method: 'GET',
    }),

  create: (data: {
    company: string
    position: string
    status: string
    salary?: number
    jobUrl?: string
    notes?: string
    applicationDate?: string
  }) =>
    fetcher<{ application: any }>('/applications', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: string, data: Partial<any>) =>
    fetcher<{ application: any }>(`/applications/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  delete: (id: string) =>
    fetcher<void>(`/applications/${id}`, {
      method: 'DELETE',
    }),
}

export { fetcher }
