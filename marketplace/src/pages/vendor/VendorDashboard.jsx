import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Package, ShoppingBag, Wallet, TrendingUp, Plus } from 'lucide-react'
import { useSelector } from 'react-redux'
import { selectCurrentUser } from '../../store/authSlice'
import { vendorsAPI, ordersAPI, walletAPI } from '../../services/endpoints'
import { PageLoader, SectionHeader } from '../../components/common'
import { OrderCard } from '../../components/order'
import { formatCurrency } from '../../utils/helpers'

function VendorDashboard() {
  const user = useSelector(selectCurrentUser)
  const [stats, setStats]   = useState(null)
  const [orders, setOrders] = useState([])
  const [wallet, setWallet] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      vendorsAPI.getStats().catch(() => ({ data: {} })),
      ordersAPI.vendorOrders().catch(() => ({ data: [] })),
      walletAPI.getMe().catch(() => ({ data: {} })),
    ]).then(([s, o, w]) => {
      setStats(s.data?.stats || s.data)
      setOrders(o.data?.orders || o.data || [])
      setWallet(w.data?.wallet || w.data)
    }).finally(() => setLoading(false))
  }, [])

  const STATS = [
    { label: 'Total Products',  value: stats?.productCount || 0,              icon: Package,    color: 'bg-brand-100 text-brand-700'     },
    { label: 'Total Orders',    value: stats?.orderCount   || orders.length,  icon: ShoppingBag,color: 'bg-emerald-100 text-emerald-700'  },
    { label: 'Available',       value: formatCurrency(wallet?.availableBalance || 0), icon: Wallet, color: 'bg-amber-100 text-amber-700'  },
    { label: 'Total Earned',    value: formatCurrency(wallet?.totalEarned     || 0), icon: TrendingUp, color: 'bg-purple-100 text-purple-700'},
  ]

  return (
    <div>
      <SectionHeader
        title={`Welcome back 👋`}
        subtitle="Your store performance"
        action={<Link to="/vendor/products/new" className="btn-primary gap-2"><Plus size={15} /> Add Product</Link>}
      />

      {loading ? <PageLoader /> : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {STATS.map(s => (
              <div key={s.label} className="stat-card">
                <div className={`stat-icon ${s.color}`}><s.icon size={20} /></div>
                <div>
                  <p className="font-display font-bold text-xl text-slate-900">{s.value}</p>
                  <p className="text-xs text-slate-500">{s.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Pending orders */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-semibold text-slate-800">Recent Orders</h2>
              <Link to="/vendor/orders" className="text-sm text-brand-600 hover:underline">View all</Link>
            </div>
            {orders.length === 0 ? (
              <p className="text-sm text-slate-500 py-4 text-center">No orders yet. Share your store link!</p>
            ) : (
              <div className="space-y-3">
                {orders.slice(0, 5).map(o => <OrderCard key={o._id} order={o} linkBase="/vendor/orders" />)}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}
export default VendorDashboard;