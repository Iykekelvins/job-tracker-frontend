'use client'

import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import { useLogout } from '@/hooks/useAuthQueries'
import { User, LogOut } from 'lucide-react'

export default function SettingsPage() {
  const router = useRouter()
  const user = useAuthStore((state) => state.user)
  const { mutate: logout } = useLogout()

  const handleLogout = () => {
    logout(undefined, {
      onSuccess: () => {
        router.push('/auth/login')
      },
    })
  }

  return (
    <div className="flex-1 flex flex-col">
      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-800 px-8 py-6">
        <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-slate-400">Manage your account settings</p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-8">
        <div className="max-w-2xl space-y-8">
          {/* Profile Section */}
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <User className="w-5 h-5" />
              Profile Information
            </h2>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-slate-400">Email Address</p>
                <p className="text-white font-medium mt-1">{user?.email}</p>
              </div>

              {user?.name && (
                <div>
                  <p className="text-sm text-slate-400">Full Name</p>
                  <p className="text-white font-medium mt-1">{user.name}</p>
                </div>
              )}

              <div>
                <p className="text-sm text-slate-400">Member Since</p>
                <p className="text-white font-medium mt-1">
                  {user?.createdAt
                    ? new Date(user.createdAt).toLocaleDateString()
                    : 'Unknown'}
                </p>
              </div>
            </div>
          </div>

          {/* Account Section */}
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <LogOut className="w-5 h-5" />
              Account
            </h2>

            <p className="text-slate-400 text-sm mb-6">
              Signing out will log you out of all sessions. You&apos;ll need to sign in again to access your applications.
            </p>

            <button
              onClick={handleLogout}
              className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition"
            >
              Sign Out
            </button>
          </div>

          {/* About Section */}
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-white mb-4">About</h2>

            <div className="space-y-4 text-sm text-slate-400">
              <p>
                JobTracker helps you organize and track all your job applications in one place. Never lose track of where you applied.
              </p>

              <div className="pt-4 border-t border-slate-700">
                <p className="font-medium text-white mb-2">Features</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Track all your applications</li>
                  <li>Monitor interview progress</li>
                  <li>Store job descriptions and notes</li>
                  <li>Filter by status and search</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
