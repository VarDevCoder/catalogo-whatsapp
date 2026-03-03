import { createContext, useContext, useState, useEffect } from 'react'
import { authService } from '../services/auth.service.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [tenant, setTenant] = useState(null)
  const [loading, setLoading] = useState(true)

  // Obtener datos del usuario autenticado
  const fetchMe = async () => {
    const data = await authService.me()
    // me() retorna { id, email, name, role, tenant: { id, name, slug, plan } }
    const { tenant: tenantData, ...userData } = data
    setUser(userData)
    setTenant(tenantData)
  }

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      fetchMe()
        .catch(() => localStorage.clear())
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [])

  const login = async (credentials) => {
    const data = await authService.login(credentials)
    localStorage.setItem('token', data.accessToken)
    localStorage.setItem('refreshToken', data.refreshToken)
    setUser(data.user)
    // login no retorna tenant, traerlo con me()
    await fetchMe()
    return data
  }

  const register = async (formData) => {
    const data = await authService.register(formData)
    localStorage.setItem('token', data.accessToken)
    localStorage.setItem('refreshToken', data.refreshToken)
    setUser(data.user)
    setTenant(data.tenant)
    return data
  }

  const logout = () => {
    localStorage.clear()
    setUser(null)
    setTenant(null)
  }

  return (
    <AuthContext.Provider value={{ user, tenant, loading, login, register, logout, setTenant }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth debe usarse dentro de AuthProvider')
  return context
}
