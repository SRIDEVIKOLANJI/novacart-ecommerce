import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { addToCart } from '../../redux/slices/cartSlice'
import { toggleWishlist } from '../../redux/slices/wishlistSlice'
import { FiHeart, FiShoppingCart, FiStar } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function ProductCard({ product }) {
  const dispatch = useDispatch()
  const isWished = useSelector(s => s.wishlist.items.some(i => i._id === product._id))

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow hover:shadow-lg transition overflow-hidden group">
      <div className="relative overflow-hidden">
        <Link to={`/products/${product._id}`}>
          <img src={product.images?.[0]} alt={product.name} className="w-full h-52 object-cover group-hover:scale-105 transition duration-300" onError={e => { e.target.src = `https://placehold.co/400x300?text=${encodeURIComponent(product.name)}` }} />
        </Link>
        <button
          onClick={() => dispatch(toggleWishlist(product))}
          className={`absolute top-3 right-3 p-2 rounded-full bg-white/80 dark:bg-gray-800/80 ${isWished ? 'text-pink-500' : 'text-gray-400'} hover:scale-110 transition`}
        >
          <FiHeart fill={isWished ? 'currentColor' : 'none'} />
        </button>
        {product.originalPrice > product.price && (
          <span className="absolute top-3 left-3 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
            -{Math.round((1 - product.price / product.originalPrice) * 100)}%
          </span>
        )}
      </div>
      <div className="p-4">
        <p className="text-xs text-indigo-500 font-medium mb-1">{product.brand}</p>
        <Link to={`/products/${product._id}`}>
          <h3 className="font-semibold text-sm mb-1 hover:text-indigo-600 line-clamp-1">{product.name}</h3>
        </Link>
        <div className="flex items-center gap-1 text-yellow-400 text-xs mb-2">
          <FiStar fill="currentColor" />
          <span>{product.rating}</span>
          <span className="text-gray-400">({product.numReviews})</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <span className="font-bold text-lg">${product.price}</span>
            {product.originalPrice > product.price && (
              <span className="text-gray-400 line-through text-sm ml-2">${product.originalPrice}</span>
            )}
          </div>
          <button
            onClick={() => { dispatch(addToCart(product)); toast.success('Added to cart!') }}
            className="bg-indigo-600 text-white p-2 rounded-full hover:bg-indigo-700 transition"
          >
            <FiShoppingCart size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
