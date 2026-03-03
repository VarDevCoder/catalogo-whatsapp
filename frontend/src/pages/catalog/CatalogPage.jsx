import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { catalogService } from '../../services/catalog.service.js'
import { MessageCircle, Package, Star } from 'lucide-react'

export default function CatalogPage() {
  const { slug } = useParams()
  const [tenant, setTenant] = useState(null)
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchCatalog() {
      try {
        const [tenantData, productsData] = await Promise.all([
          catalogService.getBySlug(slug),
          catalogService.getProducts(slug),
        ])
        setTenant(tenantData)
        setCategories(productsData)
      } catch {
        setError('Catalogo no encontrado')
      } finally {
        setLoading(false)
      }
    }
    fetchCatalog()
  }, [slug])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h1 className="text-xl font-bold text-gray-900 mb-2">{error}</h1>
          <p className="text-gray-500">Verifica el link e intenta de nuevo</p>
        </div>
      </div>
    )
  }

  const whatsappBase = tenant?.whatsapp
    ? `https://wa.me/${tenant.whatsapp.replace(/\D/g, '')}`
    : null

  const sendWhatsApp = (product) => {
    if (!whatsappBase) return
    const msg = encodeURIComponent(
      `Hola! Me interesa: *${product.name}* ($${Number(product.price).toFixed(2)})`
    )
    window.open(`${whatsappBase}?text=${msg}`, '_blank')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            {tenant?.logoUrl && (
              <img
                src={tenant.logoUrl}
                alt={tenant.name}
                className="w-10 h-10 object-contain rounded-lg"
              />
            )}
            <div>
              <h1 className="font-bold text-gray-900">{tenant?.name}</h1>
              {tenant?.description && (
                <p className="text-sm text-gray-500">{tenant.description}</p>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Catalogo */}
      <main className="max-w-2xl mx-auto px-4 py-6">
        {categories.length === 0 ? (
          <div className="text-center py-16">
            <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">Este catalogo aun no tiene productos</p>
          </div>
        ) : (
          <div className="space-y-8">
            {categories.map((category) => (
              <section key={category.id}>
                <h2 className="text-lg font-bold text-gray-900 mb-3 px-1">
                  {category.name}
                </h2>
                <div className="space-y-3">
                  {category.products.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onWhatsApp={() => sendWhatsApp(product)}
                      hasWhatsApp={!!whatsappBase}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </main>

      {/* Boton flotante de WhatsApp */}
      {whatsappBase && (
        <a
          href={`${whatsappBase}?text=${encodeURIComponent('Hola! Quiero hacer un pedido')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors z-20"
        >
          <MessageCircle className="w-6 h-6" />
        </a>
      )}
    </div>
  )
}

function ProductCard({ product, onWhatsApp, hasWhatsApp }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="flex">
        {/* Info */}
        <div className="flex-1 p-4">
          <div className="flex items-start gap-1">
            <h3 className="font-medium text-gray-900">{product.name}</h3>
            {product.featured && (
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 shrink-0 mt-0.5" />
            )}
          </div>
          {product.description && (
            <p className="text-sm text-gray-500 mt-1 line-clamp-2">{product.description}</p>
          )}
          <div className="flex items-center gap-3 mt-3">
            <span className="text-lg font-bold text-gray-900">
              ${Number(product.price).toFixed(2)}
            </span>
            {hasWhatsApp && (
              <button
                onClick={onWhatsApp}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-500 text-white text-sm font-medium rounded-lg hover:bg-green-600 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Pedir
              </button>
            )}
          </div>
        </div>

        {/* Imagen */}
        {product.imageUrl && (
          <div className="w-28 h-28 shrink-0">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
        )}
      </div>
    </div>
  )
}
