require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');
const connectDB = require('../config/db');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ecom_phase1';
(async () => {
  try {
    await connectDB(MONGO_URI);
    console.log('Seeding products...');
    await Product.deleteMany({});

    const categories = ['electronics', 'books', 'fashion', 'home', 'beauty', 'toys'];
    const sampleImages = [
      'https://via.placeholder.com/300x300?text=Product',
      'https://picsum.photos/seed/p1/400/400',
      'https://picsum.photos/seed/p2/400/400'
    ];

    const products = [];
    for (let i = 1; i <= 200; i++) {
      const category = categories[i % categories.length];
      const price = Math.round((Math.random() * 5000 + 100) * 100) / 100;
      products.push({
        title: `${category.charAt(0).toUpperCase() + category.slice(1)} Product ${i}`,
        description: `This is a description for ${category} product ${i}`,
        price,
        category,
        image: sampleImages[i % sampleImages.length]
      });
    }

    await Product.insertMany(products);
    console.log('Inserted', products.length, 'products');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
