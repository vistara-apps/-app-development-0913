import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate checking for existing session
    const mockUser = {
      userId: 'user-123',
      email: 'user@example.com',
      subscriptionPlan: 'free',
      createdAt: new Date().toISOString()
    }
    setUser(mockUser)
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    // Mock login implementation
    const mockUser = {
      userId: 'user-123',
      email: email,
      subscriptionPlan: 'free',
      createdAt: new Date().toISOString()
    }
    setUser(mockUser)
    return mockUser
  }

  const logout = () => {
    setUser(null)
  }

  const value = {
    user,
    login,
    logout,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}