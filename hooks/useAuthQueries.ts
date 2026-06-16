import { useMutation, useQuery } from '@tanstack/react-query'
import { useAuthStore } from '@/store/authStore'
import { authAPI } from '@/lib/api'
import { queryClient } from '@/lib/queryClient'

export function useSignup() {
  const setAuth = useAuthStore((state) => state.setAuth)

  return useMutation({
    mutationFn: async ({
      email,
      password,
      name,
    }: {
      email: string
      password: string
      name?: string
    }) => {
      const response = await authAPI.signup(email, password, name)
      return response
    },
    onSuccess: (data) => {
      setAuth(data.token, data.user)
      queryClient.invalidateQueries({ queryKey: ['user'] })
    },
  })
}

export function useLogin() {
  const setAuth = useAuthStore((state) => state.setAuth)

  return useMutation({
    mutationFn: async ({
      email,
      password,
    }: {
      email: string
      password: string
    }) => {
      const response = await authAPI.login(email, password)
      return response
    },
    onSuccess: (data) => {
      setAuth(data.token, data.user)
      queryClient.invalidateQueries({ queryKey: ['user'] })
    },
  })
}

export function useLogout() {
  const logout = useAuthStore((state) => state.logout)

  return useMutation({
    mutationFn: async () => {
      await authAPI.logout()
    },
    onSuccess: () => {
      logout()
      queryClient.clear()
    },
  })
}

export function useMe() {
  const token = useAuthStore((state) => state.token)
  const setUser = useAuthStore((state) => state.setUser)

  return useQuery({
    queryKey: ['user'],
    queryFn: async () => {
      const response = await authAPI.getMe()
      return response.user
    },
    enabled: !!token,
    onSuccess: (data) => {
      setUser(data)
    },
  })
}
