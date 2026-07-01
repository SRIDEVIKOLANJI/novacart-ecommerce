import { useState, useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../redux/slices/productSlice'
import ProductCard from '../components/ui/ProductCard'

export default function Products() {
  const dispatch = useDispatch()
  const { items: products, loading, error } = useSelector(s => s.products)
  const [cat, setCat] = useState('All')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('default')

  useEffect(() => { dispatch(fetchProducts()) }, [dispatch])

  const categories = useMemo(() => ['All', ...new Set(products.map(p => p.category))], [products])

  const filtered = useMemo(() => {
    let list = cat === 'All' ? products : products.filter(p => p.category === cat)
    if (search) list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    if (sort === 'price_asc') list = [...list].sort((a, b) => a.price - b.price)
    if (sort === 'price_desc') list = [...list].sort((a, b) => b.price - a.price)
    if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating)
    return list
  }, [products, cat, search, sort])

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6 font-heading">All Products</h1>
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <input
          value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search products..."
          className="border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-2 flex-1 bg-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <select value={sort} onChange={e => setSort(e.target.value)} className="border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-2 bg-white dark:bg-gray-900">
          <option value="default">Sort: Default</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>
      <div className="flex gap-2 flex-wrap mb-8">
        {categories.map(c => (
          <button key={c} onClick={() => setCat(c)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${cat === c ? 'bg-indigo-600 text-white' : 'bg-gray-100 dark:bg-gray-800 hover:bg-indigo-100 dark:hover:bg-gray-700'}`}>
            {c}
          </button>
        ))}
      </div>
      {loading ? (
        <p className="text-center text-gray-500 py-20">Loading products...</p>
      ) : error ? (
        <p className="text-center text-red-500 py-20">Failed to load products. Is the backend running?</p>
      ) : filtered.length === 0 ? (
        <p className="text-center text-gray-500 py-20">No products found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map(p => <ProductCard key={p._id} product={p} />)}
        </div>
      )}
    </div>
  )
}
