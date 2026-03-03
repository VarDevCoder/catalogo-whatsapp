import api from './api.js'

export const authService = {
  async register({ email, password, name, tenantName, whatsapp }) {
    const { data } = await api.post('/auth/register', {
      email, password, name, tenantName, whatsapp,
    })
    return data.data
  },

  async login({ email, password }) {
    const { data } = await api.post('/auth/login', { email, password })
    return data.data
  },

  async me() {
    const { data } = await api.get('/auth/me')
    return data.data
  },
}
