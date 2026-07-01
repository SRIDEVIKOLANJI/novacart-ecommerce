import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../redux/slices/productSlice'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiShoppingBag, FiTruck, FiShield } from 'react-icons/fi'
import ProductCard from '../components/ui/ProductCard'

const fade = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } }

export default function Home() {
  const dispatch = useDispatch()
  const { items: products, loading } = useSelector(s => s.products)

  useEffect(() => { dispatch(fetchProducts()) }, [dispatch])

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white py-24 px-4">
        <motion.div variants={fade} initial="hidden" animate="show" transition={{ duration: 0.6 }} className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 font-heading">Everything You Love,<br />Delivered Faster.</h1>
          <p className="text-xl text-white/80 mb-8">Shop the latest electronics, fashion, gadgets and more.</p>
          <Link to="/products" className="inline-flex items-center gap-2 bg-white text-indigo-600 font-bold px-8 py-4 rounded-full hover:scale-105 transition text-lg">
            Shop Now <FiArrowRight />
          </Link>
        </motion.div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: <FiTruck size={28} />, title: 'Free Shipping', desc: 'On orders over $50' },
          { icon: <FiShield size={28} />, title: 'Secure Payment', desc: 'Stripe & Razorpay protected' },
          { icon: <FiShoppingBag size={28} />, title: 'Easy Returns', desc: '30-day hassle-free returns' },
        ].map(f => (
          <div key={f.title} className="flex items-center gap-4 p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl">
            <div className="text-indigo-600">{f.icon}</div>
            <div><h3 className="font-semibold">{f.title}</h3><p className="text-sm text-gray-500">{f.desc}</p></div>
          </div>
        ))}
      </section>

      {/* Trending Products */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold font-heading">Trending Products</h2>
          <Link to="/products" className="text-indigo-600 hover:underline flex items-center gap-1">View All <FiArrowRight /></Link>
        </div>
        {loading ? (
          <p className="text-center text-gray-500 py-10">Loading...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.slice(0, 8).map(p => <ProductCard key={p._id} product={p} />)}
          </div>
        )}
      </section>
    </div>
  )
}
