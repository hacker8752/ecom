require('dotenv').config();
const mongoose = require('mongoose');
const Category = require('./models/Category');
const Product = require('./models/Product');

const categories = [
  {
    name: 'Formal Collection',
    slug: 'formal-collection',
    description: 'Timeless oxfords and derbies for the modern gentleman.',
    image: '/images/formal_collection.png'
  },
  {
    name: 'Luxury Boots',
    slug: 'luxury-boots',
    description: 'Expertly crafted chelsea and lace-up boots.',
    image: '/images/product_2.png'
  },
  {
    name: 'Signature Loafers',
    slug: 'signature-loafers',
    description: 'Sophisticated loafers for effortless elegance.',
    image: '/images/product_1.png'
  }
];

const products = [
  {
    name: 'The Oxford Classic',
    slug: 'oxford-classic',
    description: 'Handcrafted from fine Italian leather, our Oxford Classic features a sleek silhouette and mirror-shine finish. Perfect for black-tie events and power meetings.',
    price: 450,
    images: ['/images/product_1.png'],
    categoryName: 'Formal Collection',
    variants: { sizes: ['7', '8', '9', '10', '11', '12'], colors: ['Nero', 'Marrone'] },
    stock: 25,
    isFeatured: true
  },
  {
    name: 'Chelsea Noir Boot',
    slug: 'chelsea-noir',
    description: 'A contemporary take on the timeless Chelsea boot. Crafted with premium suede and a durable Dainite sole for all-day comfort.',
    price: 520,
    images: ['/images/product_2.png'],
    categoryName: 'Luxury Boots',
    variants: { sizes: ['8', '9', '10', '11'], colors: ['Black Suede', 'Dark Brown'] },
    stock: 15,
    isFeatured: true
  },
  {
    name: 'Signature Monk Strap',
    slug: 'monk-strap',
    description: 'Make a statement with our double monk strap. European calfskin leather with polished brass buckles.',
    price: 480,
    images: ['/images/formal_collection.png'],
    categoryName: 'Formal Collection',
    variants: { sizes: ['7', '8', '9', '10', '11'], colors: ['Oxblood', 'Coffee'] },
    stock: 10,
    isFeatured: true
  },
  {
    name: 'Heritage Derby',
    slug: 'heritage-derby',
    description: 'The versatile all-rounder. Full-grain leather with Goodyear welted construction for a lifetime of wear.',
    price: 420,
    images: ['/images/product_1.png'],
    categoryName: 'Formal Collection',
    variants: { sizes: ['8', '9', '10', '11', '12'], colors: ['Tan', 'Black'] },
    stock: 20
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing data
    await Category.deleteMany({});
    await Product.deleteMany({});
    console.log('Cleared existing products and categories.');

    // Seed Categories
    const createdCategories = await Category.insertMany(categories);
    console.log('Seeded Categories:', createdCategories.length);

    // Map Category IDs for Products
    const categoryMap = {};
    createdCategories.forEach(cat => {
      categoryMap[cat.name] = cat._id;
    });

    // Prepare Products with Category IDs
    const productsToSeed = products.map(prod => ({
      ...prod,
      category: categoryMap[prod.categoryName]
    }));

    // Seed Products
    const createdProducts = await Product.insertMany(productsToSeed);
    console.log('Seeded Products:', createdProducts.length);

    console.log('Seeding completed successfully.');
    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
}

seed();
