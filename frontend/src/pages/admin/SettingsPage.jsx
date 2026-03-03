import { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext.jsx'
import { tenantService } from '../../services/tenant.service.js'
import toast from 'react-hot-toast'
import { Settings, Copy, Check } from 'lucide-react'

export default function SettingsPage() {
  const { tenant, setTenant } = useAuth()
  const [form, setForm] = useState({
    name: '', description: '', whatsapp: '', logoUrl: '',
  })
  const [saving, setSaving] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (tenant) {
      setForm({
        name: tenant.name || '',
        description: tenant.description || '',
        whatsapp: tenant.whatsapp || '',
        logoUrl: tenant.logoUrl || '',
      })
    }
  }, [tenant])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const updated = await tenantService.update(form)
      setTenant(updated)
      toast.success('Configuracion guardada')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error al guardar')
    } finally {
      setSaving(false)
    }
  }

  const catalogUrl = tenant?.slug
    ? `${window.location.origin}/c/${tenant.slug}`
    : ''

  const handleCopy = () => {
    navigator.clipboard.writeText(catalogUrl)
    setCopied(true)
    toast.success('Link copiado!')
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Configuracion</h1>
        <p className="text-gray-500 mt-1">Datos de tu negocio</p>
      </div>

      {/* Link del catalogo */}
      {catalogUrl && (
        <div className="bg-primary-50 rounded-xl border border-primary-200 p-5 mb-6">
          <p className="text-sm font-medium text-primary-800 mb-2">
            Link de tu catalogo publico
          </p>
          <div className="flex items-center gap-2">
            <code className="flex-1 text-sm bg-white px-3 py-2 rounded-lg border border-primary-200 text-primary-700 truncate">
              {catalogUrl}
            </code>
            <button
              onClick={handleCopy}
              className="p-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors shrink-0"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>
      )}

      {/* Form */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-gray-100 rounded-lg">
            <Settings className="w-5 h-5 text-gray-600" />
          </div>
          <h2 className="font-semibold text-gray-900">Datos del Negocio</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nombre del negocio
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Descripcion
            </label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none resize-none"
              placeholder="Describe tu negocio..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              WhatsApp
            </label>
            <input
              type="text"
              value={form.whatsapp}
              onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
              placeholder="+52 1 55 1234 5678"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              URL del Logo
            </label>
            <input
              type="url"
              value={form.logoUrl}
              onChange={(e) => setForm({ ...form, logoUrl: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
              placeholder="https://..."
            />
            {form.logoUrl && (
              <img
                src={form.logoUrl}
                alt="Logo preview"
                className="mt-2 w-20 h-20 object-contain rounded-lg border border-gray-200"
              />
            )}
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full bg-primary-600 text-white py-2.5 rounded-lg font-medium hover:bg-primary-700 disabled:opacity-50 transition-colors"
          >
            {saving ? 'Guardando...' : 'Guardar Cambios'}
          </button>
        </form>
      </div>
    </div>
  )
}
