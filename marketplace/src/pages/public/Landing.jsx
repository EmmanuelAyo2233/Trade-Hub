import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { Search, Shield, Zap, Store, ArrowRight, Package, Star, CheckCircle } from 'lucide-react'

const FEATURES = [
  { icon: Shield, title: 'Escrow Protection', description: 'Your money is held safely until you confirm delivery. Zero risk.', color: 'bg-brand-100 text-brand-700' },
  { icon: Zap,    title: 'Instant Payments',  description: 'Vendors get paid immediately after delivery confirmation.',       color: 'bg-emerald-100 text-emerald-700' },
  { icon: Store,  title: 'Verified Vendors',  description: 'Every seller is verified. Browse with complete confidence.',       color: 'bg-amber-100 text-amber-700' },
]

const STATS = [
  { label: 'Active Vendors',  value: '2,400+' },
  { label: 'Products Listed', value: '18,000+'},
  { label: 'Orders Completed',value: '95,000+'},
  { label: 'Customer Rating', value: '4.9 / 5' },
]

const SAMPLE_CATEGORIES = [
  { name: 'Electronics',    emoji: '📱', bg: 'bg-blue-100',   text: 'text-blue-700'   },
  { name: 'Fashion',        emoji: '👗', bg: 'bg-pink-100',   text: 'text-pink-700'   },
  { name: 'Home & Living',  emoji: '🏠', bg: 'bg-amber-100',  text: 'text-amber-700'  },
  { name: 'Beauty & Health',emoji: '💄', bg: 'bg-rose-100',   text: 'text-rose-700'   },
  { name: 'Sports',         emoji: '⚽', bg: 'bg-green-100',  text: 'text-green-700'  },
  { name: 'Food & Drinks',  emoji: '🍎', bg: 'bg-orange-100', text: 'text-orange-700' },
]

function Landing() {
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (search.trim()) navigate(`/products?search=${encodeURIComponent(search)}`)
    else navigate('/products')
  }

  return (
    <div className="overflow-hidden">
      {/* ── Hero ── */}
      <section className="relative bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 text-white overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-32 translate-x-32" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/5 rounded-full translate-y-24 -translate-x-16" />

        <div className="page-container relative py-20 md:py-28">
          <div className="max-w-2xl animate-slide-up">
            <div className="inline-flex items-center gap-2 bg-white/15 border border-white/20 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
              <CheckCircle size={14} className="text-emerald-400" /> Nigeria's Most Trusted Marketplace
            </div>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl leading-tight mb-5">
              Buy & Sell with<br />
              <span className="text-brand-300">Complete</span> Confidence
            </h1>
            <p className="text-brand-100 text-lg md:text-xl leading-relaxed mb-8 max-w-xl">
              Your money stays protected in escrow until you confirm delivery. Shop from verified vendors across Nigeria.
            </p>

            {/* Search bar */}
            <form onSubmit={handleSearch} className="flex gap-2 max-w-lg">
              <div className="relative flex-1">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search for products, brands, vendors…"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 bg-white text-slate-800 rounded-xl text-sm placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-brand-400"
                />
              </div>
              <button type="submit" className="px-5 py-3.5 bg-brand-400 hover:bg-brand-300 text-white font-semibold rounded-xl transition-colors flex-shrink-0">
                Search
              </button>
            </form>

            <div className="flex flex-wrap gap-2 mt-4">
              {['iPhone', 'Sneakers', 'Headphones', 'Home Decor'].map(t => (
                <button key={t} onClick={() => navigate(`/products?search=${t}`)}
                  className="text-xs bg-white/10 hover:bg-white/20 text-brand-100 px-3 py-1 rounded-full transition-colors">
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <section className="bg-white border-b border-slate-100 shadow-sm">
        <div className="page-container py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 divide-x divide-slate-100">
            {STATS.map(s => (
              <div key={s.label} className="text-center px-4 first:pl-0 last:pr-0">
                <p className="font-display font-bold text-2xl text-brand-700">{s.value}</p>
                <p className="text-xs text-slate-500 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="page-container py-14">
        <div className="flex items-center justify-between mb-7">
          <h2 className="section-title">Shop by Category</h2>
          <Link to="/products" className="text-sm text-brand-600 font-medium hover:underline flex items-center gap-1">
            All products <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {SAMPLE_CATEGORIES.map(cat => (
            <Link key={cat.name} to={`/products?category=${cat.name}`}
              className={`${cat.bg} rounded-2xl p-5 flex flex-col items-center gap-2 hover:scale-105 transition-transform cursor-pointer group`}>
              <span className="text-3xl group-hover:scale-110 transition-transform">{cat.emoji}</span>
              <span className={`text-xs font-semibold ${cat.text} text-center`}>{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section className="bg-slate-50 py-16">
        <div className="page-container">
          <div className="text-center mb-10">
            <h2 className="section-title mb-2">Why TradeHub?</h2>
            <p className="text-slate-500 max-w-md mx-auto text-sm">Built for Nigeria. Trusted by thousands. Your safety is our priority.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {FEATURES.map(f => (
              <div key={f.title} className="card p-6 hover:shadow-card-hover transition-shadow">
                <div className={`w-12 h-12 ${f.color} rounded-xl flex items-center justify-center mb-4`}>
                  <f.icon size={22} />
                </div>
                <h3 className="font-display font-semibold text-slate-900 text-lg mb-2">{f.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it Works ── */}
      <section className="page-container py-16">
        <div className="text-center mb-10">
          <h2 className="section-title mb-2">How It Works</h2>
          <p className="text-slate-500 text-sm">Simple. Transparent. Secure.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { step: '01', title: 'Browse & Add to Cart',  desc: 'Discover products from verified vendors.' },
            { step: '02', title: 'Pay Securely',           desc: 'Payment held in escrow by TradeHub.'     },
            { step: '03', title: 'Receive Your Order',     desc: 'Vendor ships. Track every step.'         },
            { step: '04', title: 'Confirm & Release',      desc: 'Confirm delivery. Vendor gets paid.'     },
          ].map((s, i) => (
            <div key={s.step} className="relative flex flex-col items-center text-center p-5">
              {i < 3 && <div className="hidden md:block absolute top-10 left-[60%] w-full h-0.5 bg-brand-100" />}
              <div className="w-14 h-14 bg-brand-600 text-white rounded-2xl flex items-center justify-center font-display font-bold text-lg mb-4 shadow-btn relative z-10">
                {s.step}
              </div>
              <h4 className="font-semibold text-slate-800 mb-1">{s.title}</h4>
              <p className="text-sm text-slate-500">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Vendor CTA ── */}
      <section className="bg-brand-700 py-16">  
        <div className="page-container text-center text-white">
          <Store size={40} className="mx-auto mb-4 text-brand-300" />
          <h2 className="font-display font-bold text-3xl mb-3">Start Selling Today</h2>
          <p className="text-brand-200 mb-7 max-w-md mx-auto">No website needed. Set up your store in minutes and reach buyers across Nigeria.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/products" className="px-7 py-3 bg-brand-600 border border-brand-500 text-white font-semibold rounded-xl hover:bg-brand-500 transition-colors">
              Browse Products
            </Link>
            <Link to="/register?role=vendor" className="px-7 py-3 bg-white text-brand-700 font-semibold rounded-xl hover:bg-brand-100 transition-colors">
              Become a Vendor
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
export default Landing;