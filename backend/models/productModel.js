const pool = require('../config/db');

const Product = {
  create: async (name, description, sku, category_id, supplier_id, price) => {
    const [result] = await pool.query(
      'INSERT INTO Products (name, description, sku, category_id, supplier_id, price) VALUES (?, ?, ?, ?, ?, ?)',
      [name, description, sku, category_id, supplier_id, price]
    );
    return result.insertId;
  },

  findAll: async () => {
    const [rows] = await pool.query(`
      SELECT p.*, c.name as category_name, s.name as supplier_name 
      FROM Products p
      LEFT JOIN Categories c ON p.category_id = c.id
      LEFT JOIN Suppliers s ON p.supplier_id = s.id
      ORDER BY p.name ASC
    `);
    return rows;
  },

  findById: async (id) => {
    const [rows] = await pool.query(`
      SELECT p.*, c.name as category_name, s.name as supplier_name 
      FROM Products p
      LEFT JOIN Categories c ON p.category_id = c.id
      LEFT JOIN Suppliers s ON p.supplier_id = s.id
      WHERE p.id = ?
    `, [id]);
    return rows[0];
  },

  update: async (id, name, description, sku, category_id, supplier_id, price) => {
    const [result] = await pool.query(
      'UPDATE Products SET name = ?, description = ?, sku = ?, category_id = ?, supplier_id = ?, price = ? WHERE id = ?',
      [name, description, sku, category_id, supplier_id, price, id]
    );
    return result.affectedRows;
  },

  delete: async (id) => {
    const [result] = await pool.query('DELETE FROM Products WHERE id = ?', [id]);
    return result.affectedRows;
  },

  createTable: async () => {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS Products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        description TEXT,
        sku VARCHAR(100) UNIQUE,
        category_id INT,
        supplier_id INT,
        price DECIMAL(10, 2) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (category_id) REFERENCES Categories(id) ON DELETE SET NULL,
        FOREIGN KEY (supplier_id) REFERENCES Suppliers(id) ON DELETE SET NULL
      )
    `);
  }
};

module.exports = Product;
