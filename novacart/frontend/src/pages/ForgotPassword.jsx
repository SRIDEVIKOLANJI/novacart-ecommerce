import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'

export default function ForgotPassword() {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm()

  const onSubmit = async (data) => {
    toast.success(`Reset link sent to ${data.email}`)
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold mb-2 font-heading">Forgot Password</h1>
        <p className="text-gray-500 mb-6">Enter your email to receive a reset link.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-1 block">Email</label>
            <input {...register('email', { required: true })} type="email" className="w-full border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-2 bg-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <button type="submit" disabled={isSubmitting} className="w-full bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 font-semibold transition">
            Send Reset Link
          </button>
        </form>
        <p className="text-center text-sm mt-4"><Link to="/login" className="text-indigo-600 hover:underline">Back to Login</Link></p>
      </div>
    </div>
  )
}
