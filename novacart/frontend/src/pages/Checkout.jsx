import { useSelector, useDispatch } from 'react-redux'
import { clearCart } from '../redux/slices/cartSlice'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import toast from 'react-hot-toast'

export default function Checkout() {
  const items = useSelector(s => s.cart.items)
  const total = items.reduce((a, i) => a + i.price * i.qty, 0)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors } } = useForm()

  const onSubmit = async (data) => {
    try {
      await axios.post('/api/orders', {
        shippingAddress: { address: data.address, city: data.city, postalCode: data.zip },
        paymentMethod: data.payment,
        orderItems: items.map(i => ({ product: i._id, name: i.name, qty: i.qty, price: i.price, image: i.images?.[0] })),
        totalPrice: total,
      }, { withCredentials: true })
      toast.success('Order placed successfully!')
      dispatch(clearCart())
      navigate('/')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order')
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8 font-heading">Checkout</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium mb-1 block">First Name</label>
            <input {...register('firstName', { required: true })} className="w-full border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-2 bg-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            {errors.firstName && <p className="text-red-500 text-xs mt-1">Required</p>}
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Last Name</label>
            <input {...register('lastName', { required: true })} className="w-full border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-2 bg-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
        </div>
        <div>
          <label className="text-sm font-medium mb-1 block">Email</label>
          <input {...register('email', { required: true })} type="email" className="w-full border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-2 bg-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        </div>
        <div>
          <label className="text-sm font-medium mb-1 block">Address</label>
          <input {...register('address', { required: true })} className="w-full border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-2 bg-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium mb-1 block">City</label>
            <input {...register('city', { required: true })} className="w-full border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-2 bg-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">ZIP Code</label>
            <input {...register('zip', { required: true })} className="w-full border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-2 bg-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
        </div>
        <div>
          <label className="text-sm font-medium mb-1 block">Payment Method</label>
          <select {...register('payment')} className="w-full border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-2 bg-white dark:bg-gray-900">
            <option value="card">Credit / Debit Card</option>
            <option value="stripe">Stripe</option>
            <option value="razorpay">Razorpay</option>
            <option value="cod">Cash on Delivery</option>
          </select>
        </div>
        <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-xl">
          <div className="flex justify-between font-bold text-lg">
            <span>Order Total</span><span>${total.toFixed(2)}</span>
          </div>
        </div>
        <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 font-semibold transition">Place Order</button>
      </form>
    </div>
  )
}
