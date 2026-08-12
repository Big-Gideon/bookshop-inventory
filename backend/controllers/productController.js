const Product = require('../models/productModel');
const Inventory = require('../models/inventoryModel');

exports.createProduct = async (req, res) => {
  try {
    const { name, description, sku, category_id, supplier_id, price } = req.body;
    if (!name || !price) return res.status(400).json({ message: 'Name and price are required' });

    const id = await Product.create(name, description, sku, category_id, supplier_id, price);
    // Initialize stock to 0
    await Inventory.createOrUpdate(id, 0);
    
    res.status(201).json({ message: 'Product created successfully', id });
  } catch (error) {
    res.status(500).json({ message: 'Error creating product', error: error.message });
  }
};

exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching products', error: error.message });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching product', error: error.message });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { name, description, sku, category_id, supplier_id, price } = req.body;
    const updated = await Product.update(req.params.id, name, description, sku, category_id, supplier_id, price);
    if (updated === 0) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error updating product', error: error.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const deleted = await Product.delete(req.params.id);
    if (deleted === 0) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting product', error: error.message });
  }
};
