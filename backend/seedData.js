const mongoose = require('mongoose');
require('dotenv').config();
const Product = require('./models/Product');

const products = [
  {
    name: 'Bluetooth Speaker',
    price: 59.99,
    description: 'Portable waterproof Bluetooth speaker with 12-hour battery',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400',
    stock: 80
  },
  {
    name: 'Premium Wireless Headphones',
    price: 149.99,
    description: 'Premium noise-cancelling wireless headphones with superior sound quality',
    image: 'https://images.unsplash.com/photo-1545127398-14699f92334b?w=400&h=400&fit=crop&crop=center',
    stock: 50
  },
  {
    name: 'Wireless Mouse',
    price: 29.99,
    description: 'Ergonomic wireless mouse with precision tracking and long battery life',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
    stock: 120
  },
  {
    name: 'Coffee Mugs Set',
    price: 24.99,
    description: 'Set of 3 elegant white ceramic coffee mugs for your daily brew',
    image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=400&h=400&fit=crop&crop=center',
    stock: 100
  },
  {
    name: 'Phone Cases Collection',
    price: 19.99,
    description: 'Stylish protective phone cases in assorted colors',
    image: 'https://images.unsplash.com/photo-1601593346740-925612772716?w=400',
    stock: 150
  },
  {
    name: 'Travel Backpack',
    price: 79.99,
    description: 'Durable and spacious backpack perfect for travel and daily use',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    stock: 60
  },
  {
    name: 'Quokka Water Bottle',
    price: 34.99,
    description: 'Insulated stainless steel water bottle keeps drinks cold for 24 hours',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400',
    stock: 90
  },
  {
    name: 'Phone Stand',
    price: 19.99,
    description: 'Adjustable aluminum phone stand for desk with sleek modern design',
    image: 'https://m.media-amazon.com/images/I/61srjyM7TFL._AC_UF894,1000_QL80_.jpg',
    stock: 140
  },
  {
    name: 'Modern Desk Lamp',
    price: 49.99,
    description: 'Elegant desk lamp with adjustable brightness and modern design',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
    stock: 75
  },
  {
    name: 'Wireless Keyboard',
    price: 89.99,
    description: 'Sleek wireless keyboard with quiet keys and long battery life',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400',
    stock: 85
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert new products
    await Product.insertMany(products);
    console.log('Products seeded successfully!');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
