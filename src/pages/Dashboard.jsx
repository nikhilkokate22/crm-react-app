import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Dashboard = () => {
  const { user } = useAuth()

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="bg-gradient-to-br from-slate-800 via-purple-800 to-slate-900 rounded-2xl shadow-2xl p-8 border border-purple-600/50">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">Welcome, {user?.username}! 👋</h1>
        <p className="text-gray-300 mb-8 text-lg">Manage your CRM data below:</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to="/customers"
            className="block p-8 bg-gradient-to-br from-violet-900/50 to-purple-900/50 border-2 border-violet-500/30 rounded-xl hover:shadow-2xl hover:border-violet-400/70 transition duration-300 group"
          >
            <h3 className="text-2xl font-bold text-violet-300 mb-2 group-hover:text-violet-200 transition">👥 Customers</h3>
            <p className="text-gray-400 group-hover:text-gray-300 transition">View and manage customer relationships</p>
          </Link>

          <Link
            to="/leads"
            className="block p-8 bg-gradient-to-br from-indigo-900/50 to-purple-900/50 border-2 border-indigo-500/30 rounded-xl hover:shadow-2xl hover:border-indigo-400/70 transition duration-300 group"
          >
            <h3 className="text-2xl font-bold text-indigo-300 mb-2 group-hover:text-indigo-200 transition">🎯 Leads</h3>
            <p className="text-gray-400 group-hover:text-gray-300 transition">Track and convert sales leads</p>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
