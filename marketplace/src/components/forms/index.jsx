import { useForm } from 'react-hook-form'
import { Eye, EyeOff, Mail, Lock, User, Store } from 'lucide-react'
import { useState } from 'react'

function FieldError({ msg }) {
  return msg ? <p className="text-xs text-red-500 mt-1">{msg}</p> : null
}

// ─── Login Form ───────────────────────────────────────────────
export function LoginForm({ onSubmit, loading }) {
  const [showPw, setShowPw] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm()

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="label">Email address</label>
        <div className="relative">
          <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="email" placeholder="you@example.com"
            className={`input pl-9 ${errors.email ? 'input-error' : ''}`}
            {...register('email', { required: 'Email is required' })} />
        </div>
        <FieldError msg={errors.email?.message} />
      </div>

      <div>
        <label className="label">Password</label>
        <div className="relative">
          <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type={showPw ? 'text' : 'password'} placeholder="••••••••"
            className={`input pl-9 pr-10 ${errors.password ? 'input-error' : ''}`}
            {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Min 6 characters' } })} />
          <button type="button" onClick={() => setShowPw(o => !o)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
            {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        </div>
        <FieldError msg={errors.password?.message} />
      </div>

      <button type="submit" disabled={loading} className="btn-primary w-full mt-2">
        {loading ? 'Signing in…' : 'Sign in'}
      </button>
    </form>
  )
}

// ─── Register Form ─────────────────────────────────────────────
export function RegisterForm({ onSubmit, loading, defaultRole }) {
  const [showPw, setShowPw] = useState(false)
  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    defaultValues: { role: defaultRole || 'buyer' }
  })
  const role = watch('role')

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Role selector */}
      <div className="grid grid-cols-2 gap-3">
        {['buyer', 'vendor'].map(r => (
          <label key={r}
            className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-colors
              ${role === r ? 'border-brand-600 bg-brand-50' : 'border-slate-200 hover:border-slate-300'}`}>
            <input type="radio" value={r} {...register('role')} className="sr-only" />
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center
              ${role === r ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
              {r === 'buyer' ? <User size={15} /> : <Store size={15} />}
            </div>
            <div>
              <p className={`text-sm font-semibold ${role === r ? 'text-brand-700' : 'text-slate-700'}`}>
                {r === 'buyer' ? 'Buyer' : 'Vendor'}
              </p>
              <p className="text-[11px] text-slate-500">{r === 'buyer' ? 'I want to buy' : 'I want to sell'}</p>
            </div>
          </label>
        ))}
      </div>

      <div>
        <label className="label">Full name</label>
        <div className="relative">
          <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="text" placeholder="John Doe"
            className={`input pl-9 ${errors.name ? 'input-error' : ''}`}
            {...register('name', { required: 'Full name is required', minLength: { value: 2, message: 'Too short' } })} />
        </div>
        <FieldError msg={errors.name?.message} />
      </div>

      {role === 'vendor' && (
        <div>
          <label className="label">Store name</label>
          <div className="relative">
            <Store size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" placeholder="My Awesome Store"
              className={`input pl-9 ${errors.storeName ? 'input-error' : ''}`}
              {...register('storeName', { required: role === 'vendor' ? 'Store name is required' : false })} />
          </div>
          <FieldError msg={errors.storeName?.message} />
        </div>
      )}

      <div>
        <label className="label">Email address</label>
        <div className="relative">
          <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="email" placeholder="you@example.com"
            className={`input pl-9 ${errors.email ? 'input-error' : ''}`}
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' }
            })} />
        </div>
        <FieldError msg={errors.email?.message} />
      </div>

      <div>
        <label className="label">Password</label>
        <div className="relative">
          <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type={showPw ? 'text' : 'password'} placeholder="Min 6 characters"
            className={`input pl-9 pr-10 ${errors.password ? 'input-error' : ''}`}
            {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Min 6 characters' } })} />
          <button type="button" onClick={() => setShowPw(o => !o)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
            {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        </div>
        <FieldError msg={errors.password?.message} />
      </div>

      <button type="submit" disabled={loading} className="btn-primary w-full mt-2">
        {loading ? 'Creating account…' : 'Create account'}
      </button>
    </form>
  )
}

// ─── Product Form ─────────────────────────────────────────────
const CATEGORIES = [
  'Electronics','Fashion','Home & Living','Beauty & Health',
  'Food & Drinks','Sports','Books','Toys','Automotive','Other'
]

export function ProductForm({ onSubmit, loading, defaultValues }) {
  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="md:col-span-2">
          <label className="label">Product name *</label>
          <input type="text" placeholder="e.g. iPhone 14 Pro Max 256GB"
            className={`input ${errors.name ? 'input-error' : ''}`}
            {...register('name', { required: 'Product name is required' })} />
          <FieldError msg={errors.name?.message} />
        </div>

        <div>
          <label className="label">Price (₦) *</label>
          <input type="number" placeholder="0" min="0" step="0.01"
            className={`input ${errors.price ? 'input-error' : ''}`}
            {...register('price', { required: 'Price is required', min: { value: 0, message: 'Price must be positive' } })} />
          <FieldError msg={errors.price?.message} />
        </div>

        <div>
          <label className="label">Category *</label>
          <select className={`input ${errors.category ? 'input-error' : ''}`}
            {...register('category', { required: 'Category is required' })}>
            <option value="">Select category</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <FieldError msg={errors.category?.message} />
        </div>

        <div>
          <label className="label">Stock quantity *</label>
          <input type="number" placeholder="0" min="0"
            className={`input ${errors.stockQty ? 'input-error' : ''}`}
            {...register('stockQty', { required: 'Stock quantity is required', min: 0 })} />
          <FieldError msg={errors.stockQty?.message} />
        </div>

        <div className="md:col-span-2">
          <label className="label">Description *</label>
          <textarea rows={4} placeholder="Describe your product in detail…"
            className={`input resize-none ${errors.description ? 'input-error' : ''}`}
            {...register('description', { required: 'Description is required', minLength: { value: 20, message: 'At least 20 characters' } })} />
          <FieldError msg={errors.description?.message} />
        </div>

        <div className="md:col-span-2">
          <label className="label">Product images</label>
          <input type="file" accept="image/*" multiple
            className="input py-2 text-sm file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:bg-brand-50 file:text-brand-700 file:font-medium file:text-sm cursor-pointer"
            {...register('images')} />
          <p className="text-xs text-slate-500 mt-1">Up to 5 images. First image is the main image.</p>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Saving…' : (defaultValues?._id ? 'Save Changes' : 'Upload Product')}
        </button>
      </div>
    </form>
  )
}
