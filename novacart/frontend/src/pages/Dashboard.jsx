import { useSelector, useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { toggleWishlist } from '../redux/slices/wishlistSlice'
import { addToCart } from '../redux/slices/cartSlice'
import { FiHeart, FiShoppingCart, FiUser } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function Dashboard() {
  const user = useSelector(s => s.auth.user)
  const wishlist = useSelector(s => s.wishlist.items)
  const dispatch = useDispatch()

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8 font-heading">My Dashboard</h1>
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow p-6 mb-8 flex items-center gap-4">
        <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900 rounded-full flex items-center justify-center text-indigo-600 text-2xl">
          <FiUser />
        </div>
        <div>
          <h2 className="text-xl font-semibold">{user?.name || 'Guest User'}</h2>
          <p className="text-gray-500">{user?.email || 'Not logged in'}</p>
          {!user && <Link to="/login" className="text-indigo-600 text-sm hover:underline">Login to access full features</Link>}
        </div>
      </div>

      <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><FiHeart className="text-pink-500" /> Wishlist ({wishlist.length})</h2>
      {wishlist.length === 0 ? (
        <p className="text-gray-500 mb-8">No items in wishlist. <Link to="/products" className="text-indigo-600 hover:underline">Browse products</Link></p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {wishlist.map(item => (
            <div key={item._id} className="flex items-center gap-4 bg-white dark:bg-gray-900 p-4 rounded-2xl shadow">
              <img src={item.images?.[0]} alt={item.name} className="w-16 h-16 object-cover rounded-xl" />
              <div className="flex-1">
                <h3 className="font-semibold text-sm">{item.name}</h3>
                <p className="text-indigo-600 font-bold">${item.price}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => { dispatch(addToCart(item)); toast.success('Added to cart!') }} className="p-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700"><FiShoppingCart size={14} /></button>
                <button onClick={() => dispatch(toggleWishlist(item))} className="p-2 text-pink-500 border border-pink-200 rounded-full hover:bg-pink-50"><FiHeart size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
