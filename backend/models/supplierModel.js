const pool = require('../config/db');

const Supplier = {
  create: async (name, contact_name, phone, email, address) => {
    const [result] = await pool.query(
      'INSERT INTO Suppliers (name, contact_name, phone, email, address) VALUES (?, ?, ?, ?, ?)',
      [name, contact_name, phone, email, address]
    );
    return result.insertId;
  },

  findAll: async () => {
    const [rows] = await pool.query('SELECT * FROM Suppliers ORDER BY name ASC');
    return rows;
  },

  findById: async (id) => {
    const [rows] = await pool.query('SELECT * FROM Suppliers WHERE id = ?', [id]);
    return rows[0];
  },

  update: async (id, name, contact_name, phone, email, address) => {
    const [result] = await pool.query(
      'UPDATE Suppliers SET name = ?, contact_name = ?, phone = ?, email = ?, address = ? WHERE id = ?',
      [name, contact_name, phone, email, address, id]
    );
    return result.affectedRows;
  },

  delete: async (id) => {
    const [result] = await pool.query('DELETE FROM Suppliers WHERE id = ?', [id]);
    return result.affectedRows;
  },

  createTable: async () => {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS Suppliers (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        contact_name VARCHAR(255),
        phone VARCHAR(50),
        email VARCHAR(255),
        address TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
  }
};

module.exports = Supplier;
