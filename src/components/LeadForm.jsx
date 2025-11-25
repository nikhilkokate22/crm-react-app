import React, { useState } from 'react'
import apiClient from '../api/apiClient'

const LeadForm = ({ leadId, initialData, onClose }) => {
  const [formData, setFormData] = useState(initialData || {
    name: '',
    email: '',
    status: 'New',
    customerId: '',
  })
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      if (leadId) {
        await apiClient.put(`/api/leads/${leadId}`, formData)
      } else {
        await apiClient.post('/api/leads', formData)
      }
      onClose()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save lead')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="text-xl font-bold text-indigo-300">{leadId ? 'Edit' : 'Add'} Lead</h3>

      {error && <div className="p-3 bg-red-500/20 text-red-300 rounded-lg border border-red-500/50">{error}</div>}

      <div>
        <label className="block text-sm font-medium text-gray-300">Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="mt-1 w-full px-4 py-2 bg-slate-700/50 border border-purple-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white placeholder-gray-400 transition"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300">Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="mt-1 w-full px-4 py-2 bg-slate-700/50 border border-purple-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white placeholder-gray-400 transition"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300">Status</label>
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="mt-1 w-full px-4 py-2 bg-slate-700/50 border border-purple-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white transition"
        >
          <option value="New" className="bg-slate-800">New</option>
          <option value="Qualified" className="bg-slate-800">Qualified</option>
          <option value="Converted" className="bg-slate-800">Converted</option>
          <option value="Lost" className="bg-slate-800">Lost</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300">Customer ID (optional)</label>
        <input
          type="number"
          name="customerId"
          value={formData.customerId}
          onChange={handleChange}
          className="mt-1 w-full px-4 py-2 bg-slate-700/50 border border-purple-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white placeholder-gray-400 transition"
        />
      </div>

      <div className="flex gap-2 pt-4">
        <button type="submit" disabled={loading} className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-6 py-2 rounded-lg font-semibold transition duration-200 disabled:opacity-50 shadow-lg">
          {loading ? 'Saving...' : 'Save'}
        </button>
        <button type="button" onClick={onClose} className="bg-slate-600 hover:bg-slate-700 text-white px-6 py-2 rounded-lg font-semibold transition duration-200">
          Cancel
        </button>
      </div>
    </form>
  )
}

export default LeadForm
