const express = require('express');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const { Review } = require('../models/review');
const { Product } = require('../models/products');
const { UserModal } = require('../models/user');

const router = express.Router();

router.get('/product/:productId', async (req, res) => {
  try {
    const { productId } = req.params;
    if (!mongoose.isValidObjectId(productId)) return res.status(400).json({ message: 'Invalid product id' });
    const [reviewList, summary] = await Promise.all([
      Review.find({ product: productId }).sort({ dateCreated: -1 }).lean(),
      Review.aggregate([
        { $match: { product: new mongoose.Types.ObjectId(productId) } },
        { $group: { _id: null, averageRating: { $avg: '$rating' }, reviewCount: { $sum: 1 } } },
      ]),
    ]);
    return res.json({
      reviewList,
      averageRating: summary[0]?.averageRating || 0,
      reviewCount: summary[0]?.reviewCount || 0,
    });
  } catch (error) {
    console.error('Could not fetch product reviews:', error);
    return res.status(500).json({ message: 'Reviews could not be loaded' });
  }
});

router.post('/product/:productId', async (req, res) => {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';
    const secret = process.env.JWT_SECRET || process.env.JSON_WEB_TOKEN_SECRETE_KET;
    if (!token || !secret) return res.status(401).json({ message: 'Sign in to write a review' });

    let payload;
    try { payload = jwt.verify(token, secret); }
    catch { return res.status(401).json({ message: 'Your session has expired. Please sign in again.' }); }

    const { productId } = req.params;
    const rating = Number(req.body.rating);
    const comment = typeof req.body.comment === 'string' ? req.body.comment.trim() : '';
    if (!mongoose.isValidObjectId(productId)) return res.status(400).json({ message: 'Invalid product id' });
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) return res.status(400).json({ message: 'Rating must be from 1 to 5' });
    if (!comment || comment.length > 2000) return res.status(400).json({ message: 'Write a review of 1 to 2000 characters' });

    const [product, user] = await Promise.all([
      Product.findById(productId).select('_id'),
      UserModal.findById(payload.id).select('name'),
    ]);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    if (!user) return res.status(401).json({ message: 'User account not found' });

    const review = await Review.findOneAndUpdate(
      { product: productId, user: user._id },
      { $set: { rating, comment, userName: user.name, dateCreated: new Date() } },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );
    const [summary] = await Review.aggregate([
      { $match: { product: product._id } },
      { $group: { _id: null, averageRating: { $avg: '$rating' } } },
    ]);
    await Product.findByIdAndUpdate(productId, { rating: Number(summary?.averageRating || 0).toFixed(1) });
    return res.status(200).json(review);
  } catch (error) {
    console.error('Could not save product review:', error);
    return res.status(500).json({ message: 'Review could not be saved' });
  }
});

module.exports = router;
