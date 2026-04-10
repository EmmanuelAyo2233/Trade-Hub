import { Link } from 'react-router-dom'
import { ShoppingCart, Store, Heart } from 'lucide-react'
import { useDispatch } from 'react-redux'
import { addToCart } from '../../store/cartSlice'
import { formatCurrency, imgUrl, truncate } from '../../utils/helpers'
import { Stars } from '../common'
import toast from 'react-hot-toast'

function ProductCard({ product, showCompare, onCompare, isCompared }) {
  const dispatch = useDispatch()

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    dispatch(addToCart(product))
    toast.success(`${product.name} added to cart!`)
  }

  return (
    <Link to={`/products/${product._id}`}
      className="card-hover flex flex-col group overflow-hidden animate-fade-in">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-slate-100">
        <img
          src={imgUrl(product.images?.[0])}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.stockQty === 0 && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="bg-white text-slate-800 text-xs font-bold px-3 py-1 rounded-full">Out of Stock</span>
          </div>
        )}
        {/* Compare checkbox */}
        {showCompare && (
          <button
            onClick={e => { e.preventDefault(); e.stopPropagation(); onCompare(product) }}
            className={`absolute top-2 left-2 w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors
              ${isCompared ? 'bg-brand-600 border-brand-600' : 'bg-white border-slate-300 hover:border-brand-400'}`}>
            {isCompared && <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>}
          </button>
        )}
        {/* Quick add btn */}
        {product.stockQty > 0 && (
          <button onClick={handleAddToCart}
            className="absolute bottom-2 right-2 w-9 h-9 bg-brand-600 text-white rounded-xl flex items-center justify-center
                       opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-200 shadow-btn">
            <ShoppingCart size={16} />
          </button>
        )}
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1 gap-2">
        {/* Category */}
        <span className="text-xs text-brand-600 font-semibold uppercase tracking-wider">{product.category}</span>

        {/* Name */}
        <h3 className="text-sm font-semibold text-slate-800 leading-snug line-clamp-2">{product.name}</h3>

        {/* Vendor */}
        {product.vendorId?.storeName && (
          <div className="flex items-center gap-1 text-xs text-slate-500">
            <Store size={11} />
            <span>{product.vendorId.storeName}</span>
          </div>
        )}

        {/* Price + rating */}
        <div className="flex items-end justify-between mt-auto pt-2">
          <span className="font-display font-bold text-brand-700 text-base">{formatCurrency(product.price)}</span>
          <div className="flex items-center gap-1">
            <Stars rating={product.avgRating || 4} />
            <span className="text-xs text-slate-400">({product.reviewCount || 0})</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
export default ProductCard;