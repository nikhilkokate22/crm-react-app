import React, { useEffect, useState } from 'react'
import apiClient from '../api/apiClient'
import CustomerForm from '../components/CustomerForm'

const Customers = () => {
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    fetchCustomers()
  }, [])

  const fetchCustomers = async () => {
    try {
      setLoading(true)
      const response = await apiClient.get('/api/customers')
      setCustomers(response.data)
      setError(null)
    } catch (err) {
      setError('Failed to load customers')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await apiClient.delete(`/api/customers/${id}`)
        setCustomers(customers.filter(c => c.id !== id))
      } catch (err) {
        setError('Failed to delete customer')
        console.error(err)
      }
    }
  }

  const handleFormClose = () => {
    setShowForm(false)
    setEditingId(null)
    fetchCustomers()
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">Customers</h1>
        <button
          onClick={() => { setEditingId(null); setShowForm(true); }}
          className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white px-6 py-2 rounded-lg font-semibold transition duration-200 shadow-lg"
        >
          + Add Customer
        </button>
      </div>

      {showForm && (
        <div className="mb-6 bg-gradient-to-br from-slate-800 via-purple-800 to-slate-800 p-6 rounded-xl shadow-lg border border-purple-600/50">
          <CustomerForm
            customerId={editingId}
            initialData={editingId ? customers.find(c => c.id === editingId) : null}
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
                <th className="px-6 py-4 text-left text-sm font-semibold text-violet-300">Name</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-violet-300">Email</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-violet-300">Phone</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-violet-300">Company</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-violet-300">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-violet-300">Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.map(customer => (
                <tr key={customer.id} className="border-b border-purple-600/30 hover:bg-purple-800/30 transition">
                  <td className="px-6 py-4 text-gray-300">{customer.name}</td>
                  <td className="px-6 py-4 text-gray-400">{customer.email}</td>
                  <td className="px-6 py-4 text-gray-400">{customer.phone}</td>
                  <td className="px-6 py-4 text-gray-400">{customer.company}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${customer.status === 'Active' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-gray-500/20 text-gray-400 border border-gray-500/30'}`}>
                      {customer.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 space-x-3">
                    <button
                      onClick={() => { setEditingId(customer.id); setShowForm(true); }}
                      className="text-violet-400 hover:text-violet-300 transition font-semibold text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(customer.id)}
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

export default Customers
