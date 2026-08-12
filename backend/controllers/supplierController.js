const Supplier = require('../models/supplierModel');

exports.createSupplier = async (req, res) => {
  try {
    const { name, contact_name, phone, email, address } = req.body;
    if (!name) return res.status(400).json({ message: 'Supplier name is required' });

    const id = await Supplier.create(name, contact_name, phone, email, address);
    res.status(201).json({ message: 'Supplier created successfully', id });
  } catch (error) {
    res.status(500).json({ message: 'Error creating supplier', error: error.message });
  }
};

exports.getAllSuppliers = async (req, res) => {
  try {
    const suppliers = await Supplier.findAll();
    res.json(suppliers);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching suppliers', error: error.message });
  }
};

exports.getSupplierById = async (req, res) => {
  try {
    const supplier = await Supplier.findById(req.params.id);
    if (!supplier) return res.status(404).json({ message: 'Supplier not found' });
    res.json(supplier);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching supplier', error: error.message });
  }
};

exports.updateSupplier = async (req, res) => {
  try {
    const { name, contact_name, phone, email, address } = req.body;
    const updated = await Supplier.update(req.params.id, name, contact_name, phone, email, address);
    if (updated === 0) return res.status(404).json({ message: 'Supplier not found' });
    res.json({ message: 'Supplier updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error updating supplier', error: error.message });
  }
};

exports.deleteSupplier = async (req, res) => {
  try {
    const deleted = await Supplier.delete(req.params.id);
    if (deleted === 0) return res.status(404).json({ message: 'Supplier not found' });
    res.json({ message: 'Supplier deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting supplier', error: error.message });
  }
};
