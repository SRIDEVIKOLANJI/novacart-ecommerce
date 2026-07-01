const router = require('express').Router();
const { getStats, getCustomers } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/auth');

router.get('/stats', protect, admin, getStats);
router.get('/customers', protect, admin, getCustomers);

module.exports = router;
