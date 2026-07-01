import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { FiShoppingCart, FiHeart, FiUser, FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi'
import { useTheme } from '../../context/ThemeContext'
import { logout } from '../../redux/slices/authSlice'
import { useState } from 'react'

export default function Navbar() {
  const { dark, toggle } = useTheme()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const cartCount = useSelector(s => s.cart.items.reduce((a, i) => a + i.qty, 0))
  const wishCount = useSelector(s => s.wishlist.items.length)
  const user = useSelector(s => s.auth.user)
  const [open, setOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <Link to="/" className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 font-heading">NovaCart</Link>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link to="/" className="hover:text-indigo-600 dark:hover:text-indigo-400">Home</Link>
          <Link to="/products" className="hover:text-indigo-600 dark:hover:text-indigo-400">Products</Link>
          <Link to="/about" className="hover:text-indigo-600 dark:hover:text-indigo-400">About</Link>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={toggle} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800">
            {dark ? <FiSun /> : <FiMoon />}
          </button>
          <Link to="/cart" className="relative p-2 hover:text-indigo-600">
            <FiShoppingCart size={20} />
            {cartCount > 0 && <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">{cartCount}</span>}
          </Link>
          <Link to="/dashboard" className="relative p-2 hover:text-indigo-600">
            <FiHeart size={20} />
            {wishCount > 0 && <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">{wishCount}</span>}
          </Link>
          {user ? (
            <div className="flex items-center gap-2">
              <Link to="/dashboard" className="p-2 hover:text-indigo-600"><FiUser size={20} /></Link>
              <button onClick={() => { dispatch(logout()); navigate('/') }} className="text-sm text-red-500 hover:underline">Logout</button>
            </div>
          ) : (
            <Link to="/login" className="bg-indigo-600 text-white px-4 py-1.5 rounded-full text-sm hover:bg-indigo-700">Login</Link>
          )}
          <button className="md:hidden p-2" onClick={() => setOpen(o => !o)}>{open ? <FiX /> : <FiMenu />}</button>
        </div>
      </div>
      {open && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-3 text-sm font-medium border-t border-gray-200 dark:border-gray-800 pt-3">
          <Link to="/" onClick={() => setOpen(false)}>Home</Link>
          <Link to="/products" onClick={() => setOpen(false)}>Products</Link>
          <Link to="/about" onClick={() => setOpen(false)}>About</Link>
        </div>
      )}
    </nav>
  )
}
