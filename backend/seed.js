const pool = require('./config/db');
const bcrypt = require('bcrypt');

async function seedDatabase() {
  try {
    console.log('Seeding Bookshop database...');

    // 1. Seed User
    const passwordHash = await bcrypt.hash('password123', 10);
    await pool.query('INSERT IGNORE INTO Users (username, email, password_hash, role) VALUES (?, ?, ?, ?)', 
      ['Admin User', 'admin@chapters.com', passwordHash, 'admin']
    );
    console.log('User seeded. (admin@chapters.com / password123)');

    // 2. Seed Categories
    const categories = [
      ['Fiction', 'Novels, literature, and imaginative storytelling.'],
      ['Non-Fiction', 'Biographies, history, and factual accounts.'],
      ['Sci-Fi & Fantasy', 'Science fiction and fantasy literature.'],
      ['Mystery & Thriller', 'Crime, mystery, and suspense books.'],
      ['Education', 'Textbooks and educational materials.']
    ];
    for (const cat of categories) {
      await pool.query('INSERT INTO Categories (name, description) SELECT * FROM (SELECT ?, ?) AS tmp WHERE NOT EXISTS (SELECT name FROM Categories WHERE name = ?) LIMIT 1', [cat[0], cat[1], cat[0]]);
    }
    console.log('Categories seeded.');

    // 3. Seed Suppliers (Publishers)
    const suppliers = [
      ['Penguin Random House', 'John Doe', '555-0100', 'contact@penguin.com', '123 Publisher Way, NY'],
      ['HarperCollins', 'Jane Smith', '555-0200', 'contact@harpercollins.com', '456 Book Blvd, NY'],
      ['Simon & Schuster', 'Alice Johnson', '555-0300', 'contact@simonandschuster.com', '789 Literature St, NY']
    ];
    for (const sup of suppliers) {
      await pool.query('INSERT INTO Suppliers (name, contact_name, phone, email, address) SELECT * FROM (SELECT ?, ?, ?, ?, ?) AS tmp WHERE NOT EXISTS (SELECT name FROM Suppliers WHERE name = ?) LIMIT 1', [sup[0], sup[1], sup[2], sup[3], sup[4], sup[0]]);
    }
    console.log('Suppliers seeded.');

    // Fetch IDs for products
    const [cats] = await pool.query('SELECT id, name FROM Categories');
    const [sups] = await pool.query('SELECT id, name FROM Suppliers');

    const getCatId = (name) => cats.find(c => c.name === name)?.id;
    const getSupId = (name) => sups.find(s => s.name === name)?.id;

    // 4. Seed Products (Books)
    const products = [
      ['The Great Gatsby', 'F. Scott Fitzgerald classic', 'ISBN-001', getCatId('Fiction'), getSupId('Penguin Random House'), 15.99],
      ['Sapiens: A Brief History of Humankind', 'Yuval Noah Harari', 'ISBN-002', getCatId('Non-Fiction'), getSupId('HarperCollins'), 22.50],
      ['Dune', 'Frank Herbert sci-fi masterpiece', 'ISBN-003', getCatId('Sci-Fi & Fantasy'), getSupId('Penguin Random House'), 18.00],
      ['The Girl with the Dragon Tattoo', 'Stieg Larsson thriller', 'ISBN-004', getCatId('Mystery & Thriller'), getSupId('Simon & Schuster'), 14.99],
      ['Introduction to Algorithms', 'Essential computer science textbook', 'ISBN-005', getCatId('Education'), getSupId('HarperCollins'), 85.00]
    ];

    for (const prod of products) {
      const [res] = await pool.query('INSERT INTO Products (name, description, sku, category_id, supplier_id, price) SELECT * FROM (SELECT ?, ?, ?, ?, ?, ?) AS tmp WHERE NOT EXISTS (SELECT sku FROM Products WHERE sku = ?) LIMIT 1', 
        [prod[0], prod[1], prod[2], prod[3], prod[4], prod[5], prod[2]]
      );
      
      // If product was inserted, add inventory
      if (res.insertId) {
        // Random stock between 5 and 50
        const qty = Math.floor(Math.random() * 45) + 5;
        await pool.query('INSERT INTO Inventory (product_id, quantity) VALUES (?, ?)', [res.insertId, qty]);
      }
    }
    console.log('Products (Books) and Inventory seeded.');

    console.log('Database seeding complete!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
