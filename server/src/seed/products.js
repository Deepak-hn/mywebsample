const dotenv = require('dotenv');
const mongoose = require('mongoose');

const connectDB = require('../config/db');
const Product = require('../models/Product');

dotenv.config();

const products = [
  {
    name: 'Air Flex Runner',
    brand: 'ShoeVerse',
    description: 'Lightweight running shoe with breathable mesh upper.',
    price: 3499,
    countInStock: 15,
    category: 'Running',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop',
    images: [],
    sizes: ['7', '8', '9', '10'],
    colors: ['Black', 'White'],
    rating: 4.5,
    numReviews: 12,
    isFeatured: true,
    model3dUrl: ''
  },
  {
    name: 'Street High Neo',
    brand: 'ShoeVerse',
    description: 'High-top street sneaker built for casual everyday wear.',
    price: 4299,
    countInStock: 10,
    category: 'Casual',
    image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1200&auto=format&fit=crop',
    images: [],
    sizes: ['8', '9', '10', '11'],
    colors: ['Red', 'Black'],
    rating: 4.2,
    numReviews: 8,
    isFeatured: true,
    model3dUrl: ''
  },
  {
    name: 'Trail Force X',
    brand: 'ShoeVerse',
    description: 'Durable outdoor shoe with grip sole and padded ankle support.',
    price: 5199,
    countInStock: 7,
    category: 'Outdoor',
    image: 'https://images.unsplash.com/photo-1543508282-6319a3e2621f?q=80&w=1200&auto=format&fit=crop',
    images: [],
    sizes: ['7', '8', '9'],
    colors: ['Brown', 'Olive'],
    rating: 4.7,
    numReviews: 5,
    isFeatured: false,
    model3dUrl: ''
  }
];

const seedProducts = async () => {
  try {
    await connectDB();
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log('Products seeded successfully');
    await mongoose.connection.close();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedProducts();