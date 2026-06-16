import { useMutation, useQuery } from '@tanstack/react-query'
import { applicationAPI } from '@/lib/api'
import { queryClient } from '@/lib/queryClient'
import { useAuthStore } from '@/store/authStore'

export function useApplications() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)

  return useQuery({
    queryKey: ['applications'],
    queryFn: async () => {
      const response = await applicationAPI.getAll()
      return response.applications
    },
    enabled: isAuthenticated,
  })
}

export function useApplication(id: string) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)

  return useQuery({
    queryKey: ['applications', id],
    queryFn: async () => {
      const response = await applicationAPI.getById(id)
      return response.application
    },
    enabled: isAuthenticated && !!id,
  })
}

export function useCreateApplication() {
  return useMutation({
    mutationFn: async (data: {
      company: string
      position: string
      status: string
      salary?: number
      jobUrl?: string
      notes?: string
      applicationDate?: string
    }) => {
      const response = await applicationAPI.create(data)
      return response.application
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] })
    },
  })
}

export function useUpdateApplication() {
  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string
      data: Partial<any>
    }) => {
      const response = await applicationAPI.update(id, data)
      return response.application
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['applications'] })
      queryClient.invalidateQueries({ queryKey: ['applications', data.id] })
    },
  })
}

export function useDeleteApplication() {
  return useMutation({
    mutationFn: async (id: string) => {
      await applicationAPI.delete(id)
      return id
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] })
    },
  })
}
