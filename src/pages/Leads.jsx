import React, { useEffect, useState } from 'react'
import apiClient from '../api/apiClient'
import LeadForm from '../components/LeadForm'

const Leads = () => {
  const [leads, setLeads] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    fetchLeads()
  }, [])

  const fetchLeads = async () => {
    try {
      setLoading(true)
      const response = await apiClient.get('/api/leads')
      setLeads(response.data)
      setError(null)
    } catch (err) {
      setError('Failed to load leads')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await apiClient.delete(`/api/leads/${id}`)
        setLeads(leads.filter(l => l.id !== id))
      } catch (err) {
        setError('Failed to delete lead')
        console.error(err)
      }
    }
  }

  const handleFormClose = () => {
    setShowForm(false)
    setEditingId(null)
    fetchLeads()
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Leads</h1>
        <button
          onClick={() => { setEditingId(null); setShowForm(true); }}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-6 py-2 rounded-lg font-semibold transition duration-200 shadow-lg"
        >
          + Add Lead
        </button>
      </div>

      {showForm && (
        <div className="mb-6 bg-gradient-to-br from-slate-800 via-purple-800 to-slate-800 p-6 rounded-xl shadow-lg border border-purple-600/50">
          <LeadForm
            leadId={editingId}
            initialData={editingId ? leads.find(l => l.id === editingId) : null}
            onClose={handleFormClose}
          />
        </div>
      )}

      {error && <div className="mb-4 p-4 bg-red-500/20 text-red-300 rounded-lg border border-red-500/50">{error}</div>}

      {loading ? (
        <div className="text-center py-12 text-gray-400">Loading...</div>
      ) : (
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl shadow-2xl overflow-hidden border border-purple-600/30">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-slate-900 to-purple-900 border-b border-purple-600/50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-indigo-300">Name</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-indigo-300">Email</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-indigo-300">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-indigo-300">Customer ID</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-indigo-300">Actions</th>
              </tr>
            </thead>
            <tbody>
              {leads.map(lead => (
                <tr key={lead.id} className="border-b border-purple-600/30 hover:bg-purple-800/30 transition">
                  <td className="px-6 py-4 text-gray-300">{lead.name}</td>
                  <td className="px-6 py-4 text-gray-400">{lead.email}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${lead.status === 'New' ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' : 'bg-gray-500/20 text-gray-400 border border-gray-500/30'}`}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-400">{lead.customerId || '-'}</td>
                  <td className="px-6 py-4 space-x-3">
                    <button
                      onClick={() => { setEditingId(lead.id); setShowForm(true); }}
                      className="text-indigo-400 hover:text-indigo-300 transition font-semibold text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(lead.id)}
                      className="text-red-400 hover:text-red-300 transition font-semibold text-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default Leads
