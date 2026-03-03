import api from './api.js'

export const categoryService = {
  async list() {
    const { data } = await api.get('/categories')
    return data.data
  },

  async getById(id) {
    const { data } = await api.get(`/categories/${id}`)
    return data.data
  },

  async create(categoryData) {
    const { data } = await api.post('/categories', categoryData)
    return data.data
  },

  async update(id, categoryData) {
    const { data } = await api.put(`/categories/${id}`, categoryData)
    return data.data
  },

  async remove(id) {
    const { data } = await api.delete(`/categories/${id}`)
    return data.data
  },
}
