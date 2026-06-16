'use client'

import Link from 'next/link'
import { useApplications } from '@/hooks/useApplicationQueries'
import { StatsCard } from '@/components/dashboard/StatsCard'
import { Briefcase, CheckCircle, AlertCircle, XCircle } from 'lucide-react'

export default function DashboardPage() {
  const { data: applications = [], isLoading } = useApplications()

  const stats = {
    total: applications.length,
    applied: applications.filter((a) => a.status === 'applied').length,
    interviewing: applications.filter((a) => a.status === 'interviewing').length,
    offers: applications.filter((a) => a.status === 'offer').length,
    rejected: applications.filter((a) => a.status === 'rejected').length,
  }

  const recentApplications = applications.slice(0, 5)

  return (
    <div className="flex-1 flex flex-col">
      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-800 px-8 py-6">
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-slate-400">Welcome back! Here&apos;s your job search overview</p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <StatsCard
            title="Total Applications"
            value={stats.total}
            icon={<Briefcase className="w-6 h-6" />}
            color="blue"
          />
          <StatsCard
            title="Applied"
            value={stats.applied}
            icon={<AlertCircle className="w-6 h-6" />}
            color="blue"
          />
          <StatsCard
            title="Interviewing"
            value={stats.interviewing}
            icon={<AlertCircle className="w-6 h-6" />}
            color="purple"
          />
          <StatsCard
            title="Offers"
            value={stats.offers}
            icon={<CheckCircle className="w-6 h-6" />}
            color="green"
          />
          <StatsCard
            title="Rejected"
            value={stats.rejected}
            icon={<XCircle className="w-6 h-6" />}
            color="red"
          />
        </div>

        {/* Recent Applications */}
        <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Recent Applications</h2>
            <Link
              href="/applications/new"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition"
            >
              + New Application
            </Link>
          </div>

          {isLoading ? (
            <div className="px-6 py-8 text-center">
              <p className="text-slate-400">Loading applications...</p>
            </div>
          ) : recentApplications.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-slate-400 mb-4">No applications yet</p>
              <Link
                href="/applications/new"
                className="inline-block px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition"
              >
                Add Your First Application
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-slate-800">
              {recentApplications.map((app) => (
                <Link
                  key={app.id}
                  href={`/applications/${app.id}`}
                  className="px-6 py-4 hover:bg-slate-800/50 transition flex items-center justify-between"
                >
                  <div className="flex-1">
                    <p className="text-white font-medium">{app.company}</p>
                    <p className="text-sm text-slate-400">{app.position}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-slate-500">
                      {new Date(app.applicationDate).toLocaleDateString()}
                    </span>
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                      app.status === 'applied' ? 'bg-blue-100 text-blue-800' :
                      app.status === 'interviewing' ? 'bg-purple-100 text-purple-800' :
                      app.status === 'offer' ? 'bg-green-100 text-green-800' :
                      app.status === 'rejected' ? 'bg-red-100 text-red-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
