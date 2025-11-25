import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Nav = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 text-white shadow-2xl border-b border-purple-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <NavLink
              to="/"
              className="flex items-center gap-1 font-semibold text-lg hover:text-violet-300 transition duration-200"
            >
              <img src="/logo.png" alt="CRM Logo" className="h-10 w-22 rounded-md" />
              <span className="ml-1 text-sm">CRM app</span>
            </NavLink>

            {user && (
              <div className="flex items-center ml-4 space-x-6">
                <NavLink
                  to="/customers"
                  className={({ isActive }) =>
                    isActive
                      ? 'text-violet-100 underline decoration-indigo-400 underline-offset-4 font-semibold'
                      : 'text-gray-200 hover:text-violet-300 transition duration-200'
                  }
                >
                  Customers
                </NavLink>

                <NavLink
                  to="/leads"
                  className={({ isActive }) =>
                    isActive
                      ? 'text-violet-100 underline decoration-indigo-400 underline-offset-4 font-semibold'
                      : 'text-gray-200 hover:text-violet-300 transition duration-200'
                  }
                >
                  Leads
                </NavLink>
              </div>
            )}
          </div>

          <div className="flex items-center gap-4">
            {user && (
              <>
                <span className="text-sm text-gray-300">Hi, {user.username}</span>
                <button
                  onClick={handleLogout}
                  className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 px-4 py-2 rounded text-sm transition duration-200 shadow-lg"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Nav
