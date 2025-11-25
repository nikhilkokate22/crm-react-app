import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useAuth } from '../context/AuthContext'

const registerSchema = yup.object({
  username: yup.string().min(3, 'Username must be at least 3 characters').required(),
  password: yup.string().min(6, 'Password must be at least 6 characters').required(),
  confirmPassword: yup.string().oneOf([yup.ref('password')], 'Passwords must match').required(),
})

const Register = () => {
  const navigate = useNavigate()
  const { register: registerUser } = useAuth()
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(registerSchema),
  })

  const onSubmit = async (data) => {
    setError(null)
    setLoading(true)
    try {
      await registerUser(data.username, data.password)
      navigate('/login')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md bg-gradient-to-br from-slate-800 via-purple-800 to-slate-800 rounded-2xl shadow-2xl p-8 border border-purple-600/50 backdrop-blur-md">
        <h2 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">Register</h2>

        {error && (
          <div className="mb-4 p-4 bg-red-500/20 text-red-300 rounded-lg border border-red-500/50">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300">Username</label>
            <input
              type="text"
              {...register('username')}
              className="mt-1 w-full px-4 py-2 bg-slate-700/50 border border-purple-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent text-white placeholder-gray-400 transition"
              placeholder="Enter username"
            />
            {errors.username && <p className="text-red-400 text-sm mt-1">{errors.username.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300">Password</label>
            <input
              type="password"
              {...register('password')}
              className="mt-1 w-full px-4 py-2 bg-slate-700/50 border border-purple-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent text-white placeholder-gray-400 transition"
              placeholder="Enter password"
            />
            {errors.password && <p className="text-red-400 text-sm mt-1">{errors.password.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300">Confirm Password</label>
            <input
              type="password"
              {...register('confirmPassword')}
              className="mt-1 w-full px-4 py-2 bg-slate-700/50 border border-purple-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent text-white placeholder-gray-400 transition"
              placeholder="Confirm password"
            />
            {errors.confirmPassword && <p className="text-red-400 text-sm mt-1">{errors.confirmPassword.message}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white py-2 rounded-lg font-semibold transition duration-200 disabled:opacity-50 shadow-lg"
          >
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>

        <p className="text-center mt-4 text-sm text-gray-400">
          Already have an account? <Link to="/login" className="text-violet-400 hover:text-violet-300 transition">Login here</Link>
        </p>
      </div>
    </div>
  )
}

export default Register
