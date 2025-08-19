import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/ProductModel.js';

dotenv.config();

const products = [
  {
    name: 'Sample Product 1',
    image: '/images/sample1.jpg',
    description: 'This is a sample product',
    brand: 'Brand A',
    category: 'Electronics',
    price: 299,
    countInStock: 10,
    rating: 4.5,
    numReviews: 12
  },
  {
    name: 'Sample Product 2',
    image: '/images/sample2.jpg',
    description: 'Another sample product',
    brand: 'Brand B',
    category: 'Clothing',
    price: 49,
    countInStock: 20,
    rating: 3.8,
    numReviews: 8
  }
];

import connectDB from './config/dbConfig.js'; // Make sure you have your DB connection file
connectDB();

const importData = async () => {
  try {
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

importData();
