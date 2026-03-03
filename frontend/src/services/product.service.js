import api from './api.js'

export const productService = {
  async list({ page = 1, limit = 20, categoryId, available } = {}) {
    const params = { page, limit }
    if (categoryId) params.categoryId = categoryId
    if (available !== undefined) params.available = available
    const { data } = await api.get('/products', { params })
    return data
  },

  async getById(id) {
    const { data } = await api.get(`/products/${id}`)
    return data.data
  },

  async create(productData) {
    const { data } = await api.post('/products', productData)
    return data.data
  },

  async update(id, productData) {
    const { data } = await api.put(`/products/${id}`, productData)
    return data.data
  },

  async remove(id) {
    const { data } = await api.delete(`/products/${id}`)
    return data.data
  },
}
