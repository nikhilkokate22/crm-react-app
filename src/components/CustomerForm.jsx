import React, { useState } from 'react'
import apiClient from '../api/apiClient'

const CustomerForm = ({ customerId, initialData, onClose }) => {
  const [formData, setFormData] = useState(initialData || {
    name: '',
    email: '',
    phone: '',
    company: '',
    status: 'Active',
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
      if (customerId) {
        await apiClient.put(`/api/customers/${customerId}`, formData)
      } else {
        await apiClient.post('/api/customers', formData)
      }
      onClose()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save customer')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="text-xl font-bold text-violet-300">{customerId ? 'Edit' : 'Add'} Customer</h3>

      {error && <div className="p-3 bg-red-500/20 text-red-300 rounded-lg border border-red-500/50">{error}</div>}

      <div>
        <label className="block text-sm font-medium text-gray-300">Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="mt-1 w-full px-4 py-2 bg-slate-700/50 border border-purple-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 text-white placeholder-gray-400 transition"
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
          className="mt-1 w-full px-4 py-2 bg-slate-700/50 border border-purple-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 text-white placeholder-gray-400 transition"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300">Phone</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="mt-1 w-full px-4 py-2 bg-slate-700/50 border border-purple-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 text-white placeholder-gray-400 transition"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300">Company</label>
        <input
          type="text"
          name="company"
          value={formData.company}
          onChange={handleChange}
          className="mt-1 w-full px-4 py-2 bg-slate-700/50 border border-purple-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 text-white placeholder-gray-400 transition"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300">Status</label>
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="mt-1 w-full px-4 py-2 bg-slate-700/50 border border-purple-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 text-white transition"
        >
          <option value="Active" className="bg-slate-800">Active</option>
          <option value="Inactive" className="bg-slate-800">Inactive</option>
        </select>
      </div>

      <div className="flex gap-2 pt-4">
        <button type="submit" disabled={loading} className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white px-6 py-2 rounded-lg font-semibold transition duration-200 disabled:opacity-50 shadow-lg">
          {loading ? 'Saving...' : 'Save'}
        </button>
        <button type="button" onClick={onClose} className="bg-slate-600 hover:bg-slate-700 text-white px-6 py-2 rounded-lg font-semibold transition duration-200">
          Cancel
        </button>
      </div>
    </form>
  )
}

export default CustomerForm
