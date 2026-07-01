import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { FiShield } from 'react-icons/fi'

export default function AdminDashboard() {
  const user = useSelector(s => s.auth.user)

  if (!user || user.role !== 'admin') return (
    <div className="text-center py-24">
      <FiShield size={48} className="mx-auto text-gray-400 mb-4" />
      <h2 className="text-2xl font-bold mb-2">Admin Access Required</h2>
      <p className="text-gray-500 mb-4">You need admin privileges to view this page.</p>
      <Link to="/" className="text-indigo-600 hover:underline">Go Home</Link>
    </div>
  )

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8 font-heading">Admin Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Revenue', value: '$0', color: 'bg-indigo-500' },
          { label: 'Total Orders', value: '0', color: 'bg-green-500' },
          { label: 'Total Products', value: '12', color: 'bg-yellow-500' },
          { label: 'Total Customers', value: '0', color: 'bg-pink-500' },
        ].map(stat => (
          <div key={stat.label} className={`${stat.color} text-white rounded-2xl p-6`}>
            <p className="text-white/80 text-sm">{stat.label}</p>
            <p className="text-3xl font-bold mt-1">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
