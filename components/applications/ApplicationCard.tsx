import Link from 'next/link'
import { JobApplication } from '@/types'
import { StatusBadge } from '@/components/StatusBadge'
import { ExternalLink } from 'lucide-react'

interface ApplicationCardProps {
  application: JobApplication
}

export function ApplicationCard({ application }: ApplicationCardProps) {
  return (
    <Link
      href={`/applications/${application.id}`}
      className="block bg-slate-900 border border-slate-800 hover:border-blue-500/50 rounded-lg p-6 transition"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white">{application.company}</h3>
          <p className="text-sm text-slate-400">{application.position}</p>
        </div>
        <StatusBadge status={application.status} />
      </div>

      <div className="space-y-2 text-sm text-slate-400">
        <p>Applied: {new Date(application.applicationDate).toLocaleDateString()}</p>
        {application.salary && <p>Salary: {application.salary}</p>}
        {application.jobUrl && (
          <a
            href={application.jobUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300"
            onClick={(e) => e.preventDefault()}
          >
            View Job <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>

      {application.notes && (
        <p className="mt-4 text-sm text-slate-300 line-clamp-2">{application.notes}</p>
      )}
    </Link>
  )
}
