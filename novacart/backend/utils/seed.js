require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');
const connectDB = require('../config/db');

const products = [
  { name: 'iPhone 15 Pro', description: 'Latest iPhone with titanium design and A17 Pro chip.', brand: 'Apple', category: 'Electronics', images: ['https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500'], price: 999, originalPrice: 1099, rating: 4.8, numReviews: 120, stock: 50 },
  { name: 'Samsung Galaxy S24', description: 'Flagship Android phone with AI features.', brand: 'Samsung', category: 'Electronics', images: ['https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500'], price: 799, originalPrice: 899, rating: 4.6, numReviews: 98, stock: 40 },
  { name: 'MacBook Pro 14"', description: 'M3 Pro chip, stunning Liquid Retina XDR display.', brand: 'Apple', category: 'Laptops', images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500'], price: 1999, originalPrice: 2199, rating: 4.9, numReviews: 85, stock: 20 },
  { name: 'Sony WH-1000XM5', description: 'Industry-leading noise cancelling headphones.', brand: 'Sony', category: 'Audio', images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'], price: 349, originalPrice: 399, rating: 4.7, numReviews: 200, stock: 60 },
  { name: 'Nike Air Max 270', description: 'Iconic Air Max cushioning for all-day comfort.', brand: 'Nike', category: 'Fashion', images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500'], price: 150, originalPrice: 180, rating: 4.5, numReviews: 310, stock: 100 },
  { name: 'iPad Pro 12.9"', description: 'M2 chip, Liquid Retina XDR, Apple Pencil support.', brand: 'Apple', category: 'Electronics', images: ['https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500'], price: 1099, originalPrice: 1199, rating: 4.8, numReviews: 75, stock: 30 },
  { name: 'Dell XPS 15', description: 'Premium Windows laptop with OLED display.', brand: 'Dell', category: 'Laptops', images: ['https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=500'], price: 1799, originalPrice: 1999, rating: 4.6, numReviews: 60, stock: 15 },
  { name: 'AirPods Pro 2', description: 'Active noise cancellation with Adaptive Audio.', brand: 'Apple', category: 'Audio', images: ['https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=500'], price: 249, originalPrice: 279, rating: 4.7, numReviews: 180, stock: 80 },
  { name: 'Adidas Ultraboost 23', description: 'Responsive Boost midsole for ultimate energy return.', brand: 'Adidas', category: 'Fashion', images: ['https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500'], price: 180, originalPrice: 200, rating: 4.4, numReviews: 250, stock: 90 },
  { name: 'LG OLED C3 55"', description: 'Perfect blacks, infinite contrast OLED TV.', brand: 'LG', category: 'Electronics', images: ['https://images.unsplash.com/photo-1593359677879-a4bb92f829e1?w=500'], price: 1299, originalPrice: 1499, rating: 4.9, numReviews: 45, stock: 10 },
  { name: 'Canon EOS R6', description: 'Full-frame mirrorless camera with IBIS.', brand: 'Canon', category: 'Cameras', images: ['https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500'], price: 2499, originalPrice: 2699, rating: 4.8, numReviews: 55, stock: 12 },
  { name: 'Nintendo Switch OLED', description: 'Vibrant OLED screen, enhanced audio.', brand: 'Nintendo', category: 'Gaming', images: ['https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=500'], price: 349, originalPrice: 379, rating: 4.7, numReviews: 300, stock: 45 },
];

const seedDatabase = async () => {
  try {
    await connectDB();
    await Product.deleteMany({});
    console.log('Cleared existing products');
    const inserted = await Product.insertMany(products);
    console.log(`Seeded ${inserted.length} products successfully`);
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error.message);
    process.exit(1);
  }
};

seedDatabase();