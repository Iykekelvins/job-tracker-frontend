'use client'

import { useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { useApplication, useDeleteApplication } from '@/hooks/useApplicationQueries'
import { StatusBadge } from '@/components/StatusBadge'
import { ExternalLink, Trash2, Edit } from 'lucide-react'

export default function ApplicationDetailPage() {
  const router = useRouter()
  const params = useParams()
  const id = params.id as string
  const { data: application, isLoading } = useApplication(id)
  const { mutate: deleteApplication, isPending: isDeleting } = useDeleteApplication()
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-slate-400">Loading...</p>
      </div>
    )
  }

  if (!application) {
    return (
      <div className="flex-1 flex flex-col">
        <div className="bg-slate-900 border-b border-slate-800 px-8 py-6">
          <h1 className="text-3xl font-bold text-white">Application Not Found</h1>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <Link href="/applications" className="text-blue-400 hover:text-blue-300">
            Back to Applications
          </Link>
        </div>
      </div>
    )
  }

  const handleDelete = () => {
    deleteApplication(id, {
      onSuccess: () => {
        router.push('/applications')
      },
    })
  }

  return (
    <div className="flex-1 flex flex-col">
      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-800 px-8 py-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">{application.company}</h1>
            <p className="text-slate-400">{application.position}</p>
          </div>
          <div className="flex gap-2">
            <Link
              href={`/applications/${id}/edit`}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition"
            >
              <Edit className="w-4 h-4" />
              Edit
            </Link>
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="flex items-center gap-2 px-4 py-2 bg-red-600/10 hover:bg-red-600/20 text-red-400 text-sm font-medium rounded-lg transition border border-red-600/20"
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </button>
          </div>
        </div>
        <StatusBadge status={application.status} />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-8">
        <div className="max-w-2xl space-y-8">
          {/* Basic Info */}
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Application Details</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-slate-400">Applied Date</p>
                  <p className="text-white font-medium">
                    {new Date(application.applicationDate).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Status</p>
                  <p className="text-white font-medium capitalize mt-1">
                    {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                  </p>
                </div>
              </div>

              {application.salary && (
                <div>
                  <p className="text-sm text-slate-400">Salary</p>
                  <p className="text-white font-medium">{application.salary}</p>
                </div>
              )}

              {application.jobUrl && (
                <div>
                  <p className="text-sm text-slate-400 mb-2">Job URL</p>
                  <a
                    href={application.jobUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300"
                  >
                    View Job Posting
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Notes */}
          {application.notes && (
            <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-white mb-4">Notes</h2>
              <p className="text-slate-300 whitespace-pre-wrap">{application.notes}</p>
            </div>
          )}

          {/* Metadata */}
          <div className="text-xs text-slate-500 pt-4 border-t border-slate-800">
            <p>Created: {new Date(application.createdAt).toLocaleString()}</p>
            <p>Last updated: {new Date(application.updatedAt).toLocaleString()}</p>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6 max-w-sm">
            <h3 className="text-lg font-semibold text-white mb-2">Delete Application?</h3>
            <p className="text-slate-400 text-sm mb-6">
              This action cannot be undone. Are you sure you want to delete this application?
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-lg transition"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 disabled:bg-red-600/50 disabled:cursor-not-allowed text-white font-medium rounded-lg transition"
              >
                {isDeleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
