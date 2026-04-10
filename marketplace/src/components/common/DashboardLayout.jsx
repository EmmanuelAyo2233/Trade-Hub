import { useState } from 'react'
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import {
  LayoutDashboard, Package, ShoppingBag, Wallet, AlertTriangle,
  LogOut, Menu, X, Store, ChevronRight, User
} from 'lucide-react'
import { selectCurrentUser, logout } from '../../store/authSlice'
import { authAPI } from '../../services/endpoints'
import toast from 'react-hot-toast'

const NAV = {
  buyer: [
    { to: '/buyer',        icon: LayoutDashboard, label: 'Dashboard'  },
    { to: '/buyer/orders', icon: ShoppingBag,     label: 'My Orders'  },
  ],
  vendor: [
    { to: '/vendor',              icon: LayoutDashboard, label: 'Dashboard'  },
    { to: '/vendor/products',     icon: Package,         label: 'My Products'},
    { to: '/vendor/orders',       icon: ShoppingBag,     label: 'Orders'     },
    { to: '/vendor/wallet',       icon: Wallet,          label: 'Wallet'     },
  ],
  admin: [
    { to: '/admin',           icon: LayoutDashboard, label: 'Overview'  },
    { to: '/admin/disputes',  icon: AlertTriangle,   label: 'Disputes'  },
  ],
}

function SidebarLink({ to, icon: Icon, label, exact }) {
  const { pathname } = useLocation()
  const active = exact ? pathname === to : pathname.startsWith(to) && (to !== '/vendor' && to !== '/buyer' && to !== '/admin' ? true : pathname === to)
  return (
    <Link to={to}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150
        ${active ? 'bg-brand-600 text-white shadow-btn' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}>
      <Icon size={18} />
      <span>{label}</span>
      {active && <ChevronRight size={14} className="ml-auto opacity-70" />}
    </Link>
  )
}

function DashboardLayout({ role }) {
  const [sideOpen, setSideOpen] = useState(false)
  const user     = useSelector(selectCurrentUser)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const links    = NAV[role] || []

  const handleLogout = async () => {
    try { await authAPI.logout() } catch {}
    dispatch(logout())
    navigate('/')
    toast.success('Logged out')
  }

  const Sidebar = () => (
    <aside className="w-60 bg-white border-r border-slate-100 flex flex-col h-full">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-slate-100">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-7 h-7 bg-brand-600 rounded-lg flex items-center justify-center">
            <Store size={14} className="text-white" />
          </div>
          <span className="font-display font-bold text-lg text-slate-900">Trade<span className="text-brand-600">Hub</span></span>
        </Link>
      </div>

      {/* User info */}
      <div className="px-4 py-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-brand-600 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-800 truncate">{user?.name}</p>
            <p className="text-xs text-slate-500 capitalize">{user?.role}</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {links.map(l => <SidebarLink key={l.to} {...l} />)}
        <div className="pt-2 border-t border-slate-100 mt-2">
          <Link to="/" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100">
            <Store size={18} /> Back to Store
          </Link>
        </div>
      </nav>

      {/* Logout */}
      <div className="px-3 pb-4">
        <button onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors">
          <LogOut size={18} /> Logout
        </button>
      </div>
    </aside>
  )

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Desktop sidebar */}
      <div className="hidden md:flex flex-col">
        <Sidebar />
      </div>

      {/* Mobile sidebar overlay */}
      {sideOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setSideOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-60 animate-slide-up">
            <Sidebar />
          </div>
        </div>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile topbar */}
        <div className="md:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-slate-100">
          <button onClick={() => setSideOpen(true)} className="btn-ghost px-2">
            <Menu size={20} />
          </button>
          <span className="font-display font-bold text-slate-900">TradeHub</span>
          <div className="w-8" />
        </div>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <div className="page-container py-6 page-enter">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
export default DashboardLayout;