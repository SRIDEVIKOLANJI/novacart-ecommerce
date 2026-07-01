import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { FiStar, FiShoppingCart, FiHeart, FiArrowLeft } from 'react-icons/fi'
import { addToCart } from '../redux/slices/cartSlice'
import { toggleWishlist } from '../redux/slices/wishlistSlice'
import axios from 'axios'
import toast from 'react-hot-toast'

export default function ProductDetail() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get(`/api/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(() => setProduct(null))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <p className="text-center py-20 text-gray-500">Loading...</p>
  if (!product) return <div className="text-center py-20 text-gray-500">Product not found.</div>

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <Link to="/products" className="flex items-center gap-2 text-indigo-600 mb-6 hover:underline"><FiArrowLeft /> Back to Products</Link>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <img src={product.images?.[0]} alt={product.name} className="w-full rounded-2xl object-cover h-96" onError={e => { e.target.src = `https://placehold.co/600x400?text=${encodeURIComponent(product.name)}` }} />
        <div>
          <p className="text-indigo-500 font-medium mb-1">{product.brand} · {product.category}</p>
          <h1 className="text-3xl font-bold mb-3 font-heading">{product.name}</h1>
          <div className="flex items-center gap-2 text-yellow-400 mb-4">
            {[...Array(5)].map((_, i) => <FiStar key={i} fill={i < Math.round(product.rating) ? 'currentColor' : 'none'} />)}
            <span className="text-gray-500 text-sm">({product.numReviews} reviews)</span>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mb-6">{product.description}</p>
          <div className="flex items-center gap-4 mb-6">
            <span className="text-4xl font-bold">${product.price}</span>
            {product.originalPrice > product.price && (
              <span className="text-gray-400 line-through text-xl">${product.originalPrice}</span>
            )}
          </div>
          <p className="text-sm mb-6 text-green-600">{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</p>
          <div className="flex gap-3">
            <button onClick={() => { dispatch(addToCart(product)); toast.success('Added to cart!') }}
              className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 transition font-semibold">
              <FiShoppingCart /> Add to Cart
            </button>
            <button onClick={() => dispatch(toggleWishlist(product))}
              className="p-3 border border-gray-300 dark:border-gray-700 rounded-xl hover:border-pink-500 hover:text-pink-500 transition">
              <FiHeart />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
