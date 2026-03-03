import api from './api.js'

export const tenantService = {
  async get() {
    const { data } = await api.get('/tenant')
    return data.data
  },

  async update(tenantData) {
    const { data } = await api.put('/tenant', tenantData)
    return data.data
  },
}
