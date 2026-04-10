import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectIsAuth, selectUserRole } from '../store/authSlice'

// Layouts
import PublicLayout from '../components/common/PublicLayout'
import DashboardLayout from '../components/common/DashboardLayout'

// Public pages
import Landing        from '../pages/public/Landing'
import ProductListing from '../pages/public/ProductListing'
import ProductDetail  from '../pages/public/ProductDetail'
import VendorStore    from '../pages/public/VendorStore'
import Cart           from '../pages/public/Cart'
import Checkout       from '../pages/public/Checkout'

// Auth pages
import Login    from '../pages/auth/Login'
import Register from '../pages/auth/Register'

// Buyer pages
import BuyerDashboard from '../pages/buyer/BuyerDashboard'
import MyOrders       from '../pages/buyer/MyOrders'
import OrderDetail    from '../pages/buyer/OrderDetail'

// Vendor pages
import VendorDashboard from '../pages/vendor/VendorDashboard'
import MyProducts      from '../pages/vendor/MyProducts'
import AddProduct      from '../pages/vendor/AddProduct'
import EditProduct     from '../pages/vendor/EditProduct'
import VendorOrders    from '../pages/vendor/VendorOrders'
import VendorWallet    from '../pages/vendor/VendorWallet'

// Admin pages
import AdminDashboard from '../pages/admin/AdminDashboard'
import DisputeList    from '../pages/admin/DisputeList'
import DisputeDetail  from '../pages/admin/DisputeDetail'

function ProtectedRoute({ children, roles }) {
  const isAuth = useSelector(selectIsAuth)
  const role   = useSelector(selectUserRole)
  if (!isAuth) return <Navigate to="/login" replace />
  if (roles && !roles.includes(role)) return <Navigate to="/" replace />
  return children
}

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route element={<PublicLayout />}>
          <Route path="/"           element={<Landing />} />
          <Route path="/products"   element={<ProductListing />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/store/:slug" element={<VendorStore />} />
          <Route path="/cart"       element={<Cart />} />
          <Route path="/checkout"   element={<ProtectedRoute roles={['buyer']}><Checkout /></ProtectedRoute>} />
        </Route>

        {/* Auth */}
        <Route path="/login"    element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Buyer Dashboard */}
        <Route path="/buyer" element={<ProtectedRoute roles={['buyer']}><DashboardLayout role="buyer" /></ProtectedRoute>}>
          <Route index element={<BuyerDashboard />} />
          <Route path="orders"      element={<MyOrders />} />
          <Route path="orders/:id"  element={<OrderDetail />} />
        </Route>

        {/* Vendor Dashboard */}
        <Route path="/vendor" element={<ProtectedRoute roles={['vendor']}><DashboardLayout role="vendor" /></ProtectedRoute>}>
          <Route index element={<VendorDashboard />} />
          <Route path="products"          element={<MyProducts />} />
          <Route path="products/new"      element={<AddProduct />} />
          <Route path="products/:id/edit" element={<EditProduct />} />
          <Route path="orders"            element={<VendorOrders />} />
          <Route path="wallet"            element={<VendorWallet />} />
        </Route>

        {/* Admin Dashboard */}
        <Route path="/admin" element={<ProtectedRoute roles={['admin']}><DashboardLayout role="admin" /></ProtectedRoute>}>
          <Route index element={<AdminDashboard />} />
          <Route path="disputes"      element={<DisputeList />} />
          <Route path="disputes/:id"  element={<DisputeDetail />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
export default AppRouter;