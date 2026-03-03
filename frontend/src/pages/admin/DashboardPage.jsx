import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { categoryService } from '../../services/category.service.js'
import { productService } from '../../services/product.service.js'
import { FolderOpen, Package, Eye, ExternalLink } from 'lucide-react'

export default function DashboardPage() {
  const { tenant } = useAuth()
  const [stats, setStats] = useState({ categories: 0, products: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchStats() {
      try {
        const [categories, productsRes] = await Promise.all([
          categoryService.list(),
          productService.list({ limit: 1 }),
        ])
        setStats({
          categories: categories.length,
          products: productsRes.meta?.total || 0,
        })
      } catch {
        // silencioso — las stats no son criticas
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  const catalogUrl = tenant?.slug ? `/c/${tenant.slug}` : null

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">
          Resumen de tu catalogo
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        <StatCard
          icon={FolderOpen}
          label="Categorias"
          value={loading ? '...' : stats.categories}
          to="/admin/categories"
        />
        <StatCard
          icon={Package}
          label="Productos"
          value={loading ? '...' : stats.products}
          to="/admin/products"
        />
        {catalogUrl && (
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Eye className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-sm font-medium text-gray-500">Tu Catalogo</span>
            </div>
            <a
              href={catalogUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-primary-600 text-sm font-medium hover:underline"
            >
              Ver catalogo publico
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        )}
      </div>

      {/* Acciones rapidas */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="font-semibold text-gray-900 mb-4">Acciones rapidas</h2>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/admin/categories"
            className="px-4 py-2 bg-primary-50 text-primary-700 rounded-lg text-sm font-medium hover:bg-primary-100 transition-colors"
          >
            Gestionar Categorias
          </Link>
          <Link
            to="/admin/products"
            className="px-4 py-2 bg-primary-50 text-primary-700 rounded-lg text-sm font-medium hover:bg-primary-100 transition-colors"
          >
            Gestionar Productos
          </Link>
          <Link
            to="/admin/settings"
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
          >
            Configurar Negocio
          </Link>
        </div>
      </div>
    </div>
  )
}

function StatCard({ icon: Icon, label, value, to }) {
  return (
    <Link
      to={to}
      className="bg-white rounded-xl border border-gray-200 p-5 hover:border-primary-300 transition-colors"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 bg-primary-100 rounded-lg">
          <Icon className="w-5 h-5 text-primary-600" />
        </div>
        <span className="text-sm font-medium text-gray-500">{label}</span>
      </div>
      <p className="text-3xl font-bold text-gray-900">{value}</p>
    </Link>
  )
}
