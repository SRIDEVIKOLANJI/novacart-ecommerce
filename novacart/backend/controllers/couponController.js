const Coupon = require('../models/Coupon');

const getCoupons = async (req, res) => {
  try {
    res.json(await Coupon.find());
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const validateCoupon = async (req, res) => {
  try {
    const coupon = await Coupon.findOne({ code: req.body.code?.toUpperCase(), isActive: true });
    if (!coupon) return res.status(404).json({ message: 'Invalid coupon' });
    if (coupon.expiresAt && coupon.expiresAt < new Date()) return res.status(400).json({ message: 'Coupon expired' });
    if (coupon.uses >= coupon.maxUses) return res.status(400).json({ message: 'Coupon limit reached' });
    res.json(coupon);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getCoupons, validateCoupon };
