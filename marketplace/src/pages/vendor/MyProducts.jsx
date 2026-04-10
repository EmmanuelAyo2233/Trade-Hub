import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Pencil, Trash2, Package, ToggleLeft, ToggleRight } from 'lucide-react'
import { productsAPI } from '../../services/endpoints'
import { PageLoader, EmptyState, SectionHeader, ConfirmDialog } from '../../components/common'
import { formatCurrency, imgUrl, truncate } from '../../utils/helpers'
import toast from 'react-hot-toast'

function MyProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading]   = useState(true)
  const [deleteId, setDeleteId] = useState(null)
  const [deleting, setDeleting] = useState(false)

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const { data } = await productsAPI.myProducts()
      setProducts(data.products || data || [])
    } catch { toast.error('Failed to load products') }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchProducts() }, [])

  const handleDelete = async () => {
    setDeleting(true)
    try {
      await productsAPI.delete(deleteId)
      toast.success('Product deleted')
      setDeleteId(null)
      fetchProducts()
    } catch { toast.error('Failed to delete product') }
    finally { setDeleting(false) }
  }

  const handleToggle = async (product) => {
    try {
      const form = new FormData()
      form.append('isActive', !product.isActive)
      await productsAPI.update(product._id, form)
      setProducts(prev => prev.map(p => p._id === product._id ? { ...p, isActive: !p.isActive } : p))
      toast.success(product.isActive ? 'Product hidden from store' : 'Product now visible')
    } catch { toast.error('Failed to update product') }
  }

  return (
    <div>
      <SectionHeader
        title="My Products"
        subtitle={`${products.length} product${products.length !== 1 ? 's' : ''} listed`}
        action={
          <Link to="/vendor/products/new" className="btn-primary gap-2">
            <Plus size={15} /> Add Product
          </Link>
        }
      />

      {loading ? <PageLoader /> : products.length === 0 ? (
        <EmptyState
          icon={Package}
          title="No products yet"
          description="Start by adding your first product to your store."
          action={<Link to="/vendor/products/new" className="btn-primary gap-2"><Plus size={15} /> Add Product</Link>}
        />
      ) : (
        <div className="card overflow-hidden">
          {/* Table header */}
          <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-3 bg-slate-50 border-b border-slate-100 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            <div className="col-span-5">Product</div>
            <div className="col-span-2 text-right">Price</div>
            <div className="col-span-2 text-center">Stock</div>
            <div className="col-span-1 text-center">Status</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>

          {/* Rows */}
          <div className="divide-y divide-slate-100">
            {products.map(product => (
              <div key={product._id}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 px-5 py-4 hover:bg-slate-50 transition-colors items-center">

                {/* Product info */}
                <div className="col-span-5 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 overflow-hidden flex-shrink-0">
                    <img src={imgUrl(product.images?.[0])} alt={product.name}
                      className="w-full h-full object-cover" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-800 truncate">{product.name}</p>
                    <p className="text-xs text-slate-500">{product.category}</p>
                  </div>
                </div>

                {/* Price */}
                <div className="col-span-2 text-right">
                  <span className="font-bold text-brand-700 text-sm">{formatCurrency(product.price)}</span>
                </div>

                {/* Stock */}
                <div className="col-span-2 text-center">
                  <span className={`badge text-xs ${product.stockQty === 0 ? 'badge-red' : product.stockQty < 5 ? 'badge-amber' : 'badge-green'}`}>
                    {product.stockQty === 0 ? 'Out of stock' : `${product.stockQty} left`}
                  </span>
                </div>

                {/* Active toggle */}
                <div className="col-span-1 flex justify-center">
                  <button onClick={() => handleToggle(product)}
                    className={`transition-colors ${product.isActive ? 'text-emerald-500 hover:text-emerald-600' : 'text-slate-300 hover:text-slate-400'}`}
                    title={product.isActive ? 'Hide from store' : 'Show in store'}>
                    {product.isActive ? <ToggleRight size={24} /> : <ToggleLeft size={24} />}
                  </button>
                </div>

                {/* Actions */}
                <div className="col-span-2 flex items-center justify-end gap-2">
                  <Link to={`/vendor/products/${product._id}/edit`} className="btn-ghost px-2.5 py-1.5 text-xs gap-1.5">
                    <Pencil size={13} /> Edit
                  </Link>
                  <button onClick={() => setDeleteId(product._id)} className="btn-ghost px-2.5 py-1.5 text-xs gap-1.5 text-red-500 hover:bg-red-50">
                    <Trash2 size={13} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <ConfirmDialog
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Delete Product"
        message="Are you sure you want to delete this product? This cannot be undone."
        confirmLabel={deleting ? 'Deleting…' : 'Delete'}
        danger
      />
    </div>
  )
}
export default MyProducts;