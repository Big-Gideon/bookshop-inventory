const pool = require('../config/db');

const Inventory = {
  createOrUpdate: async (product_id, quantity) => {
    const [existing] = await pool.query('SELECT * FROM Inventory WHERE product_id = ?', [product_id]);
    
    if (existing.length > 0) {
      const [result] = await pool.query(
        'UPDATE Inventory SET quantity = ?, last_updated = CURRENT_TIMESTAMP WHERE product_id = ?',
        [quantity, product_id]
      );
      return result.affectedRows;
    } else {
      const [result] = await pool.query(
        'INSERT INTO Inventory (product_id, quantity) VALUES (?, ?)',
        [product_id, quantity]
      );
      return result.insertId;
    }
  },

  findByProductId: async (product_id) => {
    const [rows] = await pool.query('SELECT * FROM Inventory WHERE product_id = ?', [product_id]);
    return rows[0] || { product_id, quantity: 0 };
  },

  findAll: async () => {
    const [rows] = await pool.query(`
      SELECT i.*, p.name as product_name, p.sku 
      FROM Inventory i
      JOIN Products p ON i.product_id = p.id
    `);
    return rows;
  },

  createTable: async () => {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS Inventory (
        id INT AUTO_INCREMENT PRIMARY KEY,
        product_id INT NOT NULL,
        quantity INT DEFAULT 0,
        last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (product_id) REFERENCES Products(id) ON DELETE CASCADE
      )
    `);
  }
};

module.exports = Inventory;
