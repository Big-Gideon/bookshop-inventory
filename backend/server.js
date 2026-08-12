const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
const authRoutes = require('./routes/authRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const supplierRoutes = require('./routes/supplierRoutes');
const productRoutes = require('./routes/productRoutes');
const inventoryRoutes = require('./routes/inventoryRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/suppliers', supplierRoutes);
app.use('/api/products', productRoutes);
app.use('/api/inventory', inventoryRoutes);

// Basic route for testing
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Fashion Accessories Inventory API' });
});

// Initialize DB tables
const User = require('./models/userModel');
const Category = require('./models/categoryModel');
const Supplier = require('./models/supplierModel');
const Product = require('./models/productModel');
const Inventory = require('./models/inventoryModel');

const initDB = async () => {
  try {
    await User.createTable();
    await Category.createTable();
    await Supplier.createTable();
    await Product.createTable();
    await Inventory.createTable();
    console.log('Database tables initialized');
  } catch (error) {
    console.error('Error initializing tables:', error);
  }
};
initDB();

// Port configuration
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
