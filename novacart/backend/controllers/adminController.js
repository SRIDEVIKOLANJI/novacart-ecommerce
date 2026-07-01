const User = require('../models/User');
const Order = require('../models/Order');
const Product = require('../models/Product');

const getStats = async (req, res) => {
  try {
    const [totalUsers, totalOrders, totalProducts, orders] = await Promise.all([
      User.countDocuments(),
      Order.countDocuments(),
      Product.countDocuments(),
      Order.find(),
    ]);
    const revenue = orders.reduce((a, o) => a + (o.totalPrice || 0), 0);
    res.json({ totalUsers, totalOrders, totalProducts, revenue });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getCustomers = async (req, res) => {
  try {
    res.json(await User.find().select('-password').sort({ createdAt: -1 }));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getStats, getCustomers };
