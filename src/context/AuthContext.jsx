import React, { createContext, useContext, useState, useEffect } from 'react'
import apiClient from '../api/apiClient'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Check if user is already logged in (from localStorage)
  useEffect(() => {
    const token = localStorage.getItem('authToken')
    const userId = localStorage.getItem('userId')
    const username = localStorage.getItem('username')
    
    if (token && userId && username) {
      setUser({ token, userId, username })
    }
    setLoading(false)
  }, [])

  const login = async (username, password) => {
    try {
      const response = await apiClient.post('/api/auth/login', {
        username,
        password,
      })
      const { token, userId, username: uname } = response.data
      
      localStorage.setItem('authToken', token)
      localStorage.setItem('userId', userId)
      localStorage.setItem('username', uname)
      
      setUser({ token, userId, username: uname })
      return response.data
    } catch (error) {
      throw error
    }
  }

  const register = async (username, password) => {
    try {
      const response = await apiClient.post('/api/auth/register', {
        username,
        password,
      })
      return response.data
    } catch (error) {
      throw error
    }
  }

  const logout = () => {
    localStorage.removeItem('authToken')
    localStorage.removeItem('userId')
    localStorage.removeItem('username')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
