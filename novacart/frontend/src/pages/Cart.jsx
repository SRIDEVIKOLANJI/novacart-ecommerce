import { useSelector, useDispatch } from 'react-redux'
import { removeFromCart, updateQty } from '../redux/slices/cartSlice'
import { Link } from 'react-router-dom'
import { FiTrash2, FiMinus, FiPlus } from 'react-icons/fi'

export default function Cart() {
  const dispatch = useDispatch()
  const items = useSelector(s => s.cart.items)
  const total = items.reduce((a, i) => a + i.price * i.qty, 0)

  if (items.length === 0) return (
    <div className="text-center py-24">
      <p className="text-2xl font-semibold mb-4">Your cart is empty</p>
      <Link to="/products" className="bg-indigo-600 text-white px-6 py-3 rounded-full hover:bg-indigo-700">Shop Now</Link>
    </div>
  )

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8 font-heading">Shopping Cart</h1>
      <div className="space-y-4 mb-8">
        {items.map(item => (
          <div key={item._id} className="flex items-center gap-4 bg-white dark:bg-gray-900 p-4 rounded-2xl shadow">
            <img src={item.images?.[0]} alt={item.name} className="w-20 h-20 object-cover rounded-xl" />
            <div className="flex-1">
              <h3 className="font-semibold">{item.name}</h3>
              <p className="text-indigo-600 font-bold">${item.price}</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => item.qty > 1 && dispatch(updateQty({ id: item._id, qty: item.qty - 1 }))} className="p-1 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200"><FiMinus size={14} /></button>
              <span className="w-8 text-center font-semibold">{item.qty}</span>
              <button onClick={() => dispatch(updateQty({ id: item._id, qty: item.qty + 1 }))} className="p-1 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200"><FiPlus size={14} /></button>
            </div>
            <p className="font-bold w-20 text-right">${(item.price * item.qty).toFixed(2)}</p>
            <button onClick={() => dispatch(removeFromCart(item._id))} className="text-red-500 hover:text-red-700 p-2"><FiTrash2 /></button>
          </div>
        ))}
      </div>
      <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-2xl">
        <div className="flex justify-between text-xl font-bold mb-4">
          <span>Total</span><span>${total.toFixed(2)}</span>
        </div>
        <Link to="/checkout" className="block text-center bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 font-semibold transition">Proceed to Checkout</Link>
      </div>
    </div>
  )
}
