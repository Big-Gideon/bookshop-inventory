const pool = require('../config/db');

const Category = {
  create: async (name, description) => {
    const [result] = await pool.query(
      'INSERT INTO Categories (name, description) VALUES (?, ?)',
      [name, description]
    );
    return result.insertId;
  },

  findAll: async () => {
    const [rows] = await pool.query('SELECT * FROM Categories ORDER BY name ASC');
    return rows;
  },

  findById: async (id) => {
    const [rows] = await pool.query('SELECT * FROM Categories WHERE id = ?', [id]);
    return rows[0];
  },

  update: async (id, name, description) => {
    const [result] = await pool.query(
      'UPDATE Categories SET name = ?, description = ? WHERE id = ?',
      [name, description, id]
    );
    return result.affectedRows;
  },

  delete: async (id) => {
    const [result] = await pool.query('DELETE FROM Categories WHERE id = ?', [id]);
    return result.affectedRows;
  },

  createTable: async () => {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS Categories (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        description TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
  }
};

module.exports = Category;
