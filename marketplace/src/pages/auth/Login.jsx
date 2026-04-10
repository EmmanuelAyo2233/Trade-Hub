import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { useState } from 'react'
import { Store, Shield } from 'lucide-react'
import { setCredentials } from '../../store/authSlice'
import { authAPI } from '../../services/endpoints'
import { LoginForm } from '../../components/forms'
import { getErrorMsg } from '../../utils/helpers'
import toast from 'react-hot-toast'

export function Login() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [loading, setLoading] = useState(false)
  const redirect = searchParams.get('redirect') || null

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      const { data: res } = await authAPI.login(data)
      dispatch(setCredentials({ user: res.user, accessToken: res.accessToken }))
      toast.success(`Welcome back, ${res.user.name.split(' ')[0]}!`)
      const role = res.user.role
      navigate(redirect || (role === 'vendor' ? '/vendor' : role === 'admin' ? '/admin' : '/buyer'))
    } catch (err) {
      toast.error(getErrorMsg(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-50 to-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-scale-in">
        {/* Logo */}
        <div className="text-center mb-7">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
            <div className="w-9 h-9 bg-brand-600 rounded-xl flex items-center justify-center shadow-btn">
              <Store size={18} className="text-white" />
            </div>
            <span className="font-display font-bold text-2xl text-slate-900">Trade<span className="text-brand-600">Hub</span></span>
          </Link>
          <h1 className="font-display font-bold text-2xl text-slate-900">Welcome back</h1>
          <p className="text-slate-500 text-sm mt-1">Sign in to your account</p>
        </div>

        <div className="card p-6 shadow-card-hover">
          <LoginForm onSubmit={onSubmit} loading={loading} />

          <p className="text-center text-sm text-slate-500 mt-5">
            Don't have an account?{' '}
            <Link to="/register" className="text-brand-600 font-semibold hover:underline">Sign up</Link>
          </p>
        </div>

        <div className="flex items-center justify-center gap-2 mt-5 text-xs text-slate-500">
          <Shield size={12} className="text-brand-500" />
          Protected by SSL encryption
        </div>
      </div>
    </div>
  )
}

export default Login;
