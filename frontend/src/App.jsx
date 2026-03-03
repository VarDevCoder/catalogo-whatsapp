import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import AdminLayout from './components/AdminLayout.jsx'
import LoginPage from './pages/auth/LoginPage.jsx'
import RegisterPage from './pages/auth/RegisterPage.jsx'
import DashboardPage from './pages/admin/DashboardPage.jsx'
import CategoriesPage from './pages/admin/CategoriesPage.jsx'
import ProductsPage from './pages/admin/ProductsPage.jsx'
import SettingsPage from './pages/admin/SettingsPage.jsx'
import CatalogPage from './pages/catalog/CatalogPage.jsx'

export default function App() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600" />
      </div>
    )
  }

  return (
    <Routes>
      {/* Rutas publicas — auth */}
      <Route path="/login" element={user ? <Navigate to="/admin" replace /> : <LoginPage />} />
      <Route path="/register" element={user ? <Navigate to="/admin" replace /> : <RegisterPage />} />

      {/* Rutas protegidas — admin */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="categories" element={<CategoriesPage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>

      {/* Ruta publica — catalogo del cliente */}
      <Route path="/c/:slug" element={<CatalogPage />} />

      {/* Redirect raiz */}
      <Route path="/" element={<Navigate to={user ? '/admin' : '/login'} replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
