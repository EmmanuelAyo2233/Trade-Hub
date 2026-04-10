import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, Clock, CheckCircle, AlertTriangle } from 'lucide-react'
import { useSelector } from 'react-redux'
import { selectCurrentUser } from '../../store/authSlice'
import { ordersAPI } from '../../services/endpoints'
import { PageLoader, SectionHeader } from '../../components/common'
import { OrderCard } from '../../components/order'
import { formatCurrency } from '../../utils/helpers'

// ── Buyer Dashboard ──────────────────────────────────────────
export function BuyerDashboard() {
  const user = useSelector(selectCurrentUser)
  const [orders, setOrders]   = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    ordersAPI.myOrders()
      .then(({ data }) => setOrders(data.orders || data || []))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const total     = orders.reduce((s, o) => s + o.totalAmount, 0)
  const pending   = orders.filter(o => ['pending','paid','processing','shipped'].includes(o.status)).length
  const completed = orders.filter(o => o.status === 'completed').length
  const disputed  = orders.filter(o => o.status === 'disputed').length

  const STATS = [
    { label: 'Total Orders',    value: orders.length, icon: ShoppingBag,  color: 'bg-brand-100 text-brand-700'    },
    { label: 'Active Orders',   value: pending,        icon: Clock,        color: 'bg-amber-100 text-amber-700'    },
    { label: 'Completed',       value: completed,      icon: CheckCircle,  color: 'bg-emerald-100 text-emerald-700'},
    { label: 'Total Spent',     value: formatCurrency(total), icon: ShoppingBag, color: 'bg-purple-100 text-purple-700' },
  ]

  return (
    <div>
      <SectionHeader title={`Hello, ${user?.name?.split(' ')[0]} 👋`} subtitle="Here's your order overview" />

      {/* Stats */}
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

      {/* Recent orders */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-semibold text-slate-800">Recent Orders</h2>
          <Link to="/buyer/orders" className="text-sm text-brand-600 hover:underline">View all</Link>
        </div>
        {loading ? <PageLoader /> : orders.length === 0 ? (
          <div className="text-center py-10">
            <ShoppingBag size={32} className="mx-auto text-slate-300 mb-3" />
            <p className="text-slate-500 text-sm">No orders yet.</p>
            <Link to="/products" className="btn-primary mt-4 text-sm">Start Shopping</Link>
          </div>
        ) : (
          <div className="space-y-3">
            {orders.slice(0, 5).map(o => <OrderCard key={o._id} order={o} />)}
          </div>
        )}
      </div>
    </div>
  )
}

export default BuyerDashboard;
