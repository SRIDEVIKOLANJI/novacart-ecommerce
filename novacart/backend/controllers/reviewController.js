const Review = require('../models/Review');
const Product = require('../models/Product');

const getProductReviews = async (req, res) => {
  try {
    res.json(await Review.find({ product: req.params.productId }).populate('user', 'name avatar'));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createReview = async (req, res) => {
  try {
    const review = await Review.create({ ...req.body, user: req.user._id });
    const reviews = await Review.find({ product: req.body.product });
    const avg = reviews.reduce((a, r) => a + r.rating, 0) / reviews.length;
    await Product.findByIdAndUpdate(req.body.product, { rating: avg, numReviews: reviews.length });
    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getProductReviews, createReview };
