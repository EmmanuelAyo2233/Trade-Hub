import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { ShoppingCart, User, Store, LogOut, Menu, X, Search, Bell } from 'lucide-react'
import { selectIsAuth, selectCurrentUser, logout } from '../../store/authSlice'
import { selectCartCount } from '../../store/cartSlice'
import { authAPI } from '../../services/endpoints'
import toast from 'react-hot-toast'

function Navbar() {
  const [menuOpen, setMenuOpen]     = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [searchVal, setSearchVal]   = useState('')
  const dispatch   = useDispatch()
  const navigate   = useNavigate()
  const location   = useLocation()
  const isAuth     = useSelector(selectIsAuth)
  const user       = useSelector(selectCurrentUser)
  const cartCount  = useSelector(selectCartCount)

  const handleLogout = async () => {
    try { await authAPI.logout() } catch {}
    dispatch(logout())
    navigate('/')
    toast.success('Logged out')
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchVal.trim()) navigate(`/products?search=${encodeURIComponent(searchVal.trim())}`)
  }

  const getDashboardLink = () => {
    if (!user) return '/'
    return user.role === 'vendor' ? '/vendor' : user.role === 'admin' ? '/admin' : '/buyer'
  }

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-100 shadow-sm">
      <div className="page-container">
        <div className="flex items-center gap-4 h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
              <Store size={16} className="text-white" />
            </div>
            <span className="font-display font-bold text-xl text-slate-900">Trade<span className="text-brand-600">Hub</span></span>
          </Link>

          {/* Search — hidden on mobile */}
          <form onSubmit={handleSearch} className="flex-1 max-w-xl hidden md:flex items-center gap-2 mx-4">
            <div className="relative w-full">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search products, vendors…"
                value={searchVal}
                onChange={e => setSearchVal(e.target.value)}
                className="input pl-9 py-2 text-sm"
              />
            </div>
          </form>

          {/* Right actions */}
          <div className="flex items-center gap-2 ml-auto">
            {/* Cart */}
            <Link to="/cart" className="relative btn-ghost px-2.5">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-brand-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </Link>

            {isAuth ? (
              <div className="relative">
                <button onClick={() => setUserMenuOpen(o => !o)}
                  className="flex items-center gap-2 pl-1 pr-3 py-1 rounded-xl hover:bg-slate-100 transition-colors">
                  <div className="w-8 h-8 bg-brand-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {user?.name?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <span className="text-sm font-medium text-slate-700 hidden sm:block">{user?.name?.split(' ')[0]}</span>
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-52 card shadow-card-hover py-1 animate-slide-down" onMouseLeave={() => setUserMenuOpen(false)}>
                    <div className="px-4 py-2.5 border-b border-slate-100">
                      <p className="text-sm font-semibold text-slate-800">{user?.name}</p>
                      <p className="text-xs text-slate-500 capitalize">{user?.role}</p>
                    </div>
                    <Link to={getDashboardLink()} onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50">
                      <User size={15} /> Dashboard
                    </Link>
                    <button onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50">
                      <LogOut size={15} /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login"    className="btn-ghost text-sm hidden sm:flex">Login</Link>
                <Link to="/register" className="btn-primary text-sm py-2">Sign up</Link>
              </div>
            )}

            {/* Mobile menu toggle */}
            <button className="btn-ghost px-2 md:hidden" onClick={() => setMenuOpen(o => !o)}>
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile search + nav */}
        {menuOpen && (
          <div className="md:hidden pb-4 space-y-3 border-t border-slate-100 pt-3 animate-slide-down">
            <form onSubmit={handleSearch} className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search products…"
                value={searchVal}
                onChange={e => setSearchVal(e.target.value)}
                className="input pl-9 text-sm"
              />
            </form>
            <div className="flex flex-col gap-1">
              <Link to="/products"   className="btn-ghost justify-start" onClick={() => setMenuOpen(false)}>Browse Products</Link>
              {!isAuth && <Link to="/login" className="btn-ghost justify-start" onClick={() => setMenuOpen(false)}>Login</Link>}
              {isAuth  && <Link to={getDashboardLink()} className="btn-ghost justify-start" onClick={() => setMenuOpen(false)}>Dashboard</Link>}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
export default Navbar;