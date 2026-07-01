import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { setUser } from '../redux/slices/authSlice'
import axios from 'axios'
import toast from 'react-hot-toast'

export default function Register() {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const onSubmit = async (data) => {
    try {
      const res = await axios.post('/api/auth/register', data, { withCredentials: true })
      dispatch(setUser(res.data))
      toast.success('Account created!')
      navigate('/')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed')
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold mb-2 font-heading">Create account</h1>
        <p className="text-gray-500 mb-6">Join NovaCart today</p>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-1 block">Name</label>
            <input {...register('name', { required: true })} className="w-full border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-2 bg-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Email</label>
            <input {...register('email', { required: true })} type="email" className="w-full border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-2 bg-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Password</label>
            <input {...register('password', { required: true, minLength: 6 })} type="password" className="w-full border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-2 bg-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <button type="submit" disabled={isSubmitting} className="w-full bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 font-semibold transition disabled:opacity-60">
            {isSubmitting ? 'Creating...' : 'Create Account'}
          </button>
        </form>
        <p className="text-center text-sm mt-4 text-gray-500">Already have an account? <Link to="/login" className="text-indigo-600 hover:underline">Login</Link></p>
      </div>
    </div>
  )
}
