const Inventory = require('../models/inventoryModel');

exports.updateStock = async (req, res) => {
  try {
    const { quantity } = req.body;
    const { productId } = req.params;
    
    if (quantity === undefined) return res.status(400).json({ message: 'Quantity is required' });

    await Inventory.createOrUpdate(productId, quantity);
    res.json({ message: 'Stock updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error updating stock', error: error.message });
  }
};

exports.getStock = async (req, res) => {
  try {
    const { productId } = req.params;
    const stock = await Inventory.findByProductId(productId);
    res.json(stock);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching stock', error: error.message });
  }
};

exports.getAllStock = async (req, res) => {
  try {
    const stock = await Inventory.findAll();
    res.json(stock);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching all stock', error: error.message });
  }
};
