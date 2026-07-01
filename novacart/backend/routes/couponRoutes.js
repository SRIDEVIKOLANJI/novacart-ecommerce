const router = require('express').Router();
const { getCoupons, validateCoupon } = require('../controllers/couponController');
const { protect, admin } = require('../middleware/auth');

router.get('/', protect, admin, getCoupons);
router.post('/validate', protect, validateCoupon);

module.exports = router;
