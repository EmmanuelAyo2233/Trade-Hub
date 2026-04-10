import { Link } from 'react-router-dom'
import { Store, Mail, Phone } from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-16">
      <div className="page-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
                <Store size={16} className="text-white" />
              </div>
              <span className="font-display font-bold text-xl text-white">Trade<span className="text-brand-400">Hub</span></span>
            </div>
            <p className="text-sm text-slate-400 max-w-xs leading-relaxed">
              Nigeria's trusted marketplace. Buy and sell with confidence using our secure escrow payment system.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white text-sm mb-3">Marketplace</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/products" className="hover:text-white transition-colors">Browse Products</Link></li>
              <li><Link to="/register?role=vendor" className="hover:text-white transition-colors">Become a Vendor</Link></li>
              <li><Link to="/register" className="hover:text-white transition-colors">Create Account</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white text-sm mb-3">Support</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2"><Mail size={13} /> support@tradehub.ng</li>
              <li className="flex items-center gap-2"><Phone size={13} /> +234 800 000 0000</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-slate-500">
          <p>© 2024 TradeHub. All rights reserved.</p>
          <p>Powered by Paystack · Secured by SSL</p>
        </div>
      </div>
    </footer>
  )
}
export default Footer;