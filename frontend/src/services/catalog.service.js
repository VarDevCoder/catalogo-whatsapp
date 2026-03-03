import api from './api.js'

export const catalogService = {
  async getBySlug(slug) {
    const { data } = await api.get(`/catalog/${slug}`)
    return data.data
  },

  async getProducts(slug) {
    const { data } = await api.get(`/catalog/${slug}/products`)
    return data.data
  },

  async getProduct(slug, productId) {
    const { data } = await api.get(`/catalog/${slug}/products/${productId}`)
    return data.data
  },
}
