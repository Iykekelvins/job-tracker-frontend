'use client'

import { useState } from 'react'
import { JobApplication } from '@/types'
import { APPLICATION_STATUSES } from '@/lib/constants'

interface ApplicationFormProps {
  onSubmit: (data: Omit<JobApplication, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => Promise<void>
  initialData?: JobApplication
  isLoading?: boolean
}

export function ApplicationForm({
  onSubmit,
  initialData,
  isLoading = false,
}: ApplicationFormProps) {
  const [company, setCompany] = useState(initialData?.company || '')
  const [position, setPosition] = useState(initialData?.position || '')
  const [jobUrl, setJobUrl] = useState(initialData?.jobUrl || '')
  const [applicationDate, setApplicationDate] = useState(
    initialData?.applicationDate || new Date().toISOString().split('T')[0]
  )
  const [status, setStatus] = useState(initialData?.status || 'applied')
  const [salary, setSalary] = useState(initialData?.salary || '')
  const [notes, setNotes] = useState(initialData?.notes || '')
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!company.trim() || !position.trim()) {
      setError('Company and position are required')
      return
    }

    try {
      await onSubmit({
        company: company.trim(),
        position: position.trim(),
        jobUrl: jobUrl.trim() || undefined,
        applicationDate,
        status: status as any,
        salary: salary.trim() || undefined,
        notes: notes.trim() || undefined,
        interviewDates: [],
      })
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to save application'
      setError(message)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
          <p className="text-red-400 text-sm">{error}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Company */}
        <div>
          <label htmlFor="company" className="block text-sm font-medium text-slate-200 mb-2">
            Company Name <span className="text-red-400">*</span>
          </label>
          <input
            id="company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="e.g., Google"
            className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
          />
        </div>

        {/* Position */}
        <div>
          <label htmlFor="position" className="block text-sm font-medium text-slate-200 mb-2">
            Position Title <span className="text-red-400">*</span>
          </label>
          <input
            id="position"
            type="text"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            placeholder="e.g., Senior Engineer"
            className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Application Date */}
        <div>
          <label htmlFor="applicationDate" className="block text-sm font-medium text-slate-200 mb-2">
            Application Date <span className="text-red-400">*</span>
          </label>
          <input
            id="applicationDate"
            type="date"
            value={applicationDate}
            onChange={(e) => setApplicationDate(e.target.value)}
            className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
          />
        </div>

        {/* Status */}
        <div>
          <label htmlFor="status" className="block text-sm font-medium text-slate-200 mb-2">
            Status <span className="text-red-400">*</span>
          </label>
          <select
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
          >
            {APPLICATION_STATUSES.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Job URL */}
      <div>
        <label htmlFor="jobUrl" className="block text-sm font-medium text-slate-200 mb-2">
          Job URL
        </label>
        <input
          id="jobUrl"
          type="url"
          value={jobUrl}
          onChange={(e) => setJobUrl(e.target.value)}
          placeholder="https://example.com/job"
          className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
        />
      </div>

      {/* Salary */}
      <div>
        <label htmlFor="salary" className="block text-sm font-medium text-slate-200 mb-2">
          Salary (optional)
        </label>
        <input
          id="salary"
          type="text"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
          placeholder="e.g., $120k - $150k"
          className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
        />
      </div>

      {/* Notes */}
      <div>
        <label htmlFor="notes" className="block text-sm font-medium text-slate-200 mb-2">
          Notes
        </label>
        <textarea
          id="notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Add any notes about this application..."
          rows={4}
          className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition resize-none"
        />
      </div>

      <div className="flex gap-4 pt-6">
        <button
          type="submit"
          disabled={isLoading}
          className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-600/50 disabled:cursor-not-allowed text-white font-medium rounded-lg transition"
        >
          {isLoading ? 'Saving...' : initialData ? 'Update Application' : 'Create Application'}
        </button>
      </div>
    </form>
  )
}
