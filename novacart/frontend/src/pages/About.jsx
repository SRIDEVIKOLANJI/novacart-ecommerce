import { motion } from 'framer-motion'
import { FiTruck, FiShield, FiStar, FiHeadphones } from 'react-icons/fi'

const features = [
  { icon: <FiTruck size={28} />, title: 'Fast Delivery', desc: 'Get your orders delivered to your doorstep within 24–48 hours.' },
  { icon: <FiShield size={28} />, title: 'Secure Payments', desc: 'Your transactions are protected with industry-grade encryption.' },
  { icon: <FiStar size={28} />, title: 'Premium Quality', desc: 'Every product is curated to meet the highest quality standards.' },
  { icon: <FiHeadphones size={28} />, title: '24/7 Support', desc: 'Our support team is always ready to help you, anytime.' },
]

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="max-w-4xl mx-auto px-4 py-16"
    >
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold font-heading text-indigo-600 dark:text-indigo-400 mb-4">About NovaCart</h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
          NovaCart is your one-stop premium e-commerce destination — bringing you the best in electronics, fashion, and gadgets, delivered faster than ever.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
        {features.map(({ icon, title, desc }) => (
          <div key={title} className="flex gap-4 p-6 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <div className="text-indigo-600 dark:text-indigo-400 mt-1 shrink-0">{icon}</div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl p-10">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Our Mission</h2>
        <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
          We believe shopping should be effortless, enjoyable, and trustworthy. NovaCart was built to make that a reality for everyone.
        </p>
      </div>
    </motion.div>
  )
}
